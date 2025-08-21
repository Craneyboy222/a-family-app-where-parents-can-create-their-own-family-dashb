import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { method } = req;
    const db = await connectToDatabase();

    switch (method) {
        case 'GET':
            const categories = await db.collection('Categories').find({}).toArray();
            res.status(200).json(categories);
            break;
        case 'POST':
            const { name } = req.body;

            if (!name) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const result = await db.collection('Categories').insertOne({ name });
            res.status(201).json({ categoryId: result.insertedId });
            break;
        default:
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${method} Not Allowed`);
    }
}