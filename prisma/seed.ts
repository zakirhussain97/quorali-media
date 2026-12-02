import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.pricingPlan.createMany({
    data: [
      { name: "Free", price: 0, description: "Try the full clipping workflow.", deliverables: "3 source videos per month; exports up to 720p with a Quorali watermark", active: true },
      { name: "Starter", price: 10, description: "For a steady stream of new content.", deliverables: "10 source videos per month; planned 1080p exports without a watermark", active: false },
      { name: "Growth", price: 20, description: "For creators posting throughout the week.", deliverables: "20 source videos per month; planned 1080p exports without a watermark", featured: true, active: false },
      { name: "Studio", price: 30, description: "For a bigger monthly video pipeline.", deliverables: "30 source videos per month; planned 1080p exports without a watermark", active: false },
    ],
  });
}

main().finally(() => prisma.$disconnect());
