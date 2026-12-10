import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="text-muted-foreground">
        This AI guide may have moved. Try search (Ctrl K), the category list or the full guide index.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
        >
          AI hub home
        </Link>
        <a
          href="https://oriz.in/blog/"
          className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-accent"
        >
          All blog hubs
        </a>
      </div>
    </div>
  );
}
