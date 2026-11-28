import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'

export default function Services() {
  const { t } = useLang()
  const s = t.services

  return (
    <>
      <PageHeader title={t.nav.services} subtitle={s.intro} />

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {s.items.map((text, i) => (
            <Reveal key={text} delay={(i % 3) * 100}>
              <div className="h-full p-6 rounded-xl border border-slate-200 bg-white hover:shadow-lg hover:-translate-y-1 transition">
                <div className="w-12 h-12 rounded-lg bg-marine-800 text-white flex items-center justify-center font-bold">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <p className="mt-4 leading-relaxed text-slate-700">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm italic text-slate-500">{s.note}</p>
      </section>

      <CtaBanner />
    </>
  )
}