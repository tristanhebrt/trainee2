// hooks/useToast.ts
import { useCallback } from "react";
import { toast as sonnerToast } from "sonner";

interface ToastOptions {
  title: string;
  description?: string;
  variant?: "default" | "destructive";
}

export function useToast() {
  const toast = useCallback(({ title, description, variant = "default" }: ToastOptions) => {
    sonnerToast[variant === "destructive" ? "error" : "success"](
      description ? `${title} — ${description}` : title
    );
  }, []);

  return { toast };
}
