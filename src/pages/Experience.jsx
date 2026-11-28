import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'

export default function Experience() {
  const { t } = useLang()
  const e = t.experience

  return (
    <>
      <PageHeader title={t.nav.experience} subtitle={e.intro} />

      <section className="max-w-4xl mx-auto px-4 py-16">
        <ol className="relative border-l-2 border-sante-500/40 ml-3 space-y-10">
          {e.items.map((item) => (
            <li key={item.period} className="pl-8 relative">
              <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-sante-500 ring-4 ring-white" />
              <Reveal>
                <p className="text-sm font-semibold text-sante-600">{item.period}</p>
                <h2 className="mt-1 text-xl font-bold text-marine-900">{item.level}</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <CtaBanner />
    </>
  )
}