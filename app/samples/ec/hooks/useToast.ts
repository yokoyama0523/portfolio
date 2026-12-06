import { useCallback } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

type ToastLink = { to: string; label: string };

export function useToast() {
  const navigate = useNavigate();
  return useCallback(
    (message: string, link?: ToastLink) =>
      toast(
        message,
        link ? { action: { label: link.label, onClick: () => navigate(link.to) } } : undefined,
      ),
    [navigate],
  );
}
