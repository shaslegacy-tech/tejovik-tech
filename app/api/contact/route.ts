import { NextResponse } from "next/server";

// Email delivery is not configured yet. Do not return a success response for
// enquiries that have not actually been delivered or persisted.
export async function POST() {
  return NextResponse.json(
    { ok: false, error: "Contact delivery is not configured. Please use the email enquiry link." },
    { status: 501 }
  );
}
