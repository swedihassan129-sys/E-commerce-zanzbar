import axios from 'axios';
import { prisma } from '../../lib/prisma';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { kiasi, simu } = req.body;
  await new Promise(resolve => setTimeout(resolve, 1000));

  return res.status(200).json({ 
    success: true, 
    message: `Ombi la malipo la TZS ${kiasi} limetumwa kwa ${simu}. Tafadhali weka PIN.` 
  });
}