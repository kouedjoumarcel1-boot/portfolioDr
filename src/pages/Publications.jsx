import { useState } from 'react'
import { FileText, Download, ExternalLink } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import CtaBanner from '../components/CtaBanner'

export default function Publications() {
  const { t } = useLang()
  const pub = t.publications
  const [filter, setFilter] = useState('all')

  const types = [...new Set(pub.items.map((p) => p.type))]
  // Si on change de langue, le filtre actif n'existe plus : retour à "Tout"
  const active = filter === 'all' || types.includes(filter) ? filter : 'all'
  const list = active === 'all' ? pub.items : pub.items.filter((p) => p.type === active)

  const filterBtn = (isActive) =>
    `px-4 py-2 rounded-full text-sm font-medium transition ${
      isActive
        ? 'bg-marine-800 text-white'
        : 'bg-white border border-slate-200 text-marine-900 hover:border-sante-500'
    }`

  const actionBtn =
    'inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap'

  return (
    <>
      <PageHeader title={t.nav.publications} subtitle={pub.intro} />

      <section className="max-w-4xl mx-auto px-4 py-16">
        <div className="flex flex-wrap gap-3 justify-center mb-10">
          <button className={filterBtn(active === 'all')} onClick={() => setFilter('all')}>
            {pub.all}
          </button>
          {types.map((type) => (
            <button key={type} className={filterBtn(active === type)} onClick={() => setFilter(type)}>
              {type}
            </button>
          ))}
        </div>

        <ul className="space-y-4">
          {list.map((item) => {
            const hasAccess = item.url || item.file

            return (
              <li
                key={item.title}
                className="flex flex-col sm:flex-row sm:items-start gap-4 p-5 rounded-xl border border-slate-200 bg-white hover:shadow-md transition"
              >
                <div className="hidden sm:flex shrink-0 w-12 h-12 rounded-lg bg-sante-500/10 text-sante-600 items-center justify-center">
                  <FileText className="w-6 h-6" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-sante-600">
                    {item.type} · {item.year}
                  </p>
                  <h2 className="mt-1 font-semibold text-marine-900 leading-snug">{item.title}</h2>
                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {item.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>

                <div className="shrink-0 flex flex-col gap-2">
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`${actionBtn} bg-marine-800 text-white hover:bg-marine-700`}
                    >
                      <ExternalLink className="w-4 h-4" /> {pub.view}
                    </a>
                  )}
                  {item.file && (
                    <a
                      href={item.file}
                      download
                      className={`${actionBtn} border border-marine-800 text-marine-800 hover:bg-marine-800 hover:text-white`}
                    >
                      <Download className="w-4 h-4" /> {pub.download}
                    </a>
                  )}
                  {!hasAccess && (
                    <span className={`${actionBtn} bg-gris-clair text-slate-500 cursor-default`}>
                      {pub.soon}
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <CtaBanner />
    </>
  )
}