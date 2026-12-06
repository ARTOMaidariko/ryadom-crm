import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { statusLabels } from "@/lib/requests";

export const dynamic = "force-dynamic";

type Search = Promise<{ error?: string; notice?: string }>;
export default async function Home({ searchParams }: { searchParams: Search }) {
  const [requests, search] = await Promise.all([
    prisma.request.findMany({ orderBy: [{ createdAt: "desc" }, { id: "asc" }] }),
    searchParams,
  ]);
  return <>
    <section className="page-heading"><div><p className="eyebrow">РАБОЧЕЕ ПРОСТРАНСТВО</p><h1>Заявки родителей</h1><p className="muted">Обрабатывайте запросы на подбор кружков в одном месте.</p></div><div className="count-card"><strong>{requests.length}</strong><span>всего заявок</span></div></section>
    {search.error && <p className="flash error">{search.error}</p>}{search.notice && <p className="flash success">{search.notice}</p>}
    <section className="panel"><div className="panel-heading"><div><h2>Все заявки</h2><p className="muted">Сначала последние добавленные</p></div></div>
      {requests.length === 0 ? <div className="empty"><div className="empty-icon">＋</div><h3>Заявок пока нет</h3><p className="muted">Добавьте первую карточку или загрузите контрольные данные командой <code>npm run seed</code>.</p><Link className="button button-primary" href="/new">Создать заявку</Link></div> : <div className="table-wrap"><table><thead><tr><th>Заявка</th><th>Возраст</th><th>Район / школа</th><th>Удобное время</th><th>Статус</th><th></th></tr></thead><tbody>{requests.map((item) => <tr key={item.id}><td><Link className="request-link" href={`/${item.id}`}>#{item.id.slice(-6).toUpperCase()}</Link><small>{item.createdAt.toLocaleDateString("ru-RU")}</small></td><td>{item.childAge} лет</td><td>{item.district}</td><td>{item.convenientTime}</td><td><span className={`badge status-${item.status.toLowerCase()}`}>{statusLabels[item.status]}</span></td><td><Link className="text-link" href={`/${item.id}`}>Открыть →</Link></td></tr>)}</tbody></table></div>}
    </section>
  </>;
}
