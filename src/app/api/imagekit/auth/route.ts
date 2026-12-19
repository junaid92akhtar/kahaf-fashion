import { NextRequest, NextResponse } from "next/server";
import { applicationDefault, cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import ImageKit from "imagekit";

const ADMIN_EMAIL = "kahaffashion657@gmail.com";

function adminApp() {
  if (getApps().length) return getApps()[0];
  if (process.env.FIREBASE_ADMIN_PROJECT_ID && process.env.FIREBASE_ADMIN_CLIENT_EMAIL && process.env.FIREBASE_ADMIN_PRIVATE_KEY) {
    return initializeApp({ credential: cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g,"\n"),
    }) });
  }
  return initializeApp({ credential: applicationDefault() });
}

export async function POST(request: NextRequest) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return NextResponse.json({error:"Unauthorized"}, {status:401});
  try {
    const decoded = await getAuth(adminApp()).verifyIdToken(authorization.slice(7));
    if (decoded.email?.toLowerCase() !== (process.env.ADMIN_EMAIL || ADMIN_EMAIL).toLowerCase()) return NextResponse.json({error:"Forbidden"}, {status:403});
  } catch {
    return NextResponse.json({error:"Unauthorized"}, {status:401});
  }

  if (!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
    return NextResponse.json({error:"ImageKit is not configured"}, {status:503});
  }
  const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
  });
  return NextResponse.json({
    ...imagekit.getAuthenticationParameters(),
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  });
}
