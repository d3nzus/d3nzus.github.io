import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

function ErrorLayout({ title, message }: { title: string; message: string }) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <h1 className="mt-4 text-4xl font-bold text-white">{title}</h1>
      <p className="mt-3 max-w-md">{message}</p>
      <Link to="/" className="button mt-8">
        Back home <span aria-hidden="true">←</span>
      </Link>
    </main>
  );
}

export function NotFound() {
  return (
    <ErrorLayout
      title="Page not found"
      message="That page does not exist. Head back home to explore the portfolio."
    />
  );
}

export default function ErrorPage() {
  const error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <ErrorLayout
        title={error.status === 404 ? "Page not found" : `Error ${error.status}`}
        message={error.statusText || "Something unexpected happened while loading this page."}
      />
    );
  }

  return (
    <ErrorLayout
      title="Something went wrong"
      message="An unexpected error occurred. Please try again or head back home."
    />
  );
}
