import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'

export default function Gallery() {
  const { t } = useLang()
  const g = t.gallery

  return (
    <>
      <PageHeader title={t.nav.gallery} subtitle={g.subtitle} />

      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid sm:grid-cols-2 gap-8">
          {g.categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 2) * 120}>
              <Link
                to={`/galerie/${c.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-xl hover:-translate-y-1 transition"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={c.cover}
                    alt={c.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 px-3 py-1 rounded-full bg-marine-900/85 text-white text-xs font-semibold">
                    {c.items.length} {g.photos}
                  </span>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-bold text-marine-900">{c.title}</h2>
                  <p className="mt-2 text-sm text-slate-600">{c.description}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sante-600">
                    {g.open} <ArrowRight className="w-4 h-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}