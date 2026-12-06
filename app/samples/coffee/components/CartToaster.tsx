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
            "flex w-full items-center justify-center rounded-pill bg-fg px-4.5 py-2.5 font-jp text-12 text-white",
          icon: "hidden",
        },
      }}
    />
  );
}
