import type { NextApiRequest, NextApiResponse } from 'next'
import { getDb } from '../../lib/mongodb'
import { ObjectId } from 'mongodb'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  // Simple cookie check for demo
  const auth = req.cookies['admin_auth']
  if (auth !== '1') return res.status(401).json({ error: 'Unauthorized' })
  const db = await getDb()

  if (req.method === 'GET') {
    const bookings = await db.collection('meeting_bookings').find({}).sort({ createdAt: -1 }).toArray()
    return res.status(200).json({ bookings })
  }

  if (req.method === 'DELETE') {
    const { id } = req.query
    if (id) {
      await db.collection('meeting_bookings').deleteOne({ _id: new ObjectId(id as string) })
      return res.status(200).json({ success: true })
    } else {
      await db.collection('meeting_bookings').deleteMany({})
      return res.status(200).json({ success: true })
    }
  }

  if (req.method === 'PATCH') {
    const { id } = req.query
    const { status } = req.body
    if (!id || !status) return res.status(400).json({ error: 'Missing id or status' })
    await db.collection('meeting_bookings').updateOne(
      { _id: new ObjectId(id as string) },
      { $set: { status } }
    )
    return res.status(200).json({ success: true })
  }

  return res.status(405).end()
}
