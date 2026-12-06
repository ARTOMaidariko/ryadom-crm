"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { firstError, parseRequestForm, statuses } from "@/lib/requests";

function backToForm(path: string, message: string): never {
  redirect(`${path}?error=${encodeURIComponent(message)}`);
}

export async function createRequest(formData: FormData) {
  const parsed = parseRequestForm(formData);
  if (!parsed.success) backToForm("/new", firstError(parsed.error));
  await prisma.request.create({ data: parsed.data });
  redirect("/?notice=Заявка+добавлена");
}

export async function updateRequest(id: string, formData: FormData) {
  const parsed = parseRequestForm(formData);
  if (!parsed.success) backToForm(`/${id}`, firstError(parsed.error));
  if (!statuses.includes(parsed.data.status)) backToForm(`/${id}`, "Выберите статус из списка");
  const existing = await prisma.request.findUnique({ where: { id }, select: { id: true } });
  if (!existing) redirect("/?error=Заявка+не+найдена");
  await prisma.request.update({ where: { id }, data: parsed.data });
  redirect(`/${id}?notice=Изменения+сохранены`);
}

export async function deleteRequest(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!id) redirect("/?error=Не+указана+заявка");
  await prisma.request.deleteMany({ where: { id } });
  redirect("/?notice=Заявка+удалена");
}
