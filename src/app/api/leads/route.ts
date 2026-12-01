import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(120).optional(),
  website: z.string().trim().max(250).optional(),
  country: z.string().trim().max(100).optional(),
  industry: z.string().trim().max(100).optional(),
  service: z.string().trim().max(100).optional(),
  contentVolume: z.string().trim().max(100).optional(),
  budget: z.string().trim().max(100).optional(),
  message: z.string().trim().max(3000).optional(),
  source: z.enum(["contact", "audit"]).default("contact"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const data = leadSchema.parse(body);
    const lead = await prisma.lead.create({ data });
    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ ok: false, errors: error.flatten().fieldErrors }, { status: 400 });
    }
    console.error("Lead submission failed", error);
    return NextResponse.json({ ok: false, message: "We could not save your inquiry." }, { status: 500 });
  }
}
