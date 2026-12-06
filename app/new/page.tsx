import Link from "next/link";
import { createRequest } from "@/app/actions";
import { RequestFields } from "@/app/request-fields";

type Search = Promise<{ error?: string }>;
export default async function NewRequest({ searchParams }: { searchParams: Search }) {
  const { error } = await searchParams;
  return <><Link href="/" className="back-link">← Все заявки</Link><section className="form-page"><p className="eyebrow">НОВАЯ КАРТОЧКА</p><h1>Добавить заявку</h1><p className="muted">Заполните данные, чтобы команда могла подобрать подходящие занятия.</p>{error && <p className="flash error">{error}</p>}<form action={createRequest} className="form-card"><RequestFields /><div className="form-actions"><Link href="/" className="button button-quiet">Отмена</Link><button className="button button-primary" type="submit">Создать заявку</button></div></form></section></>;
}

