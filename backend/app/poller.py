import asyncio
import logging

from concurrent.futures import ThreadPoolExecutor
from contextlib import suppress

from app.config import settings
from app.inverter import DeyeClient
from app.schemas import SolarStatus


logger = logging.getLogger(__name__)


class SolarPoller:

    def __init__(self):
        self._client = DeyeClient()
        self._latest = SolarStatus()

        self._subscribers: set[asyncio.Queue] = set()
        self._task: asyncio.Task | None = None

        self._executor = ThreadPoolExecutor(max_workers=1)

    @property
    def latest(self) -> SolarStatus:
        return self._latest

    def subscribe(self) -> asyncio.Queue:
        queue = asyncio.Queue(maxsize=1)

        queue.put_nowait(self._latest)
        self._subscribers.add(queue)

        return queue

    def unsubscribe(self, queue: asyncio.Queue):
        self._subscribers.discard(queue)

    def _publish(self, status: SolarStatus):
        self._latest = status

        for queue in self._subscribers:
            if queue.full():
                queue.get_nowait()

            queue.put_nowait(status)

    async def _run(self):
        loop = asyncio.get_running_loop()

        while True:
            try:
                data = await loop.run_in_executor(
                    self._executor,
                    self._client.read_telemetry
                )

                self._publish(
                    SolarStatus(
                        online=True,
                        stale=False,
                        data=data
                    )
                )

                logger.info(
                    "Battery SOC: %s%%",
                    data.battery.soc
                )

            except Exception as exc:
                logger.exception("Inverter polling failed")

                self._publish(
                    SolarStatus(
                        online=False,
                        stale=True,
                        data=self._latest.data,
                        error=str(exc)
                    )
                )

                with suppress(Exception):
                    await loop.run_in_executor(
                        self._executor,
                        self._client.disconnect
                    )

            await asyncio.sleep(settings.poll_interval)

    def start(self):
        if self._task is None:
            self._task = asyncio.create_task(self._run())

    async def stop(self):
        if self._task is not None:
            self._task.cancel()

            with suppress(asyncio.CancelledError):
                await self._task

            self._task = None

        loop = asyncio.get_running_loop()

        try:
            await loop.run_in_executor(
                self._executor,
                self._client.disconnect
            )
        finally:
            self._executor.shutdown(wait=True)
