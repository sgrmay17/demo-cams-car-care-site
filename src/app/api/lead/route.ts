import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // For the demo, we log the lead to the terminal.
    // Later, this will send the data to your Supabase CRM.
    console.log("\n=== NEW LEAD FROM CAMS CAR CARE WEBSITE ===");
    console.log("Time:        ", new Date().toLocaleString("en-GB"));
    console.log("Name:        ", body.name);
    console.log("Phone:       ", body.phone);
    console.log("Email:       ", body.email || "(not provided)");
    console.log("Vehicle Reg: ", body.vehicleReg || "(not provided)");
    console.log("Service:     ", body.service);
    console.log("Message:     ", body.message);
    console.log("===========================================\n");

    // SUPABASE INTEGRATION (enable later):
    //
    // const res = await fetch(`${process.env.SUPABASE_URL}/functions/v1/ingest-lead`, {
    //   method: "POST",
    //   headers: {
    //     "Content-Type": "application/json",
    //     "x-webhook-secret": process.env.WEBHOOK_SECRET!,
    //   },
    //   body: JSON.stringify({
    //     client_id: process.env.CLIENT_ID,
    //     name: body.name,
    //     email: body.email,
    //     phone: body.phone,
    //     source: "website",
    //     message: `Service: ${body.service} | Vehicle: ${body.vehicleReg} | Message: ${body.message}`,
    //   }),
    // });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}