import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import CtaBanner from '../components/CtaBanner'

export default function About() {
  const { t } = useLang()
  const p = t.profile

  return (
    <>
      <PageHeader title={t.nav.about} subtitle={`${p.subtitle} · ${p.title}`} />

      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-10 items-start">
        <img
          src={p.photo}
          alt={p.name}
          className="w-full max-w-xs mx-auto md:mx-0 rounded-2xl shadow-lg object-cover"
        />
        <div className="md:col-span-2">
          <h2 className="text-2xl font-bold text-marine-900">{p.name}</h2>
          <p className="text-sante-600 font-medium mt-1">{p.title}</p>
          <p className="mt-6 leading-relaxed">{t.about.bio}</p>

          <h3 className="mt-8 font-semibold text-marine-900">{t.about.skillsTitle}</h3>
          <div className="mt-3 flex flex-wrap gap-3">
            {t.crossSkills.map((s) => (
              <span
                key={s}
                className="px-4 py-2 rounded-full bg-gris-clair text-sm font-medium text-marine-800"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gris-clair">
        <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {t.stats.map((s) => (
            <div key={s.label}>
              <p className="text-4xl font-bold text-marine-800">{s.value}</p>
              <p className="mt-2 text-sm text-slate-600">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}