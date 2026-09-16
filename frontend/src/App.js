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
import AdminCenterReport from './pages/AdminCenterReport';
import AdminCenterBookingReport from './pages/AdminCenterBookingReport';
import AdminCustomerReport from './pages/AdminCustomerReport';
import AdminCustomerBookingReport from './pages/AdminCustomerBookingReport';
import AdminAllBookingReport from './pages/AdminAllBookingReport';
import CustViewServiceType from './Cust_View_Service_Type';
import CustBookService from './Cust_Book_Service';
import CustViewBooking from './Cust_View_Booking';
import CenterViewNewBooking from './Center_View_New_Booking';
import CenterViewAllBookingReport from './Center_View_all_Booking_Report';
import CenterViewConfirmBookingReport from './Center_View_Confirm_Booking_Report';
import CenterViewNotconfirmBookingReport from './Center_View_Notconfirm_Booking_Report';
import CenterViewTodaysBookingReport from './Center_View_todays_Booking_Report';
import './styles/tokens.css';
import './styles/base.css';
import './styles/effects.css';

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
      <div className="tf-gradient-waves" aria-hidden="true" />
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
        <Route path="/admin_view_center_detail_report" element={<AdminCenterReport />} />
        <Route path="/admin_view_centerwise_booking_report/:cid" element={<AdminCenterBookingReport />} />
        <Route path="/admin_view_customer_detail_report" element={<AdminCustomerReport />} />
        <Route path="/admin_view_customerwise_booking_report/:cid" element={<AdminCustomerBookingReport />} />
        <Route path="/admin_view_all_booking_report" element={<AdminAllBookingReport />} />
        <Route path="/cust_view_service_type" element={<CustViewServiceType />} />
        <Route path="/cust_book_service/:tid" element={<CustBookService />} />
        <Route path="/cust_view_booking" element={<CustViewBooking />} />
        <Route path="/center_view_new_booking" element={<CenterViewNewBooking />} />
        <Route path="/center_view_all_booking_report" element={<CenterViewAllBookingReport />} />
        <Route path="/center_view_confirm_booking_report" element={<CenterViewConfirmBookingReport />} />
        <Route path="/center_view_notconfirm_booking_report" element={<CenterViewNotconfirmBookingReport />} />
        <Route path="/Center_View_todays_Booking_Report" element={<CenterViewTodaysBookingReport />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Routes>
      <Footer />
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
