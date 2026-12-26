import { LoginForm } from "./features/auth/components/login-form.tsx";
import { SessionWelcome } from "./features/auth/components/session-welcome.tsx";
import { useAuthSession } from "./features/auth/hooks/use-auth-session.ts";
import { useLogin } from "./features/auth/hooks/use-login.ts";
import { ApiStatusBadge } from "./shared/components/api-status-badge.tsx";
import { BrandMark } from "./shared/components/brand-mark.tsx";
import { useApiHealth } from "./shared/hooks/use-api-health.ts";

const CURRENT_YEAR = new Date().getFullYear();

export function App() {
  const apiHealth = useApiHealth();
  const {
    session,
    isRestoring,
    isRefreshing,
    sessionNotice,
    establishSession,
    refreshSession,
    logout,
  } = useAuthSession();

  const login = useLogin({
    onAuthenticated: establishSession,
  });

  return (
    <div className="flex min-h-svh flex-col bg-canvas text-foreground">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2.5">
          <BrandMark className="size-7" />
          <span className="text-base font-semibold tracking-tight text-foreground">Kallpa</span>
        </div>
        <ApiStatusBadge status={apiHealth} />
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-10">
        {isRestoring ? (
          <div
            className="flex flex-col items-center gap-3 text-sm text-muted"
            role="status"
            aria-live="polite"
          >
            <span
              className="size-5 animate-spin rounded-full border-2 border-border-strong border-t-foreground"
              aria-hidden="true"
            />
            <span>Verificando sesión...</span>
          </div>
        ) : session ? (
          <SessionWelcome
            session={session}
            isRefreshing={isRefreshing}
            onRefresh={() => {
              void refreshSession();
            }}
            onLogout={() => logout()}
          />
        ) : (
          <section
            className="w-full max-w-[400px] rounded-2xl border border-border bg-surface p-7 sm:p-8"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            <div className="mb-7 flex flex-col gap-1.5">
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Bienvenido a Kallpa
              </h1>
              <p className="text-sm leading-relaxed text-muted">
                Inicia sesión para gestionar tu tienda, pedidos y clientes.
              </p>
            </div>

            {sessionNotice && !login.formError && (
              <div
                role="status"
                className="mb-5 rounded-lg border border-border bg-surface-subtle px-3.5 py-2.5 text-xs leading-relaxed text-muted"
              >
                {sessionNotice}
              </div>
            )}

            <LoginForm
              values={login.values}
              fieldErrors={login.fieldErrors}
              formError={login.formError}
              isSubmitting={login.isSubmitting}
              onFieldChange={login.handleFieldChange}
              onSubmit={login.handleSubmit}
            />

            <p className="mt-6 border-t border-border pt-4 text-center text-xs leading-relaxed text-muted-subtle">
              Las cuentas son habilitadas por el administrador de tu tienda.
            </p>
          </section>
        )}
      </main>

      <footer className="mx-auto w-full max-w-5xl px-6 py-5 text-center text-xs text-muted-subtle">
        Kallpa &copy; {CURRENT_YEAR}
      </footer>
    </div>
  );
}

export default App;
