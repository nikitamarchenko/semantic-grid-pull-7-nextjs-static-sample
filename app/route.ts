import { NextApiRequest, NextApiResponse } from "next";
import { NextResponse } from "next/server";

export const dynamic = "force-static";

const PUB_PATH = process.env.JWT_PUBLIC_KEY!;

export const GET = async () => {
  return Response.json({ message: PUB_PATH })
} 
