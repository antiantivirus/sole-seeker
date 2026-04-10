import { createDb, migrate } from '@sole-seeker/social'
import { SOCIAL_DB_PATH } from '$env/static/private'

const db = createDb(SOCIAL_DB_PATH)
migrate(db)

export default db
