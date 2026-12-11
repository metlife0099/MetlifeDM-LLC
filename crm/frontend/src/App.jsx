const foundations = [
  ['Employee portal', 'Dedicated experience for employees and authorized supervisors.'],
  ['Secure API', 'Independent MongoDB database, environment validation, and protected origin policy.'],
  ['Real-time ready', 'Socket.IO transport is initialized for authenticated communication in Phase 2.'],
];

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
        <div className="w-full">
          <p className="mb-4 text-sm font-bold tracking-[0.24em] text-[#B18B22]">METLIFEDM LLC</p>
          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-[#0A2342] md:text-6xl">CRM foundation is ready.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">Phase 1 establishes the isolated employee and supervisor portal. Authentication, role dashboards, and business modules will be added in the following phases.</p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {foundations.map(([title, copy]) => (
              <article key={title} className="border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-5 h-1 w-12 bg-[#D4AF37]" />
                <h2 className="text-lg font-semibold text-[#0A2342]">{title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
