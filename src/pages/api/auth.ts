import { NextApiRequest, NextApiResponse } from 'next';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { connectToDatabase } from '../../utils/db';
import { validateLoginInput, validateRegisterInput } from '../../utils/validation';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const { method } = req;
    const db = await connectToDatabase();

    switch (method) {
        case 'POST':
            const { email, password } = req.body;

            if (!validateLoginInput(email, password)) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const user = await db.collection('Users').findOne({ email });
            if (!user) {
                return res.status(401).json({ error: 'User not found' });
            }

            const isMatch = await bcrypt.compare(password, user.PasswordHash);
            if (!isMatch) {
                return res.status(401).json({ error: 'Incorrect password' });
            }

            const token = jwt.sign({ userId: user.UserID }, process.env.JWT_SECRET!, {
                expiresIn: '1h',
            });

            res.status(200).json({ token });
            break;
        case 'PUT':
            const { name, role, email: regEmail, password: regPassword } = req.body;

            if (!validateRegisterInput(name, role, regEmail, regPassword)) {
                return res.status(400).json({ error: 'Invalid input' });
            }

            const emailExists = await db.collection('Users').findOne({ email: regEmail });
            if (emailExists) {
                return res.status(409).json({ error: 'Email already registered' });
            }

            const passwordHash = await bcrypt.hash(regPassword, 10);

            const result = await db.collection('Users').insertOne({
                Name: name,
                Role: role,
                Email: regEmail,
                PasswordHash: passwordHash,
            });

            res.status(201).json({ userId: result.insertedId });
            break;
        default:
            res.setHeader('Allow', ['POST', 'PUT']);
            res.status(405).end(`Method ${method} Not Allowed`);
    }
}