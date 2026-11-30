import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import EventsPage from './pages/EventsPage'
import Gallery from './pages/Gallery'
import { GalleryCategoriesProvider } from './context/GalleryCategoriesContext'
import GetInvolved from './pages/GetInvolved'
import Home from './pages/Home'
import Liturgy from './pages/Liturgy'
import MemberLoginPage from './pages/MemberLoginPage'
import MassSacraments from './pages/MassSacraments'
import NotFound from './pages/NotFound'
import ParishNews from './pages/ParishNews'
import OurHistory from './pages/OurHistory'
import Payment from './pages/Payment'
import Sacraments from './pages/Sacraments'
import Societies from './pages/Societies'

// Defines the website routes inside the shared layout.
function App() {
  return (
    <BrowserRouter>
      <GalleryCategoriesProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="liturgy" element={<Liturgy />} />
            <Route path="sacraments" element={<Sacraments />} />
            <Route path="get-involved" element={<GetInvolved />} />
            <Route path="payment" element={<Payment />} />
            <Route path="about/history" element={<OurHistory />} />
            <Route path="mass-sacraments" element={<MassSacraments />} />
            <Route path="parish-news" element={<ParishNews />} />
            <Route path="societies" element={<Societies />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="contact" element={<Contact />} />
            <Route path="member-login" element={<MemberLoginPage />} />
            <Route path="home" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </GalleryCategoriesProvider>
    </BrowserRouter>
  )
}

export default App

