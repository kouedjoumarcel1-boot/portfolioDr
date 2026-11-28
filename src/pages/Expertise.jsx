import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import ExpertiseIcon from '../components/ExpertiseIcon'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'

export default function Expertise() {
  const { t, lang } = useLang()

  return (
    <>
      <PageHeader
        title={t.nav.expertise}
        subtitle={
          lang === 'fr'
            ? 'Des domaines d’expertise au croisement de la médecine, de l’économie et des politiques de santé.'
            : 'Areas of expertise at the crossroads of medicine, economics and health policy.'
        }
      />

      <section className="max-w-6xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-6">
        {t.expertise.map((e, i) => (
          <Reveal key={e.title} delay={(i % 2) * 100}>
            <article className="h-full flex gap-5 items-start p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-lg transition">
              <div className="shrink-0 w-14 h-14 rounded-xl bg-sante-500/10 text-sante-600 flex items-center justify-center">
                <ExpertiseIcon name={e.icon} className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs font-semibold text-sante-600 tracking-wide">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-1 text-lg font-bold text-marine-900">{e.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{e.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </section>

      <CtaBanner />
    </>
  )
}