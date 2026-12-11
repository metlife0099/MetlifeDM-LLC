const controls = [
  'CEO and Super Admin console isolated from the public website admin',
  'Backend-enforced role and resource permissions planned for Phase 2',
  'Independent CRM database and security configuration',
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#07192f] text-white">
      <section className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-16">
        <div className="grid w-full gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-bold tracking-[0.24em] text-[#D4AF37]">CRM ADMINISTRATION</p>
            <h1 className="text-4xl font-semibold tracking-tight md:text-6xl">Company control starts with a secure foundation.</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">This independent console will serve the CEO and authorized management team without changing the existing website administration.</p>
          </div>
          <div className="border border-white/15 bg-white/5 p-7 backdrop-blur">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">Phase 1 complete</p>
            <ul className="mt-6 space-y-5">
              {controls.map((control) => <li key={control} className="border-l-2 border-[#D4AF37] pl-4 leading-7 text-slate-200">{control}</li>)}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
