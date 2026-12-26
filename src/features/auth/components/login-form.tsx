import { useState, type FormEvent } from "react";
import type { LoginFieldErrors, LoginFormValues } from "../entities/auth-session.entity.ts";

interface LoginFormProps {
  values: LoginFormValues;
  fieldErrors: LoginFieldErrors;
  formError: string | null;
  isSubmitting: boolean;
  onFieldChange: (field: keyof LoginFormValues, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

export function LoginForm({
  values,
  fieldErrors,
  formError,
  isSubmitting,
  onFieldChange,
  onSubmit,
}: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {formError && (
        <div
          role="alert"
          className="rounded-lg border border-danger-border bg-danger-soft px-3.5 py-2.5 text-sm text-danger"
        >
          {formError}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-foreground">
          Correo electrónico
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          autoFocus
          value={values.email}
          disabled={isSubmitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "email-error" : undefined}
          placeholder="usuario@tienda.com"
          onChange={(event) => onFieldChange("email", event.target.value)}
          className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground placeholder:text-muted-subtle transition-colors focus:border-border-strong focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/15"
        />
        {fieldErrors.email && (
          <p id="email-error" className="text-xs text-danger">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-medium text-foreground">
          Contraseña
        </label>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={values.password}
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby={fieldErrors.password ? "password-error" : undefined}
            placeholder="••••••••"
            onChange={(event) => onFieldChange("password", event.target.value)}
            className="h-10 w-full rounded-lg border border-border bg-surface pl-3 pr-10 text-sm text-foreground placeholder:text-muted-subtle transition-colors focus:border-border-strong focus:outline-none focus:ring-2 focus:ring-foreground/10 disabled:cursor-not-allowed disabled:opacity-60 aria-[invalid=true]:border-danger aria-[invalid=true]:focus:ring-danger/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            disabled={isSubmitting}
            aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center rounded-r-lg text-muted-subtle transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/15 disabled:opacity-50"
          >
            {showPassword ? (
              <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                <path
                  d="M3.2 3.2 16.8 16.8M8.3 8.4a2.4 2.4 0 0 0 3.3 3.3M5.4 5.7C3.8 6.9 2.6 8.4 2 10c1.4 3.4 4.5 5.6 8 5.6 1.5 0 2.9-.4 4.2-1.1M10 4.4c3.5 0 6.6 2.2 8 5.6-.4 1-1.1 2-1.9 2.8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" fill="none" className="size-4" aria-hidden="true">
                <path
                  d="M2 10c1.4-3.4 4.5-5.6 8-5.6s6.6 2.2 8 5.6c-1.4 3.4-4.5 5.6-8 5.6S3.4 13.4 2 10Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
          </button>
        </div>
        {fieldErrors.password && (
          <p id="password-error" className="text-xs text-danger">
            {fieldErrors.password}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/25 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-65"
      >
        {isSubmitting && (
          <span
            className="size-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
            aria-hidden="true"
          />
        )}
        <span>{isSubmitting ? "Ingresando..." : "Iniciar sesión"}</span>
      </button>
    </form>
  );
}
