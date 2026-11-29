import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Expertise from './pages/Expertise'
import Services from './pages/Services'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Publications from './pages/Publications'
import Education from './pages/Education'
import Collaborations from './pages/Collaborations'
import Contact from './pages/Contact'
import Gallery from './pages/Gallery'
import GalleryCategory from './pages/GalleryCategory'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/a-propos" element={<About />} />
        <Route path="/expertises" element={<Expertise />} />
        <Route path="/services" element={<Services />} />
        <Route path="/experiences" element={<Experience />} />
        <Route path="/projets" element={<Projects />} />
        <Route path="/publications" element={<Publications />} />
        <Route path="/formation" element={<Education />} />
        <Route path="/collaborations" element={<Collaborations />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/galerie" element={<Gallery />} />
        <Route path="/galerie/:slug" element={<GalleryCategory />} />
      </Route>
    </Routes>
  )
}