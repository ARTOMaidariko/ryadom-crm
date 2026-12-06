import type { Metadata } from "next";
import Link from "next/link";
import "./styles.css";

export const metadata: Metadata = {
  title: "Рядом — CRM заявок",
  description: "Локальная CRM для команды продукта «Рядом»",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body><header className="topbar"><Link href="/" className="brand"><span className="brand-mark">Р</span><span>рядом <small>CRM команды</small></span></Link><Link href="/new" className="button button-primary">+ Новая заявка</Link></header><main className="container">{children}</main><footer>Учебный локальный прототип CRM продукта «Рядом»</footer></body></html>;
}
