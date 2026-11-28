import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import CtaBanner from '../components/CtaBanner'

export default function Collaborations() {
  const { t } = useLang()
  const c = t.collaborations

  return (
    <>
      <PageHeader title={t.nav.collaborations} subtitle={c.title} />

      <section className="max-w-4xl mx-auto px-4 py-16">
        <p className="leading-relaxed text-lg">{c.text}</p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {c.partners.map((name) => (
            <span
              key={name}
              className="px-5 py-3 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-marine-800 shadow-sm"
            >
              {name}
            </span>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}