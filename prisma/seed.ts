import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.pricingPlan.createMany({
    data: [
      { name: "Starter", price: 5, description: "A low-cost way to start posting short-form.", deliverables: "5 short-form clips per month", active: true },
      { name: "Growth", price: 15, description: "For a steady weekly posting rhythm.", deliverables: "20 short-form clips per month", featured: true, active: true },
      { name: "Scale", price: 29, description: "For creators sharing clips across channels.", deliverables: "50 short-form clips per month", active: true },
    ],
  });
}

main().finally(() => prisma.$disconnect());
