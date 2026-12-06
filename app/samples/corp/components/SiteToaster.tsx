import { Toaster } from "./ui/sonner";

export function SiteToaster() {
  return (
    <Toaster
      theme="light"
      position="bottom-center"
      duration={4000}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center justify-center bg-ink px-4.5 py-2.5 font-got text-12.5 text-white",
          icon: "hidden",
        },
      }}
    />
  );
}
