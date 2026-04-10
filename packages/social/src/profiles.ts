import type { Database } from 'better-sqlite3'

export interface Profile {
	username: string
	display_name: string | null
	bio: string | null
	avatar_url: string | null
	created_at: number
}

export function getProfile(db: Database, username: string): Profile | null {
	return db.prepare<string, Profile>(
		'SELECT * FROM profiles WHERE username = ?'
	).get(username) ?? null
}

export function upsertProfile(
	db: Database,
	username: string,
	data: { display_name?: string; bio?: string; avatar_url?: string }
) {
	db.prepare(`
		INSERT INTO profiles (username, display_name, bio, avatar_url)
		VALUES (@username, @display_name, @bio, @avatar_url)
		ON CONFLICT(username) DO UPDATE SET
			display_name = coalesce(@display_name, display_name),
			bio          = coalesce(@bio, bio),
			avatar_url   = coalesce(@avatar_url, avatar_url)
	`).run({ username, display_name: null, bio: null, avatar_url: null, ...data })
}
