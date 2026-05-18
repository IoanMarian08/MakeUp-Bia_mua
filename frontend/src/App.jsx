import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import Booking from './pages/Booking';
import Contact from './pages/Contact';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

function PageTitle() {
  const location = useLocation();

  useEffect(() => {
    const meta = {
      '/': ['Bia MUA | Luxury Make-up Artist', 'Premium make-up artistry, portfolio looks, beauty services, and elegant online booking.'],
      '/about': ['About | Bia MUA', 'Meet the make-up artist behind a refined, personal luxury beauty experience.'],
      '/portfolio': ['Portfolio | Bia MUA', 'Explore bridal, evening, glam, natural, and editorial make-up looks.'],
      '/services': ['Services | Bia MUA', 'Premium bridal, evening, glam, natural, trial, and full beauty make-up services.'],
      '/booking': ['Book an Appointment | Bia MUA', 'Request a make-up appointment with available time slots and confirmation flow.'],
      '/contact': ['Contact | Bia MUA', 'Contact Bia MUA for weddings, events, editorials, and private beauty appointments.'],
      '/login': ['Admin Login | Bia MUA', 'Secure studio login for managing appointments, services, and portfolio.'],
      '/admin': ['Admin Dashboard | Bia MUA', 'Manage make-up appointments, services, and portfolio content.'],
    };
    const [title, description] = meta[location.pathname] || meta['/'];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <PageTitle />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
