import { useTheme } from "next-themes";
import { Toaster as Sonner, toast } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-surface group-[.toaster]:text-text group-[.toaster]:border-border group-[.toaster]:shadow-2 group-[.toaster]:rounded-md p-3 px-4",
          description: "group-[.toast]:text-text-muted group-[.toast]:text-body-sm",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-surface hover:group-[.toast]:bg-theme-primary-hover",
          cancelButton: "group-[.toast]:bg-bg-subtle group-[.toast]:text-text-muted hover:group-[.toast]:bg-slate-200",
        },
      }}
      {...props}
    />
  );
};

export { Toaster, toast };
