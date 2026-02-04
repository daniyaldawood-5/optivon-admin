import type { NextApiRequest, NextApiResponse } from 'next'
import { getDb } from '../../lib/mongodb'
import { compare } from 'bcryptjs'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  const { password } = req.body
  const db = await getDb()
  const admin = await db.collection('admins').findOne({ username: 'admin' })
  if (!admin || !admin.passwordHash) {
    return res.status(401).json({ error: 'Admin not set up' })
  }
  const valid = await compare(password, admin.passwordHash)
  if (valid) {
    // Set a simple session cookie (for demo)
    res.setHeader('Set-Cookie', `admin_auth=1; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`)
    return res.status(200).json({ success: true })
  }
  return res.status(401).json({ error: 'Invalid password' })
}
