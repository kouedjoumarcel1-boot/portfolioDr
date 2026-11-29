import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { X, ChevronLeft, ChevronRight, ArrowLeft } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import PageHeader from '../components/PageHeader'
import Reveal from '../components/Reveal'
import CtaBanner from '../components/CtaBanner'

export default function GalleryCategory() {
  const { slug } = useParams()
  const { t } = useLang()
  const g = t.gallery
  const category = g.categories.find((c) => c.slug === slug)
  const photos = category ? category.items : []
  const [current, setCurrent] = useState(null) // index de la photo ouverte, ou null

  const close = () => setCurrent(null)
  const prev = () => setCurrent((i) => (i - 1 + photos.length) % photos.length)
  const next = () => setCurrent((i) => (i + 1) % photos.length)

  // Quand on change de rubrique, on ferme la visionneuse
  useEffect(() => {
    setCurrent(null)
  }, [slug])

  // Clavier : Échap pour fermer, flèches pour naviguer
  useEffect(() => {
    if (current === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [current, photos.length])

  const backLink = (
    <Link
      to="/galerie"
      className="inline-flex items-center gap-2 text-sm font-semibold text-sante-600 hover:underline"
    >
      <ArrowLeft className="w-4 h-4" /> {g.back}
    </Link>
  )

  // Rubrique inconnue
  if (!category) {
    return (
      <>
        <PageHeader title={t.nav.gallery} />
        <section className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
          <p className="text-slate-600">{g.notFound}</p>
          {backLink}
        </section>
      </>
    )
  }

  return (
    <>
      <PageHeader title={category.title} subtitle={category.description} />

      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="mb-8">{backLink}</div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, i) => (
            <Reveal key={photo.src + i} delay={(i % 3) * 100}>
              <button
                onClick={() => setCurrent(i)}
                className="group block w-full h-full overflow-hidden rounded-xl border border-slate-200 bg-white text-left hover:shadow-lg transition"
              >
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h2 className="font-semibold text-marine-900 leading-snug">{photo.title}</h2>
                  {photo.meta && <p className="mt-1 text-sm text-slate-500">{photo.meta}</p>}
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Visionneuse plein écran */}
      {current !== null && photos[current] && (
        <div
          className="fixed inset-0 z-[100] bg-marine-900/95 flex items-center justify-center p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 p-2 text-white hover:text-sante-500"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous"
            className="absolute left-2 md:left-6 p-2 text-white hover:text-sante-500"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <figure className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[current].src}
              alt={photos[current].title}
              className="max-h-[75vh] w-full object-contain rounded-lg"
            />
            <figcaption className="mt-4 text-center text-slate-200">
              <span className="block font-semibold">{photos[current].title}</span>
              {photos[current].meta && (
                <span className="block text-sm text-slate-400">{photos[current].meta}</span>
              )}
              <span className="block mt-1 text-xs text-slate-400">
                {current + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>

          <button
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next"
            className="absolute right-2 md:right-6 p-2 text-white hover:text-sante-500"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}

      <CtaBanner />
    </>
  )
}