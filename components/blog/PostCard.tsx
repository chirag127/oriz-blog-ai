import Link from 'next/link';
import { formatDisplayDate, type PostSummary } from '@/lib/blog';
import { getCategoryLabel } from '@/lib/source';

interface PostCardProps {
  readonly post: PostSummary;
  readonly showCategory?: boolean;
}

export function PostCard({ post, showCategory = true }: PostCardProps) {
  return (
    <article className="group relative flex flex-col gap-2 rounded-lg border bg-card p-4 text-card-foreground transition-colors hover:border-foreground/30 hover:bg-accent/40">
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {post.type === 'pillar' ? (
          <span className="rounded-full bg-primary px-2 py-0.5 font-medium text-primary-foreground">
            Complete guide
          </span>
        ) : null}
        {showCategory ? <span>{getCategoryLabel(post.category)}</span> : null}
        <span>{post.readingMinutes} min read</span>
        <span>Updated {formatDisplayDate(post.updated)}</span>
      </div>
      <h3 className="text-base font-semibold leading-snug">
        <Link href={`/${post.slug}/`} className="after:absolute after:inset-0 group-hover:underline">
          {post.title}
        </Link>
      </h3>
      <p className="line-clamp-3 text-sm text-muted-foreground">{post.description}</p>
    </article>
  );
}

interface PostGridProps {
  readonly posts: readonly PostSummary[];
  readonly showCategory?: boolean;
}

export function PostGrid({ posts, showCategory }: PostGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} showCategory={showCategory} />
      ))}
    </div>
  );
}
