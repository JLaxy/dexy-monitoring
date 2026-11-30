import { useEffect, useState } from "react";
import type { SolarStatus } from "../domain/solar.domain";
import { API_URL } from "../../system/lib/env";

export function useDeyeStream() {
  const [status, setStatus] = useState<SolarStatus | null>(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const source = new EventSource(`${API_URL}/api/v1/solar/stream`);

    source.onopen = () => {
      setConnected(true);
    };

    source.onmessage = (event) => {
      try {
        const response: SolarStatus = JSON.parse(event.data);

        setStatus(response);
      } catch (error) {
        console.error("Failed to parse solar telemetry", error);
      }
    };

    source.onerror = () => {
      setConnected(false);
    };

    return () => {
      source.close();
    };
  }, []);

  return {
    data: status?.data ?? null,
    error: status?.error ?? null,
    connected,
    online: connected && (status?.online ?? false),
    stale: !connected || (status?.stale ?? true),
    isLoading: status === null,
  };
}
