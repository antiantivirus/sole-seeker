import { createClient } from './client.js'

export interface AuthUser {
	username: string
	email: string
	isAdmin: boolean
}

export async function authenticate(url: string, username: string, password: string): Promise<AuthUser> {
	console.log(`[auth] pinging ${url} as ${username}`)
	const client = createClient(url, username, password)

	let ping: Awaited<ReturnType<typeof client.ping>>
	try {
		ping = await client.ping()
	} catch (err) {
		console.error('[auth] ping threw:', err)
		throw err
	}

	console.log('[auth] ping response:', JSON.stringify(ping))

	if (ping.status !== 'ok') {
		throw new Error(`Ping failed: ${JSON.stringify(ping)}`)
	}

	const { user } = await client.getUser({ username })
	return {
		username: user.username,
		email: user.email,
		isAdmin: user.adminRole
	}
}
