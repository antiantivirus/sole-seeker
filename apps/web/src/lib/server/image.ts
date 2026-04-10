import sharp from 'sharp'

export async function processAvatar(buffer: Buffer): Promise<Buffer> {
	return sharp(buffer)
		.resize(300, 300, { fit: 'cover', position: 'centre' })
		.jpeg({ quality: 85, progressive: true })
		.toBuffer()
}

export async function processPostImage(buffer: Buffer): Promise<Buffer> {
	return sharp(buffer)
		.resize(1000, undefined, { fit: 'inside', withoutEnlargement: true })
		.jpeg({ quality: 85, progressive: true })
		.toBuffer()
}
