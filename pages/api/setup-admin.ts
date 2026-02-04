import type { NextApiRequest, NextApiResponse } from 'next'
import { getDb } from '../../lib/mongodb'
import { hash } from 'bcryptjs'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { password } = req.body
  if (!password || password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' })
  }
  const db = await getDb()
  const passwordHash = await hash(password, 10)
  await db.collection('admins').updateOne(
    { username: 'admin' },
    { $set: { passwordHash } },
    { upsert: true }
  )
  return res.status(200).json({ success: true })
}
