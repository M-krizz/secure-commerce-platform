"use client";

type ToastProps = {
  message?: string | null;
  type?: "error" | "success" | "warning" | "info";
  onClose?: () => void;
};

const toastStyles = {
  error: {
    container: "border-rose-200 bg-rose-50 dark:border-rose-800 dark:bg-rose-900/30",
    icon: "text-rose-500 dark:text-rose-400",
    text: "text-rose-700 dark:text-rose-300",
  },
  success: {
    container: "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/30",
    icon: "text-emerald-500 dark:text-emerald-400",
    text: "text-emerald-700 dark:text-emerald-300",
  },
  warning: {
    container: "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/30",
    icon: "text-amber-500 dark:text-amber-400",
    text: "text-amber-700 dark:text-amber-300",
  },
  info: {
    container: "border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/30",
    icon: "text-blue-500 dark:text-blue-400",
    text: "text-blue-700 dark:text-blue-300",
  },
};

const icons = {
  error: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  success: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  warning: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
  ),
  info: (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

export default function ErrorToast({ message, type = "error", onClose }: ToastProps) {
  if (!message) return null;
  
  const styles = toastStyles[type];
  
  return (
    <div className={`rounded-xl border ${styles.container} px-4 py-3 shadow-sm animate-fade-in-down`}>
      <div className="flex items-start gap-3">
        <span className={`flex-shrink-0 ${styles.icon}`}>
          {icons[type]}
        </span>
        <p className={`text-sm font-medium ${styles.text} flex-1`}>
          {message}
        </p>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className={`flex-shrink-0 ${styles.icon} hover:opacity-70 transition-opacity`}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}

// Success toast component for convenience
export function SuccessToast({ message, onClose }: Omit<ToastProps, 'type'>) {
  return <ErrorToast message={message} type="success" onClose={onClose} />;
}

// Warning toast component for convenience
export function WarningToast({ message, onClose }: Omit<ToastProps, 'type'>) {
  return <ErrorToast message={message} type="warning" onClose={onClose} />;
}

// Info toast component for convenience
export function InfoToast({ message, onClose }: Omit<ToastProps, 'type'>) {
  return <ErrorToast message={message} type="info" onClose={onClose} />;
}
