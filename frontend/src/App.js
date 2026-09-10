import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { ToastProvider } from './components/Toast';
import Landing from './pages/Landing';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminViewType from './pages/AdminViewType';
import AdminAddType from './pages/AdminAddType';
import AdminEditType from './pages/AdminEditType';
import AdminViewCenter from './pages/AdminViewCenter';
import AdminAddCenter from './pages/AdminAddCenter';
import AdminEditCenter from './pages/AdminEditCenter';
import AdminViewBooking from './pages/AdminViewBooking';
import './styles/tokens.css';
import './styles/base.css';

function Placeholder({ title }) {
  return (
    <main className="tf-placeholder">
      <h1>{title}</h1>
      <p>Coming in the rebuild.</p>
      <Link to="/">Back home</Link>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
      <a className="tf-skip-link" href="#root">Skip to content</a>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registration" element={<Register />} />
        <Route path="/admin_view_type" element={<AdminViewType />} />
        <Route path="/admin_add_type" element={<AdminAddType />} />
        <Route path="/admin_edit_type/:tid" element={<AdminEditType />} />
        <Route path="/admin_view_center" element={<AdminViewCenter />} />
        <Route path="/admin_manage_service_center" element={<AdminAddCenter />} />
        <Route path="/admin_edit_center/:cid" element={<AdminEditCenter />} />
        <Route path="/admin_view_booking" element={<AdminViewBooking />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Routes>
      <Footer />
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
