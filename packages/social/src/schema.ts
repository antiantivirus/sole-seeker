import type { Database } from 'better-sqlite3'

export function migrate(db: Database) {
	db.exec(`
		CREATE TABLE IF NOT EXISTS profiles (
			username     TEXT PRIMARY KEY,
			display_name TEXT,
			bio          TEXT,
			avatar_url   TEXT,
			created_at   INTEGER NOT NULL DEFAULT (unixepoch())
		);

		CREATE TABLE IF NOT EXISTS posts (
			id         INTEGER PRIMARY KEY AUTOINCREMENT,
			username   TEXT    NOT NULL REFERENCES profiles(username) ON DELETE CASCADE,
			content    TEXT    NOT NULL,
			track_id   TEXT,
			album_id   TEXT,
			created_at INTEGER NOT NULL DEFAULT (unixepoch())
		);

		CREATE INDEX IF NOT EXISTS posts_username ON posts(username);
		CREATE INDEX IF NOT EXISTS posts_created  ON posts(created_at DESC);
	`)
}
