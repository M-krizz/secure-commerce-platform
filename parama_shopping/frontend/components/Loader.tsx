"use client";

type LoaderProps = {
  label?: string;
  size?: "sm" | "md" | "lg";
  fullScreen?: boolean;
};

export default function Loader({ label = "Loading...", size = "md", fullScreen = false }: LoaderProps) {
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-10 w-10 border-3",
  };

  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        {/* Outer glow */}
        <div className="absolute inset-0 rounded-full bg-primary-500/20 blur-xl animate-pulse-soft" />
        {/* Spinner */}
        <span
          className={`relative inline-flex ${sizeClasses[size]} animate-spin rounded-full border-primary-200 dark:border-primary-900 border-t-primary-600 dark:border-t-primary-400`}
        />
      </div>
      {label && (
        <span className="text-sm font-medium text-surface-600 dark:text-surface-400 animate-pulse-soft">
          {label}
        </span>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-surface-50/80 dark:bg-surface-900/80 backdrop-blur-sm">
        {content}
      </div>
    );
  }

  return content;
}
