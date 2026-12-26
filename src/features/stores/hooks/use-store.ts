import { useEffect, useRef, useState } from "react";
import { isApiError } from "../../../shared/lib/api-client.ts";
import type { Store } from "../entities/store.entity.ts";
import { getStoreById } from "../services/stores.api.ts";

interface UseStoreOptions {
  storeId: number | null;
  accessToken: string;
  onUnauthorized?: () => void;
}

interface StoreFetchState {
  key: string;
  store: Store | null;
  error: string | null;
}

export function useStore({ storeId, accessToken, onUnauthorized }: UseStoreOptions) {
  const requestKey = storeId === null ? "" : `${storeId}:${accessToken}`;
  const [state, setState] = useState<StoreFetchState>({
    key: "",
    store: null,
    error: null,
  });
  const onUnauthorizedRef = useRef(onUnauthorized);

  useEffect(() => {
    onUnauthorizedRef.current = onUnauthorized;
  }, [onUnauthorized]);

  useEffect(() => {
    if (storeId === null) {
      return;
    }

    const controller = new AbortController();

    getStoreById(storeId, accessToken, controller.signal)
      .then((result) => {
        setState({ key: requestKey, store: result, error: null });
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }

        if (isApiError(err) && err.status === 401 && onUnauthorizedRef.current) {
          onUnauthorizedRef.current();
          return;
        }

        const errorMessage = isApiError(err)
          ? err.status === 0
            ? "No se pudo conectar con la API para cargar la tienda."
            : "No se pudo cargar la información de la tienda."
          : "Ocurrió un error al consultar la tienda.";

        setState({ key: requestKey, store: null, error: errorMessage });
      });

    return () => controller.abort();
  }, [storeId, accessToken, requestKey]);

  if (storeId === null) {
    return { store: null, isLoading: false, error: null };
  }

  const isCurrent = state.key === requestKey;

  return {
    store: isCurrent ? state.store : null,
    isLoading: !isCurrent,
    error: isCurrent ? state.error : null,
  };
}
