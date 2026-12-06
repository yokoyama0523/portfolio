import { Toaster } from "./ui/sonner";

export function CartToaster() {
  return (
    <Toaster
      theme="light"
      position="bottom-center"
      duration={1800}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center justify-center bg-sumi px-4.5 py-2.5 font-got text-12 font-light tracking-10 text-paper",
          icon: "hidden",
        },
      }}
    />
  );
}
