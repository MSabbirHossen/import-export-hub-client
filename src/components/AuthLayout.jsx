export default function AuthLayout({ title, intro, children, footer }) {
  return (
    <main className="wrap page grid gap-12 lg:grid-cols-[minmax(0,27rem)_1fr] lg:gap-20">
      <div>
        <h1 className="title">{title}</h1>
        {intro && <p className="mt-3 text-muted">{intro}</p>}
        <div className="mt-8">{children}</div>
        {footer && <p className="mt-8">{footer}</p>}
      </div>
      <div aria-hidden="true" className="hidden content-end gap-[3px] lg:grid">
        <div className="container-box paint-yellow h-28 w-3/4" />
        <div className="container-box paint-green ml-auto h-28 w-3/4" />
        <div className="container-box paint-oxide h-28 w-3/4" />
        <div className="h-3 bg-ground" />
      </div>
    </main>
  );
}
