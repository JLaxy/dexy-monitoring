import asyncio
import logging

from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import uvicorn

from app.poller import SolarPoller
from app.schemas import SolarStatus

from app.config import settings


logging.basicConfig(level=logging.INFO)


@asynccontextmanager
async def lifespan(app: FastAPI):
    poller = SolarPoller()
    app.state.poller = poller

    poller.start()

    try:
        yield
    finally:
        await poller.stop()


app = FastAPI(
    root_path=settings.app_root_path,
    title="Deye Monitor API",
    version="1.0.0",
    lifespan=lifespan,
)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET"],
    allow_headers=["*"]
)


@app.get("/api/v1/solar/live")
async def get_live() -> SolarStatus:
    return app.state.poller.latest


@app.get("/api/v1/solar/stream")
async def stream():
    poller = app.state.poller

    async def events():
        queue = poller.subscribe()

        try:
            while True:
                try:
                    status = await asyncio.wait_for(
                        queue.get(),
                        timeout=15
                    )

                    yield f"data: {status.model_dump_json()}\n\n"

                except asyncio.TimeoutError:
                    yield ": heartbeat\n\n"

        finally:
            poller.unsubscribe(queue)

    return StreamingResponse(
        events(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "X-Accel-Buffering": "no"
        }
    )


@app.get("/health")
async def health():
    return {"status": "ok"}

if __name__ == "__main__":
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=settings.app_port,
    )
