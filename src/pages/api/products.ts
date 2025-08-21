import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { method } = req;

    const db = await connectToDatabase();

    switch (method) {
        case 'GET':
            const products = await db.collection('Products').find({}).toArray();
            res.status(200).json(products);
            break;
        case 'POST':
            const { name, price } = req.body;

            if (!name || !price) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const result = await db.collection('Products').insertOne({ name, price });
            res.status(201).json({ productId: result.insertedId });
            break;
        default:
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${method} Not Allowed`);
    }
}