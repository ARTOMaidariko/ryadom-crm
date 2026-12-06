import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteRequest, updateRequest } from "@/app/actions";
import { RequestFields } from "@/app/request-fields";
import { prisma } from "@/lib/prisma";

type Search = Promise<{ error?: string; notice?: string }>;
export const dynamic = "force-dynamic";
export default async function RequestPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Search }) {
  const [{ id }, search] = await Promise.all([params, searchParams]);
  const item = await prisma.request.findUnique({ where: { id } });
  if (!item) notFound();
  const save = updateRequest.bind(null, item.id);
  return <><Link href="/" className="back-link">← Все заявки</Link><section className="form-page"><p className="eyebrow">КАРТОЧКА ЗАЯВКИ · #{item.id.slice(-6).toUpperCase()}</p><h1>Данные родителя</h1><p className="muted">Создана {item.createdAt.toLocaleString("ru-RU")}</p>{search.error && <p className="flash error">{search.error}</p>}{search.notice && <p className="flash success">{search.notice}</p>}<form action={save} className="form-card"><RequestFields values={item} /><p className="muted timestamps">Последнее изменение: {item.updatedAt.toLocaleString("ru-RU")}</p><div className="form-actions"><button className="button button-primary" type="submit">Сохранить изменения</button></div></form><form action={deleteRequest} className="delete-form"><input type="hidden" name="id" value={item.id} /><div><strong>Удалить карточку</strong><p className="muted">Это действие нельзя отменить.</p></div><button className="button button-danger" type="submit">Удалить</button></form></section></>;
}
