import { useEffect, useState } from "react";
import { checkApiHealth } from "../services/health.api.ts";
import type { ApiHealthStatus } from "../types/api.types.ts";

export function useApiHealth(): ApiHealthStatus {
  const [status, setStatus] = useState<ApiHealthStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    checkApiHealth(controller.signal)
      .then((isHealthy) => {
        setStatus(isHealthy ? "online" : "offline");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setStatus("offline");
      });

    return () => controller.abort();
  }, []);

  return status;
}
