import { useCallback, useEffect, useState } from "react";
import type { AuthSession } from "../entities/auth-session.entity.ts";
import {
  authSessionFromTokenPair,
  authSessionFromTokens,
  isSessionExpired,
  mapAuthErrorMessage,
} from "../mappers/auth.mapper.ts";
import { refreshTokenRequest } from "../services/auth.api.ts";
import {
  clearStoredTokens,
  loadStoredTokens,
  saveStoredTokens,
} from "../services/token-storage.ts";

export function useAuthSession() {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isRestoring, setIsRestoring] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);

  const establishSession = useCallback((nextSession: AuthSession) => {
    saveStoredTokens(nextSession.tokens);
    setSession(nextSession);
    setSessionNotice(null);
  }, []);

  const logout = useCallback((notice?: string) => {
    clearStoredTokens();
    setSession(null);
    setSessionNotice(notice ?? null);
  }, []);

  const refreshSession = useCallback(async (): Promise<AuthSession | null> => {
    const currentRefreshToken = session?.tokens.refreshToken ?? loadStoredTokens()?.refreshToken;
    if (!currentRefreshToken) {
      logout();
      return null;
    }

    setIsRefreshing(true);
    setSessionNotice(null);

    try {
      const response = await refreshTokenRequest({
        refresh_token: currentRefreshToken,
      });
      const nextSession = authSessionFromTokenPair(response);

      if (!nextSession) {
        logout("No se pudo validar la nueva sesión. Inicia sesión nuevamente.");
        return null;
      }

      saveStoredTokens(nextSession.tokens);
      setSession(nextSession);
      return nextSession;
    } catch (error) {
      logout(mapAuthErrorMessage(error));
      return null;
    } finally {
      setIsRefreshing(false);
    }
  }, [logout, session]);

  useEffect(() => {
    let active = true;

    async function restoreSession() {
      const storedTokens = loadStoredTokens();
      if (!storedTokens) {
        if (active) {
          setIsRestoring(false);
        }
        return;
      }

      const candidate = authSessionFromTokens(storedTokens);
      if (!candidate) {
        clearStoredTokens();
        if (active) {
          setIsRestoring(false);
        }
        return;
      }

      if (!isSessionExpired(candidate)) {
        if (active) {
          setSession(candidate);
          setIsRestoring(false);
        }
        return;
      }

      try {
        const refreshed = await refreshTokenRequest({
          refresh_token: storedTokens.refreshToken,
        });
        const nextSession = authSessionFromTokenPair(refreshed);
        if (!active) {
          return;
        }

        if (nextSession) {
          saveStoredTokens(nextSession.tokens);
          setSession(nextSession);
        } else {
          clearStoredTokens();
        }
      } catch (error) {
        if (!active) {
          return;
        }
        clearStoredTokens();
        setSessionNotice(mapAuthErrorMessage(error));
      } finally {
        if (active) {
          setIsRestoring(false);
        }
      }
    }

    void restoreSession();

    return () => {
      active = false;
    };
  }, []);

  return {
    session,
    isRestoring,
    isRefreshing,
    sessionNotice,
    establishSession,
    refreshSession,
    logout,
  };
}
