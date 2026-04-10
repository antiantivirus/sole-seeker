import { NAVIDROME_URL } from '$env/static/private'

/**
 * Update the display name (Navidrome's `name` field) for a user
 * via Navidrome's own REST API (separate from Subsonic).
 */
export async function updateNavidromeDisplayName(
	username: string,
	password: string,
	name: string
) {
	// 1. Login to get JWT + user ID
	const loginRes = await fetch(`${NAVIDROME_URL}/auth/login`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify({ username, password })
	})
	if (!loginRes.ok) throw new Error(`Navidrome login failed: ${loginRes.status}`)

	const login = await loginRes.json()
	const { token, id, isAdmin } = login

	// 2. Update the user's name
	const updateRes = await fetch(`${NAVIDROME_URL}/api/user/${id}`, {
		method: 'PUT',
		headers: {
			'Content-Type': 'application/json',
			'X-Nd-Authorization': `Bearer ${token}`
		},
		body: JSON.stringify({ id, userName: username, name, isAdmin })
	})
	if (!updateRes.ok) throw new Error(`Navidrome user update failed: ${updateRes.status}`)
}
