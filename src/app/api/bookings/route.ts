import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(120).optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  timezone: z.string().trim().min(2).max(100),
  requirements: z.string().trim().max(3000).optional(),
});

export async function POST(request: Request) {
  try {
    const data = bookingSchema.parse(await request.json());
    const booking = await prisma.booking.create({ data });
    return NextResponse.json({ ok: true, id: booking.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ ok: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    if (typeof error === "object" && error !== null && "code" in error && error.code === "P2002") {
      return NextResponse.json({ ok: false, message: "That time is no longer available." }, { status: 409 });
    }
    console.error("Booking failed", error);
    return NextResponse.json({ ok: false, message: "We could not confirm the booking." }, { status: 500 });
  }
}
