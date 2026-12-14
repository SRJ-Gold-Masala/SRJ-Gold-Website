import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";
import { sendEnquiryEmail } from "@/lib/mail";

const Schema = z.object({
  name:        z.string().min(2),
  phone:       z.string().min(6),
  email:       z.string().email(),
  quantity:    z.string().optional(),
  message:     z.string().optional(),
  productId:   z.string().optional(),
  productName: z.string().optional(),
});

// Saving to the database and emailing are independent: the enquiry only
// fails if neither works, so a database outage never loses a customer.
async function saveEnquiry(data: z.infer<typeof Schema>) {
  const base = { name:data.name, phone:data.phone, email:data.email, quantity:data.quantity, message:data.message };
  try {
    await db.enquiry.create({ data: { ...base, productId: data.productId } });
    return true;
  } catch {
    // e.g. the product id isn't in the database: keep the enquiry without the link
    try {
      await db.enquiry.create({ data: base });
      return true;
    } catch (err) {
      console.error("[ENQUIRY] could not save to database:", (err as Error).message);
      return false;
    }
  }
}

export async function POST(req: NextRequest) {
  let data: z.infer<typeof Schema>;
  try {
    data = Schema.parse(await req.json());
  } catch {
    return NextResponse.json({ success:false, error:"Please check your name, phone and email." }, { status:400 });
  }

  const [saved, emailed] = await Promise.all([
    saveEnquiry(data),
    sendEnquiryEmail({
      customerName:  data.name,
      customerEmail: data.email,
      customerPhone: data.phone,
      productName:   data.productName,
      quantity:      data.quantity,
      message:       data.message,
    }).then(() => true, (err) => { console.error("[ENQUIRY] could not send email:", err?.message); return false; }),
  ]);

  if (!saved && !emailed) {
    return NextResponse.json({ success:false, error:"Sorry, we couldn't send your enquiry. Please call or WhatsApp us." }, { status:503 });
  }
  return NextResponse.json({ success: true });
}
