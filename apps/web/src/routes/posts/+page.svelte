<script lang="ts">
	import { enhance } from '$app/forms'
	import { marked } from 'marked'

	marked.setOptions({ breaks: true })

	let { data } = $props()

	let content = $state('')
	let previewing = $state(false)
	let uploading = $state(false)

	const previewHtml = $derived(content ? marked.parse(content) as string : '')

	const hasPrev = $derived(data.offset > 0)
	const hasNext = $derived(data.offset + data.pageSize < data.total)
	const prevOffset = $derived(Math.max(0, data.offset - data.pageSize))
	const nextOffset = $derived(data.offset + data.pageSize)

	function timeAgo(unix: number) {
		const diff = Math.floor(Date.now() / 1000) - unix
		if (diff < 60) return 'just now'
		if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
		if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
		return `${Math.floor(diff / 86400)}d ago`
	}

	let textarea: HTMLTextAreaElement

	async function uploadImage(e: Event) {
		const file = (e.target as HTMLInputElement).files?.[0]
		if (!file) return
		uploading = true
		try {
			const form = new FormData()
			form.set('image', file)
			const res = await fetch('/api/image', { method: 'POST', body: form })
			if (!res.ok) throw new Error('Upload failed')
			const { url } = await res.json()
			const insertion = `![image](${url})`
			const start = textarea.selectionStart
			content = content.slice(0, start) + insertion + content.slice(textarea.selectionEnd)
		} finally {
			uploading = false
			;(e.target as HTMLInputElement).value = ''
		}
	}
</script>

<main>
	<div class="feed-header">
		<h1>Posts</h1>
		{#if data.total > data.pageSize}
			<div class="pagination">
				<a href="/posts?offset={prevOffset}" class="page-btn" class:disabled={!hasPrev} aria-disabled={!hasPrev}>&#8592;</a>
				<span class="page-info">{data.offset + 1}–{Math.min(data.offset + data.pageSize, data.total)} of {data.total}</span>
				<a href="/posts?offset={nextOffset}" class="page-btn" class:disabled={!hasNext} aria-disabled={!hasNext}>&#8594;</a>
			</div>
		{/if}
	</div>

	<form
		method="POST"
		action="?/create"
		class="compose"
		use:enhance={() => ({ update }) => { update(); content = ''; previewing = false }}
	>
		<div class="compose-tabs">
			<button type="button" class:active={!previewing} onclick={() => (previewing = false)}>Write</button>
			<button type="button" class:active={previewing} onclick={() => (previewing = true)}>Preview</button>
			<span class="compose-hint">Markdown supported</span>
			<label class="img-btn" class:busy={uploading} title="Attach image">
				{uploading ? '…' : '📎'}
				<input type="file" accept="image/*" onchange={uploadImage} class="sr-only" />
			</label>
		</div>

		{#if previewing}
			<div class="preview prose">
				{#if previewHtml}
					{@html previewHtml}
				{:else}
					<span class="empty-preview">Nothing to preview</span>
				{/if}
			</div>
		{:else}
			<textarea
				bind:this={textarea}
				bind:value={content}
				placeholder="What are you listening to?"
				rows="3"
			></textarea>
		{/if}

		<input type="hidden" name="content" value={content} />

		<div class="compose-actions">
			<button type="submit" disabled={!content.trim()}>Post</button>
		</div>
	</form>

	<div class="posts">
		{#each data.posts as post}
			<article class="post">
				<div class="post-meta">
					<a href="/profile/{post.username}" class="post-author">
						<img src="/api/avatar/{post.username}" alt={post.username} class="post-avatar" />
						<span class="post-name">{post.display_name ?? post.username}</span>
						<span class="post-handle">@{post.username}</span>
					</a>
					<span class="post-time">{timeAgo(post.created_at)}</span>
					{#if data.user?.username === post.username}
						<form method="POST" action="?/delete" use:enhance>
							<input type="hidden" name="id" value={post.id} />
							<button type="submit" class="delete-btn">✕</button>
						</form>
					{/if}
				</div>
				<div class="prose post-body">{@html post.content_html}</div>
			</article>
		{:else}
			<p class="empty">No posts yet. Be the first!</p>
		{/each}
	</div>
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
		max-width: 640px;
	}

	.feed-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}

	h1 { margin: 0; }

	.pagination {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.85rem;
	}

	.page-btn {
		text-decoration: none;
		color: inherit;
		padding: 0.2rem 0.5rem;
		border: 1px solid color-mix(in srgb, var(--color) 20%, transparent);
		border-radius: 4px;
	}

	.page-btn:hover:not(.disabled) { background: color-mix(in srgb, var(--color) 8%, transparent); }
	.page-btn.disabled { opacity: 0.3; pointer-events: none; }
	.page-info { color: color-mix(in srgb, var(--color) 50%, transparent); }

	/* Compose */
	.compose {
		border: 1px solid color-mix(in srgb, var(--color) 15%, transparent);
		border-radius: 6px;
		overflow: hidden;
		margin-bottom: 2rem;
	}

	.compose-tabs {
		display: flex;
		align-items: center;
		border-bottom: 1px solid color-mix(in srgb, var(--color) 10%, transparent);
		padding: 0 0.25rem;
	}

	.compose-tabs button {
		padding: 0.5rem 0.875rem;
		background: none;
		border: none;
		border-bottom: 2px solid transparent;
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--color) 50%, transparent);
		margin-bottom: -1px;
		cursor: pointer;
	}

	.compose-tabs button.active {
		color: var(--color);
		border-bottom-color: var(--color);
		font-weight: 600;
	}

	.compose-hint {
		margin-left: auto;
		font-size: 0.7rem;
		color: color-mix(in srgb, var(--color) 35%, transparent);
	}

	.img-btn {
		padding: 0.4rem 0.5rem;
		cursor: pointer;
		font-size: 0.85rem;
		border-radius: 4px;
		margin-left: 0.5rem;
		line-height: 1;
	}

	.img-btn:hover { background: color-mix(in srgb, var(--color) 8%, transparent); }
	.img-btn.busy { opacity: 0.5; pointer-events: none; }

	textarea {
		display: block;
		width: 100%;
		border: none;
		border-radius: 0;
		resize: vertical;
		min-height: 80px;
		padding: 0.75rem;
		background: transparent;
		color: inherit;
		font-size: 0.875rem;
		box-sizing: border-box;
	}

	.preview {
		min-height: 80px;
		padding: 0.75rem;
	}

	.empty-preview {
		color: color-mix(in srgb, var(--color) 35%, transparent);
		font-size: 0.875rem;
	}

	.compose-actions {
		padding: 0.5rem 0.75rem;
		border-top: 1px solid color-mix(in srgb, var(--color) 8%, transparent);
		display: flex;
		justify-content: flex-end;
	}

	.compose-actions button {
		padding: 0.375rem 1rem;
		background: var(--color);
		color: var(--bg);
		border: none;
		border-radius: 4px;
		font-size: 0.875rem;
		cursor: pointer;
	}

	.compose-actions button:disabled { opacity: 0.4; cursor: default; }

	/* Feed */
	.posts {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.post {
		padding: 1rem;
		border: 1px solid color-mix(in srgb, var(--color) 10%, transparent);
		border-radius: 6px;
	}

	.post-meta {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
	}

	.post-author {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		color: inherit;
		flex: 1;
	}

	.post-avatar {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		object-fit: cover;
		flex-shrink: 0;
	}

	.post-name { font-size: 0.875rem; font-weight: 600; }

	.post-handle {
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--color) 45%, transparent);
	}

	.post-time {
		font-size: 0.75rem;
		color: color-mix(in srgb, var(--color) 45%, transparent);
		white-space: nowrap;
	}

	.delete-btn {
		background: none;
		border: none;
		color: color-mix(in srgb, var(--color) 30%, transparent);
		font-size: 0.75rem;
		cursor: pointer;
		padding: 0;
	}

	.delete-btn:hover { color: var(--color); }

	.post-body { font-size: 0.9rem; }

	.empty {
		color: color-mix(in srgb, var(--color) 40%, transparent);
		font-size: 0.875rem;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip: rect(0,0,0,0);
	}

	/* Markdown */
	:global(.prose p) { margin: 0 0 0.5rem; line-height: 1.6; }
	:global(.prose p:last-child) { margin-bottom: 0; }
	:global(.prose img) { max-width: 100%; border-radius: 4px; margin: 0.5rem 0; display: block; }
	:global(.prose strong) { font-weight: 700; }
	:global(.prose em) { font-style: italic; }
	:global(.prose code) { font-family: monospace; font-size: 0.85em; background: color-mix(in srgb, var(--color) 8%, transparent); padding: 0.1em 0.3em; border-radius: 3px; }
	:global(.prose a) { text-decoration: underline; }
	:global(.prose ul, .prose ol) { padding-left: 1.5rem; margin: 0.25rem 0; }
	:global(.prose blockquote) { border-left: 3px solid color-mix(in srgb, var(--color) 25%, transparent); padding-left: 0.75rem; margin: 0.5rem 0; color: color-mix(in srgb, var(--color) 60%, transparent); }
</style>
