// components/ErrorFallback.tsx
import Link from "next/link";
import { AlertCircle } from "lucide-react";

type ErrorFallbackProps = {
  title?: string;
  description?: string;
  errorMessage?: string;
  actionLabel?: string;
  actionHref?: string;
  showHomeButton?: boolean;
  icon?: React.ReactNode;
};

export default function ErrorFallback({
  title = "Something went wrong",
  description = "We encountered an error while loading your data.",
  errorMessage,
  actionLabel = "Go Home",
  actionHref = "/",
  showHomeButton = false,
  icon,
}: ErrorFallbackProps) {
  return (
    <div className="flex-1 flex items-center justify-center p-4 min-h-[calc(100vh-72px)] bg-linear-to-br from-gray-50 to-gray-100">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center">
              {icon ?? <AlertCircle className="w-8 h-8 text-red-600" />}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-3">{title}</h2>

          <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>

          {errorMessage && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-red-700 font-medium mb-1">Error Details:</p>
              <p className="text-sm text-red-600 wrap-break-word">{errorMessage}</p>
            </div>
          )}

          <div className="flex gap-3">
            {actionHref && (
              <Link
                href={actionHref}
                className="flex-1 bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {actionLabel}
              </Link>
            )}
            {showHomeButton && (
              <Link
                href="/"
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-4 rounded-lg transition-all duration-200"
              >
                Home
              </Link>
            )}
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-xs text-gray-500">
              If this problem persists, please contact support
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}