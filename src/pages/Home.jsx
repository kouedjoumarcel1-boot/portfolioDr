import { Link } from 'react-router-dom'
import { ArrowRight, Download } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import SectionTitle from '../components/SectionTitle'
import ExpertiseIcon from '../components/ExpertiseIcon'
import Reveal from '../components/Reveal'

export default function Home() {
  const { t, lang } = useLang()
  const p = t.profile

  return (
    <>
      {/* HERO */}
      <section className="bg-gradient-to-br from-marine-900 via-marine-800 to-marine-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div>
              <p className="text-sante-500 font-semibold tracking-wide uppercase text-sm">
                {p.subtitle}
              </p>
              <h1 className="mt-3 text-4xl md:text-5xl font-bold leading-tight">{p.name}</h1>
              <p className="mt-2 text-xl text-slate-200">{p.title}</p>
              <p className="mt-6 text-slate-300 leading-relaxed">{p.shortBio}</p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sante-500 hover:bg-sante-600 font-semibold transition"
                >
                  {t.ctas.services} <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/40 hover:bg-white hover:text-marine-900 font-semibold transition"
                >
                  {t.ctas.mission}
                </Link>
                <a
                  href={p.cv}
                  download
                  className="inline-flex items-center gap-2 px-2 py-3 text-slate-200 hover:text-white font-medium transition"
                >
                  <Download className="w-4 h-4" /> {t.ctas.cv}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={200} className="flex justify-center md:justify-end">
            <img
              src={p.photo}
              alt={p.name}
              className="w-100 md:w-136 rounded-2xl shadow-2xl border-2 border-white/10 object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* CHIFFRES CLÉS */}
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

      {/* DOMAINES D'EXPERTISE */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <SectionTitle
          title={t.nav.expertise}
          subtitle={
            lang === 'fr'
              ? 'Mes principaux domaines d’intervention'
              : 'My main areas of intervention'
          }
        />
        <div className="grid md:grid-cols-3 gap-6">
          {t.pillars.map((e, i) => (
            <Reveal key={e.title} delay={i * 120}>
              <div className="h-full overflow-hidden rounded-xl border border-slate-200 bg-white hover:shadow-lg hover:-translate-y-1 transition">
                <img
                  src={e.image}
                  alt={e.title}
                  loading="lazy"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-sante-600">
                    {e.tag}
                  </p>
                  <h3 className="mt-1 font-semibold text-marine-900">{e.title}</h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {t.crossSkills.map((s) => (
            <span
              key={s}
              className="px-4 py-2 rounded-full bg-gris-clair text-sm font-medium text-marine-800"
            >
              {s}
            </span>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/expertises" className="inline-flex items-center gap-2 text-sante-600 font-semibold hover:underline">
            {lang === 'fr' ? 'Voir toutes les expertises' : 'See all expertise'} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  )
}