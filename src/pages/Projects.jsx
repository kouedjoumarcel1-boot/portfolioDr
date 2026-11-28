import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'

export default function Projects() {
  const { t } = useLang()
  const pr = t.projects

  return (
    <>
      <PageHeader title={t.nav.projects} subtitle={pr.subtitle} />

      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-6">
        {pr.items.map((item, i) => (
          <Reveal key={item.title} delay={(i % 2) * 100}>
            <article className="h-full p-7 rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-sante-600 tracking-wide">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="px-3 py-1 rounded-full bg-marine-800 text-white text-xs font-semibold">
                  {item.org}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold text-marine-900">{item.title}</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </section>

      <CtaBanner />
    </>
  )
}