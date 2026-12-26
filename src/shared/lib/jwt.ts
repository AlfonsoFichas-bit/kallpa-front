function decodeBase64UrlSegment(segment: string): string | null {
  const normalized = segment.replace(/-/g, "+").replace(/_/g, "/");
  const paddingLength = (4 - (normalized.length % 4)) % 4;
  const padded = normalized.padEnd(normalized.length + paddingLength, "=");

  try {
    const binary = globalThis.atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

export function decodeJwtPayload(token: string): unknown | null {
  const parts = token.split(".");
  if (parts.length !== 3) {
    return null;
  }

  const decoded = decodeBase64UrlSegment(parts[1]);
  if (!decoded) {
    return null;
  }

  try {
    return JSON.parse(decoded) as unknown;
  } catch {
    return null;
  }
}
