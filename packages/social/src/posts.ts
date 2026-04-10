import type { Database } from 'better-sqlite3'

export interface Post {
	id: number
	username: string
	content: string
	track_id: string | null
	album_id: string | null
	created_at: number
}

export function getPosts(db: Database, username: string): Post[] {
	return db.prepare<string, Post>(
		'SELECT * FROM posts WHERE username = ? ORDER BY created_at DESC'
	).all(username)
}

export function createPost(
	db: Database,
	username: string,
	content: string,
	opts: { track_id?: string; album_id?: string } = {}
): Post {
	const result = db.prepare(`
		INSERT INTO posts (username, content, track_id, album_id)
		VALUES (@username, @content, @track_id, @album_id)
	`).run({ username, content, track_id: opts.track_id ?? null, album_id: opts.album_id ?? null })

	return db.prepare<number, Post>(
		'SELECT * FROM posts WHERE id = ?'
	).get(result.lastInsertRowid as number)!
}

export function deletePost(db: Database, id: number, username: string) {
	db.prepare(
		'DELETE FROM posts WHERE id = ? AND username = ?'
	).run(id, username)
}

export function getAllPosts(db: Database, limit: number, offset: number): (Post & { display_name: string | null })[] {
	return db.prepare<[number, number], Post & { display_name: string | null }>(`
		SELECT posts.*, profiles.display_name
		FROM posts
		LEFT JOIN profiles ON posts.username = profiles.username
		ORDER BY posts.created_at DESC
		LIMIT ? OFFSET ?
	`).all(limit, offset)
}

export function countAllPosts(db: Database): number {
	const row = db.prepare<[], { n: number }>('SELECT COUNT(*) as n FROM posts').get()!
	return row.n
}
