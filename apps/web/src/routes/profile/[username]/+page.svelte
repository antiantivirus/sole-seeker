<script lang="ts">
	import { enhance } from '$app/forms'
	import { page } from '$app/state'

	let { data } = $props()
	const { profile, isOwn } = $derived(data)
	const displayName = $derived(isOwn ? (page.data.displayName ?? profile.username) : (profile.display_name ?? profile.username))

	let editingProfile = $state(false)
	let avatarVersion = $state(Date.now())
	let avatarPreview = $state<string | null>(null)

	function onAvatarChange(e: Event) {
		const file = (e.target as HTMLInputElement).files?.[0]
		if (file) avatarPreview = URL.createObjectURL(file)
	}
</script>

<main>
	<div class="profile-header">
		<img
			src="/api/avatar/{profile.username}?v={avatarVersion}"
			alt={profile.display_name ?? profile.username}
			class="avatar"
		/>
		<div class="profile-info">
			{#if editingProfile}
				<form method="POST" action="?/updateProfile" enctype="multipart/form-data" use:enhance={() => {
					return async ({ update }) => {
						await update()
						avatarVersion = Date.now()
						avatarPreview = null
						editingProfile = false
					}
				}}>
					<label class="field-label">
						Display name
						<input name="display_name" value={profile.display_name ?? ''} placeholder="Display name" />
					</label>
					<label class="field-label">
						Bio
						<textarea name="bio" placeholder="Bio">{profile.bio ?? ''}</textarea>
					</label>
					<div class="field-label">
						Avatar
						<label class="avatar-upload">
							<img
								src={avatarPreview ?? `/api/avatar/${profile.username}?v=${avatarVersion}`}
								alt="Current avatar"
								class="avatar-preview"
							/>
							<span class="avatar-upload-hint">
								{avatarPreview ? 'Ready to upload — click Save' : 'Click to change (JPEG, PNG · max 1 MB)'}
							</span>
							<input type="file" name="avatar" accept="image/jpeg,image/png,image/gif,image/webp" class="sr-only" onchange={onAvatarChange} />
						</label>
					</div>
					<div class="form-actions form-actions--inline">
						<button type="submit">Save</button>
						<button type="button" onclick={() => (editingProfile = false)}>Cancel</button>
					</div>
				</form>
			{:else}
				<h1>{displayName}</h1>
				{#if displayName !== profile.username}
					<p class="handle">@{profile.username}</p>
				{/if}
				{#if profile.bio}
					<p class="bio">{profile.bio}</p>
				{/if}
				{#if isOwn}
					<button class="edit-btn" onclick={() => (editingProfile = true)}>Edit profile</button>
				{/if}
			{/if}
		</div>
	</div>

	{#if isOwn}
		<a href="/posts" class="posts-link">View all posts &#8594;</a>
	{/if}
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
		max-width: 640px;
	}

	/* Profile */
	.profile-header {
		display: flex;
		gap: 1.5rem;
		align-items: flex-start;
		margin-bottom: 2rem;
	}

	.avatar {
		width: 80px;
		height: 80px;
		border-radius: 50%;
		object-fit: cover;
		flex-shrink: 0;
	}

	.profile-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.handle {
		color: color-mix(in srgb, var(--color) 50%, transparent);
		font-size: 0.875rem;
	}

	.bio { font-size: 0.875rem; line-height: 1.5; }

	.edit-btn {
		align-self: flex-start;
		margin-top: 0.25rem;
		padding: 0.25rem 0.75rem;
		font-size: 0.8rem;
		background: none;
		border: 1px solid color-mix(in srgb, var(--color) 25%, transparent);
		border-radius: 4px;
		color: inherit;
	}

	.edit-btn:hover {
		background: color-mix(in srgb, var(--color) 6%, transparent);
	}

	/* Profile edit form */
	form {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.field-label {
		display: flex;
		flex-direction: column;
		gap: 0.3rem;
		font-size: 0.75rem;
		font-weight: 600;
		color: color-mix(in srgb, var(--color) 55%, transparent);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}

	.field-label input {
		font-size: 0.9rem;
		padding: 0.4rem 0.6rem;
		border: 1px solid color-mix(in srgb, var(--color) 20%, transparent);
		border-radius: 4px;
		background: transparent;
		color: inherit;
		width: 100%;
	}

	.field-label textarea {
		font-size: 0.875rem;
		padding: 0.5rem 0.6rem;
		border: 1px solid color-mix(in srgb, var(--color) 20%, transparent);
		border-radius: 4px;
		background: transparent;
		color: inherit;
		width: 100%;
		resize: vertical;
		min-height: 80px;
		display: block;
	}

	.avatar-upload {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		cursor: pointer;
		padding: 0.5rem;
		border: 1px dashed color-mix(in srgb, var(--color) 25%, transparent);
		border-radius: 6px;
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--color) 55%, transparent);
		font-weight: 400;
		text-transform: none;
		letter-spacing: 0;
	}

	.avatar-upload:hover {
		border-color: color-mix(in srgb, var(--color) 50%, transparent);
		color: var(--color);
	}

	.avatar-preview {
		width: 44px;
		height: 44px;
		border-radius: 50%;
		object-fit: cover;
		flex-shrink: 0;
	}

	.avatar-upload-hint { flex: 1; }

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0,0,0,0);
		white-space: nowrap;
		border: 0;
	}

	.form-actions {
		display: flex;
		justify-content: flex-start;
		gap: 0.5rem;
		padding: 0;
	}

	.form-actions button[type="submit"] {
		padding: 0.375rem 1rem;
		background: var(--color);
		color: var(--bg);
		border: none;
		border-radius: 4px;
		font-size: 0.875rem;
	}

	.form-actions button[type="button"] {
		padding: 0.375rem 0.75rem;
		background: none;
		border: 1px solid color-mix(in srgb, var(--color) 20%, transparent);
		border-radius: 4px;
		font-size: 0.875rem;
		color: inherit;
	}

	.posts-link {
		font-size: 0.85rem;
		color: color-mix(in srgb, var(--color) 55%, transparent);
		text-decoration: none;
	}

	.posts-link:hover { color: var(--color); }
</style>
