import { VercelRequest, VercelResponse } from '@vercel/node';
import app, { initDB } from '../src/index';

export default async (req: VercelRequest, res: VercelResponse) => {
    await initDB();
    app(req, res);
};
