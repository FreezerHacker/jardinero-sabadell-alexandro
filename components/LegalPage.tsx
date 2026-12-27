import { Breadcrumbs } from "./Breadcrumbs";

export function LegalPage({ title, path, children }: { title: string; path: string; children: React.ReactNode }) {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <Breadcrumbs items={[{ href: path, label: title }]} />
          <h1 className="page-title">{title}</h1>
        </div>
      </section>
      <section className="section">
        <div className="wrap prose">{children}</div>
      </section>
    </>
  );
}
