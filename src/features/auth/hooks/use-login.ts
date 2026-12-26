import { useCallback, useState, type FormEvent } from "react";
import type {
  AuthSession,
  LoginFieldErrors,
  LoginFormValues,
} from "../entities/auth-session.entity.ts";
import { authSessionFromTokenPair, mapAuthErrorMessage } from "../mappers/auth.mapper.ts";
import { validateLoginValues } from "../schemas/auth.schema.ts";
import { loginRequest } from "../services/auth.api.ts";

interface UseLoginOptions {
  onAuthenticated: (session: AuthSession) => void;
}

const INITIAL_VALUES: LoginFormValues = {
  email: "",
  password: "",
};

export function useLogin({ onAuthenticated }: UseLoginOptions) {
  const [values, setValues] = useState<LoginFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<LoginFieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = useCallback((field: keyof LoginFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!prev[field]) {
        return prev;
      }
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setFormError(null);
  }, []);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (isSubmitting) {
        return;
      }

      const errors = validateLoginValues(values);
      if (Object.keys(errors).length > 0) {
        setFieldErrors(errors);
        setFormError(null);
        return;
      }

      setIsSubmitting(true);
      setFieldErrors({});
      setFormError(null);

      try {
        const response = await loginRequest(values);
        const session = authSessionFromTokenPair(response);

        if (!session) {
          setFormError("La respuesta de autenticación no contiene una sesión válida.");
          return;
        }

        setValues(INITIAL_VALUES);
        onAuthenticated(session);
      } catch (error) {
        setFormError(mapAuthErrorMessage(error));
      } finally {
        setIsSubmitting(false);
      }
    },
    [isSubmitting, onAuthenticated, values],
  );

  return {
    values,
    fieldErrors,
    formError,
    isSubmitting,
    handleFieldChange,
    handleSubmit,
  };
}
