import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { verifyAdmin } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { method } = req;
    const token = req.headers.authorization;

    if (!verifyAdmin(token)) {
        return res.status(403).json({ error: 'Forbidden' });
    }

    const db = await connectToDatabase();

    switch (method) {
        case 'GET':
            const users = await db.collection('Users').find({}).toArray();
            res.status(200).json(users);
            break;
        case 'DELETE':
            const { userId } = req.body;

            if (!userId) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            await db.collection('Users').deleteOne({ UserID: userId });
            res.status(204).end();
            break;
        default:
            res.setHeader('Allow', ['GET', 'DELETE']);
            res.status(405).end(`Method ${method} Not Allowed`);
    }
}