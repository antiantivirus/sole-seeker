<script lang="ts">
	import { enhance } from '$app/forms'

	let { form } = $props()
</script>

<div class="login">
	<h1>Sole Seeker</h1>
	<form method="POST" use:enhance>
		{#if form?.error}
			<p class="error">{form.error}</p>
		{/if}
		<label>
			Username
			<input type="text" name="username" autocomplete="username" required />
		</label>
		<label>
			Password
			<input type="password" name="password" autocomplete="current-password" required />
		</label>
		<button type="submit">Sign in</button>
	</form>
</div>

<style>
	.login {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 100vh;
		gap: 2rem;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		width: 100%;
		max-width: 320px;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		font-size: 0.875rem;
	}

	input {
		padding: 0.5rem 0.75rem;
		border: 1px solid #ccc;
		border-radius: 4px;
		font-size: 1rem;
	}

	button {
		padding: 0.625rem;
		background: #000;
		color: #fff;
		border: none;
		border-radius: 4px;
		font-size: 1rem;
		cursor: pointer;
	}

	button:hover {
		background: #333;
	}

	.error {
		color: #c00;
		font-size: 0.875rem;
		margin: 0;
	}
</style>
