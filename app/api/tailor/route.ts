import { NextResponse } from 'next/server';
export async function POST(){return NextResponse.json({message:'AI tailoring is not configured. Use the local matcher or add an AI provider to this route.'},{status:501});}
