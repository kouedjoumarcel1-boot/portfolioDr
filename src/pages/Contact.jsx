import { useState } from 'react'
import {
  Mail, Phone, MessageCircle, Globe, MapPin, Send, Download,
  CheckCircle2, AlertCircle,
} from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'

const FORM_ENDPOINT = `https://formspree.io/f/${import.meta.env.VITE_FORMSPREE_ID}`

export default function Contact() {
  const { t } = useLang()
  const p = t.profile
  const c = t.contact
  const f = c.form
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    const form = e.target
    const data = new FormData(form)

    // Champ piège anti-spam
    if (data.get('website')) return

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sante-500 focus:border-sante-500'
  const labelClass = 'block text-sm font-medium text-marine-900 mb-1'

  const infos = [
    { icon: MapPin, label: p.location },
    { icon: Mail, label: p.email, href: `mailto:${p.email}` },
    { icon: Phone, label: p.phone, href: `tel:${p.phone.replace(/\s/g, '')}` },
    { icon: MessageCircle, label: 'WhatsApp', href: `https://wa.me/${p.whatsapp}` },
    { icon: Globe, label: 'LinkedIn', href: p.linkedin },
  ]

  const cardClass =
    'flex items-center gap-4 p-4 rounded-xl border border-slate-200 bg-white'

  return (
    <>
      <PageHeader title={t.nav.contact} subtitle={c.title} />

      <section className="max-w-6xl mx-auto px-4 py-16 grid lg:grid-cols-3 gap-10">
        {/* Coordonnées */}
        <aside className="space-y-4">
          <p className="leading-relaxed text-slate-600">{c.text}</p>
          <h2 className="pt-2 text-xl font-bold text-marine-900">{c.infoTitle}</h2>

          {infos.map(({ icon: Icon, label, href }) => {
            const inner = (
              <>
                <span className="w-11 h-11 shrink-0 rounded-lg bg-sante-500/10 text-sante-600 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-sm font-medium text-marine-900 break-all">{label}</span>
              </>
            )
            return href ? (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className={`${cardClass} hover:border-sante-500 hover:shadow-md transition`}
              >
                {inner}
              </a>
            ) : (
              <div key={label} className={cardClass}>{inner}</div>
            )
          })}

          <a
            href={p.cv}
            download
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-marine-800 text-marine-800 font-semibold hover:bg-marine-800 hover:text-white transition"
          >
            <Download className="w-4 h-4" /> {t.ctas.cv}
          </a>
        </aside>

        {/* Formulaire */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 p-8 rounded-2xl border border-slate-200 bg-white shadow-sm space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className={labelClass}>{f.name}</label>
              <input id="name" name="name" type="text" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="organisation" className={labelClass}>{f.organisation}</label>
              <input id="organisation" name="organisation" type="text" className={inputClass} />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="email" className={labelClass}>{f.email}</label>
              <input id="email" name="email" type="email" required className={inputClass} />
            </div>
            <div>
              <label htmlFor="subject" className={labelClass}>{f.subject}</label>
              <input id="subject" name="subject" type="text" required className={inputClass} />
            </div>
          </div>

          <div>
            <label htmlFor="message" className={labelClass}>{f.message}</label>
            <textarea id="message" name="message" rows="6" required className={inputClass} />
          </div>

          {/* Champs cachés : anti-spam + objet de l'e-mail reçu */}
          <input type="text" name="website" tabIndex="-1" autoComplete="off" className="hidden" />
          <input type="hidden" name="_subject" value="Nouveau message depuis votre site web" />

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-sante-500 hover:bg-sante-600 disabled:opacity-60 text-white font-semibold transition"
          >
            <Send className="w-4 h-4" />
            {status === 'sending' ? f.sending : f.send}
          </button>

          {status === 'success' && (
            <p className="flex items-start gap-2 p-4 rounded-lg bg-sante-500/10 text-sante-600 text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" /> {f.success}
            </p>
          )}
          {status === 'error' && (
            <p className="flex items-start gap-2 p-4 rounded-lg bg-red-50 text-red-600 text-sm">
              <AlertCircle className="w-5 h-5 shrink-0" /> {f.error}
            </p>
          )}
        </form>
      </section>
    </>
  )
}