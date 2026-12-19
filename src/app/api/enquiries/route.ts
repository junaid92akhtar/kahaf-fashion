import { NextRequest, NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({error:parsed.error.issues[0]?.message || "Invalid enquiry"}, {status:400});
  return NextResponse.json({ok:true,accepted:true});
}
