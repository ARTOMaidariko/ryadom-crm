import Link from "next/link";
import { createRequest } from "@/app/actions";
import { statuses, statusLabels } from "@/lib/requests";

type Search = Promise<{ error?: string }>;
export default async function NewRequest({ searchParams }: { searchParams: Search }) {
  const { error } = await searchParams;
  return <><Link href="/" className="back-link">← Все заявки</Link><section className="form-page"><p className="eyebrow">НОВАЯ КАРТОЧКА</p><h1>Добавить заявку</h1><p className="muted">Заполните данные, чтобы команда могла подобрать подходящие занятия.</p>{error && <p className="flash error">{error}</p>}<form action={createRequest} className="form-card"><RequestFields /><div className="form-actions"><Link href="/" className="button button-quiet">Отмена</Link><button className="button button-primary" type="submit">Создать заявку</button></div></form></section></>;
}

export function RequestFields({ values }: { values?: { childAge?: number; district?: string; convenientTime?: string; contactMethod?: string; status?: string; comment?: string } } = {}) {
  return <><label>Возраст ребёнка, лет<input name="childAge" type="number" min="4" max="12" required defaultValue={values?.childAge ?? ""} placeholder="Например, 7" /></label><label>Район или школа<input name="district" required maxLength={120} defaultValue={values?.district ?? ""} placeholder="Например, Тверской район" /></label><label>Удобное время<input name="convenientTime" required maxLength={120} defaultValue={values?.convenientTime ?? ""} placeholder="Будни после 18:00" /></label><label>Способ связи<input name="contactMethod" required maxLength={120} defaultValue={values?.contactMethod ?? ""} placeholder="Телефон, Telegram или email" /></label><label>Статус<select name="status" defaultValue={values?.status ?? statuses[0]}>{statuses.map((status) => <option key={status} value={status}>{statusLabels[status]}</option>)}</select></label><label>Короткий комментарий<textarea name="comment" maxLength={500} rows={3} defaultValue={values?.comment ?? ""} placeholder="Дополнительные детали по заявке" /></label></>;
}
