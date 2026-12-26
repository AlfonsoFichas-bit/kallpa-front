import type { ApiHealthStatus } from "../types/api.types.ts";

interface ApiStatusBadgeProps {
  status: ApiHealthStatus;
}

const STATUS_META: Record<ApiHealthStatus, { label: string; dotClass: string; textClass: string }> =
  {
    checking: {
      label: "Verificando API",
      dotClass: "bg-muted-subtle animate-pulse",
      textClass: "text-muted",
    },
    online: {
      label: "API en línea",
      dotClass: "bg-success",
      textClass: "text-muted",
    },
    offline: {
      label: "API sin conexión",
      dotClass: "bg-danger",
      textClass: "text-danger",
    },
  };

export function ApiStatusBadge({ status }: ApiStatusBadgeProps) {
  const meta = STATUS_META[status];

  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium"
      role="status"
      aria-live="polite"
    >
      <span className={`size-1.5 rounded-full ${meta.dotClass}`} aria-hidden="true" />
      <span className={meta.textClass}>{meta.label}</span>
    </span>
  );
}
