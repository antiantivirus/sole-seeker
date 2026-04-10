<script lang="ts">
  let { data } = $props();

  function timeAgo(unix: number) {
    const diff = Math.floor(Date.now() / 1000) - unix;
    if (diff < 60) return "just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }
</script>

<main>
  <section class="new-releases">
    <div class="section-header">
      <h2>Recently added</h2>
      <a href="/albums" class="see-all"> all &#8594;</a>
    </div>
    <div class="album-strip">
      {#each data.albums as album}
        <a href="/albums/{album.id}" class="album-card">
          <img
            src="/api/cover/{album.coverArt}"
            alt={album.name}
            class="cover"
          />
          <p class="album-name">{album.name}</p>
          <p class="album-artist">{album.artist}</p>
        </a>
      {/each}
    </div>
  </section>

  <div class="lower">
    <section class="feed">
      <div class="section-header">
        <h2>Recent Posts</h2>
        <a href="/posts" class="see-all">All posts &#8594;</a>
      </div>

      {#if data.posts.length}
        <div class="posts">
          {#each data.posts as post}
            <article class="post">
              <a href="/profile/{post.username}" class="post-author">
                <img
                  src="/api/avatar/{post.username}"
                  alt={post.username}
                  class="avatar"
                />
                <span class="author-name"
                  >{post.display_name ?? post.username}</span
                >
                <span class="author-handle">@{post.username}</span>
                <span class="post-time">{timeAgo(post.created_at)}</span>
              </a>
              <div class="prose post-body">{@html post.content_html}</div>
            </article>
          {/each}
        </div>
      {:else}
        <p class="empty">No posts yet. <a href="/posts">Be the first!</a></p>
      {/if}
    </section>

    <aside class="sidebar-panel">
      <section>
        <div class="section-header">
          <h2>Community</h2>
        </div>
        <div class="stat-list">
          <a href="/posts" class="stat-row">
            <span class="stat-label">Posts</span>
            <span class="stat-arrow">&#8594;</span>
          </a>
          <a href="/artists" class="stat-row">
            <span class="stat-label">Artists</span>
            <span class="stat-arrow">&#8594;</span>
          </a>
          <a href="/albums" class="stat-row">
            <span class="stat-label">Albums</span>
            <span class="stat-arrow">&#8594;</span>
          </a>
          <a href="/playlists" class="stat-row">
            <span class="stat-label">Playlists</span>
            <span class="stat-arrow">&#8594;</span>
          </a>
        </div>
      </section>
    </aside>
  </div>
</main>

<style>
  main {
    padding: 2rem;
    padding-bottom: 8rem;
  }

  /* Section headers */
  .section-header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  h2 {
    margin: 0;
    font-size: 1rem;
    font-weight: 700;
  }

  .see-all {
    font-size: 0.8rem;
    color: color-mix(in srgb, var(--color) 50%, transparent);
    text-decoration: none;
  }

  .see-all:hover {
    color: var(--color);
  }

  /* New releases */
  .new-releases {
    margin-bottom: 2.5rem;
  }

  .album-strip {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 1rem;
  }

  .album-card {
    text-decoration: none;
    color: inherit;
    min-width: 0;
  }

  .cover {
    width: 100%;
    aspect-ratio: 1;
    object-fit: cover;
    border-radius: 4px;
    display: block;
    margin-bottom: 0.4rem;
  }

  .album-card:hover .cover {
    opacity: 0.85;
  }

  .album-name {
    font-size: 0.8rem;
    font-weight: 600;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .album-artist {
    font-size: 0.75rem;
    color: color-mix(in srgb, var(--color) 50%, transparent);
    margin: 0.1rem 0 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Lower two-column */
  .lower {
    display: grid;
    grid-template-columns: 1fr 220px;
    gap: 2rem;
    align-items: start;
  }

  /* Posts feed */
  .posts {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .post {
    padding: 0.875rem;
    border: 1px solid color-mix(in srgb, var(--color) 10%, transparent);
    border-radius: 6px;
  }

  .post-author {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    text-decoration: none;
    color: inherit;
    margin-bottom: 0.625rem;
  }

  .avatar {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
  }

  .author-name {
    font-size: 0.875rem;
    font-weight: 600;
  }

  .author-handle {
    font-size: 0.8rem;
    color: color-mix(in srgb, var(--color) 45%, transparent);
  }

  .post-time {
    margin-left: auto;
    font-size: 0.75rem;
    color: color-mix(in srgb, var(--color) 40%, transparent);
  }

  .post-body {
    font-size: 0.875rem;
  }

  .empty {
    font-size: 0.875rem;
    color: color-mix(in srgb, var(--color) 45%, transparent);
  }

  .empty a {
    color: inherit;
  }

  /* Aside */
  .stat-list {
    display: flex;
    flex-direction: column;
  }

  .stat-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0.25rem;
    border-bottom: 1px solid color-mix(in srgb, var(--color) 8%, transparent);
    text-decoration: none;
    color: inherit;
    font-size: 0.875rem;
  }

  .stat-row:hover {
    color: var(--color);
  }
  .stat-row:last-child {
    border-bottom: none;
  }

  .stat-arrow {
    color: color-mix(in srgb, var(--color) 35%, transparent);
  }

  /* Markdown prose */
  :global(.prose p) {
    margin: 0 0 0.4rem;
    line-height: 1.55;
  }
  :global(.prose p:last-child) {
    margin-bottom: 0;
  }
  :global(.prose strong) {
    font-weight: 700;
  }
  :global(.prose em) {
    font-style: italic;
  }
  :global(.prose img) {
    max-width: 100%;
    border-radius: 4px;
    margin: 0.4rem 0;
    display: block;
  }
  :global(.prose a) {
    text-decoration: underline;
  }
  :global(.prose code) {
    font-family: monospace;
    font-size: 0.85em;
    background: color-mix(in srgb, var(--color) 8%, transparent);
    padding: 0.1em 0.3em;
    border-radius: 3px;
  }
  :global(.prose blockquote) {
    border-left: 3px solid color-mix(in srgb, var(--color) 25%, transparent);
    padding-left: 0.75rem;
    margin: 0.4rem 0;
    color: color-mix(in srgb, var(--color) 60%, transparent);
  }
</style>
