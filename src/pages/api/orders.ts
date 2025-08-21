import { NextApiRequest, NextApiResponse } from 'next';
import { connectToDatabase } from '../../utils/db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { method } = req;
    const db = await connectToDatabase();

    switch (method) {
        case 'GET':
            const orders = await db.collection('Orders').find({}).toArray();
            res.status(200).json(orders);
            break;
        case 'POST':
            const { userId, products } = req.body;

            if (!userId || !products || !Array.isArray(products)) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const result = await db.collection('Orders').insertOne({ userId, products, date: new Date() });
            res.status(201).json({ orderId: result.insertedId });
            break;
        default:
            res.setHeader('Allow', ['GET', 'POST']);
            res.status(405).end(`Method ${method} Not Allowed`);
    }
}