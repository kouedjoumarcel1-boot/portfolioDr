import { GraduationCap } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import SectionTitle from '../components/SectionTitle'
import CtaBanner from '../components/CtaBanner'

export default function Education() {
  const { t } = useLang()
  const ed = t.education

  return (
    <>
      <PageHeader title={t.nav.education} subtitle={ed.title} />

      <section className="max-w-4xl mx-auto px-4 py-16 space-y-5 leading-relaxed">
        {ed.paragraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </section>

      <section className="bg-gris-clair">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <SectionTitle title={ed.certTitle} />
          <ol className="relative border-l-2 border-sante-500/40 ml-3 space-y-8">
            {ed.certs.map((c) => (
              <li key={c.year} className="pl-8 relative">
                <span className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-white border-2 border-sante-500 flex items-center justify-center">
                  <GraduationCap className="w-3 h-3 text-sante-600" />
                </span>
                <p className="text-sm font-semibold text-sante-600">{c.year}</p>
                <p className="mt-1 text-marine-900 font-medium">{c.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <SectionTitle title={ed.toolsTitle} />
        <div className="flex flex-wrap justify-center gap-3">
          {ed.tools.map((tool) => (
            <span
              key={tool}
              className="px-4 py-2 rounded-full bg-marine-800 text-white text-sm font-medium"
            >
              {tool}
            </span>
          ))}
        </div>
      </section>

      <CtaBanner />
    </>
  )
}