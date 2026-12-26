import { ROLE_LABELS } from "../constants/auth.constants.ts";
import type { AuthSession } from "../entities/auth-session.entity.ts";
import { useStore } from "../../stores/hooks/use-store.ts";

interface SessionWelcomeProps {
  session: AuthSession;
  isRefreshing: boolean;
  onRefresh: () => void;
  onLogout: () => void;
}

function formatExpirationTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }
  return new Intl.DateTimeFormat("es-BO", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}

export function SessionWelcome({
  session,
  isRefreshing,
  onRefresh,
  onLogout,
}: SessionWelcomeProps) {
  const {
    store,
    isLoading: isStoreLoading,
    error: storeError,
  } = useStore({
    storeId: session.user.storeId,
    accessToken: session.tokens.accessToken,
    onUnauthorized: onRefresh,
  });

  const roleLabel = ROLE_LABELS[session.user.role];
  const heading = store ? `Bienvenido a ${store.name}` : "Sesión iniciada";
  const subtitle =
    session.user.storeId === null
      ? "Tu cuenta tiene acceso global como superadmin. Selecciona una tienda mediante X-Store-ID cuando gestiones módulos de tienda."
      : "Tu autenticación contra la API de Kallpa está activa y lista para operar.";

  return (
    <section
      className="w-full max-w-[440px] rounded-2xl border border-border bg-surface p-7 sm:p-8"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="flex flex-col gap-2">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-success-border bg-success-soft px-2.5 py-0.5 text-xs font-medium text-success">
          <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
          Sesión activa
        </span>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-foreground">{heading}</h1>
        <p className="text-sm leading-relaxed text-muted">{subtitle}</p>
      </div>

      <dl className="mt-6 divide-y divide-border rounded-xl border border-border bg-surface-subtle/60 px-4 text-sm">
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-muted">Rol</dt>
          <dd className="font-medium text-foreground">{roleLabel}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-muted">ID de usuario</dt>
          <dd className="font-mono text-xs text-foreground">#{session.user.userId}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-muted">Tienda</dt>
          <dd className="text-right font-medium text-foreground">
            {session.user.storeId === null ? (
              <span className="text-muted">Acceso global</span>
            ) : isStoreLoading ? (
              <span className="text-muted">Cargando...</span>
            ) : store ? (
              <span>
                {store.name}{" "}
                <span className="font-mono text-xs font-normal text-muted">({store.currency})</span>
              </span>
            ) : (
              <span className="font-mono text-xs">#{session.user.storeId}</span>
            )}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 py-3">
          <dt className="text-muted">Token expira</dt>
          <dd className="font-mono text-xs text-foreground">
            {formatExpirationTime(session.expiresAt)}
          </dd>
        </div>
      </dl>

      {storeError && (
        <p className="mt-4 rounded-lg border border-danger-border bg-danger-soft px-3 py-2 text-xs text-danger">
          {storeError}
        </p>
      )}

      <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onRefresh}
          disabled={isRefreshing}
          className="flex h-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/15 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isRefreshing ? "Renovando..." : "Renovar token"}
        </button>
        <button
          type="button"
          onClick={onLogout}
          disabled={isRefreshing}
          className="flex h-9 cursor-pointer items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Cerrar sesión
        </button>
      </div>
    </section>
  );
}
