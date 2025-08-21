import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';
import { verifyToken } from '../../utils/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { method } = req;
    const token = req.headers.authorization;

    if (!verifyToken(token)) {
        return res.status(401).json({ error: 'Unauthorized' });
    }

    const db = await connectToDatabase();

    switch (method) {
        case 'GET':
            const users = await db.collection('Users').find({}).toArray();
            res.status(200).json(users);
            break;
        default:
            res.setHeader('Allow', ['GET']);
            res.status(405).end(`Method ${method} Not Allowed`);
    }
}