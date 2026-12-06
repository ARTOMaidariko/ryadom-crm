import { PrismaClient, RequestStatus } from "@prisma/client";
const prisma = new PrismaClient();
const examples = [
  { childAge: 7, district: "Тверской район", convenientTime: "Будни после 18:00", contactMethod: "Telegram: @parent_demo", status: RequestStatus.NEW, comment: "Интересуют занятия рядом с метро." },
  { childAge: 10, district: "Школа № 1234, район Хамовники", convenientTime: "Суббота утром", contactMethod: "Телефон: +7 900 000-00-02", status: RequestStatus.CLARIFYING, comment: "Уточняем приемлемое время в пути." },
  { childAge: 5, district: "Академический район", convenientTime: "Понедельник и среда после 17:00", contactMethod: "Email: parent.demo@example.test", status: RequestStatus.CLOSED, comment: "Учебная закрытая заявка." },
];
async function main() {
  await prisma.request.deleteMany();
  await prisma.request.createMany({ data: examples });
  console.log(`База сброшена. Контрольные заявки восстановлены: ${examples.length}`);
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(async () => prisma.$disconnect());
