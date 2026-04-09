import SubsonicAPI from 'subsonic-api'

export function createClient(url: string, username: string, password: string) {
	return new SubsonicAPI({ url, auth: { username, password } })
}

export type { SubsonicAPI }
