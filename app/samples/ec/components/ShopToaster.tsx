import { Toaster } from "./ui/sonner";

export function ShopToaster() {
  return (
    <Toaster
      theme="light"
      position="bottom-center"
      duration={2600}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center justify-center gap-2.5 bg-ink px-5 py-2.75 text-12.5 text-w shadow-float",
          title: "font-normal",
          actionButton: "ml-1 shrink-0 border-b border-w text-w",
          icon: "hidden",
        },
      }}
    />
  );
}
