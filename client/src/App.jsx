
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { SettingsProvider } from "./context/SettingsContext";
// Public Pages
import Home from "./pages/Home";
import Packages from "./pages/Packages";
import Destinations from "./pages/Destinations";
import Contact from "./pages/Contact";
import PackageDetails from "./pages/PackageDetails";
import DestinationDetails from "./pages/DestinationDetails";
import WhatsAppButton from "./components/WhatsAppButton";
import Services from "./pages/Services";
import TrackBooking from "./pages/TrackBooking";
// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminPackages from "./pages/admin/AdminPackages";
import AdminDestinations from "./pages/admin/AdminDestinations";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminInquiries from "./pages/admin/AdminInquiries";
import AdminReviews from "./pages/admin/AdminReviews";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminServices from "./pages/admin/AdminServices";
// Admin Components
import AdminLayout from "./components/admin/AdminLayout";
import ProtectedRoute from "./components/admin/ProtectedRoute";

// Public Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Layout
const PublicLayout = () => (
  <>
    <Navbar />
    <Outlet />
    <Footer />
  </>
);

// Coming Soon Component
const ComingSoon = ({ title }) => (
  <div className="min-h-screen bg-slate-50 p-10">
    <div className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-10 text-center">
      <h2 className="text-2xl font-bold text-slate-900">
        {title}
      </h2>

      <p className="mt-2 text-slate-500">
        This section will be available in the next development steps.
      </p>
    </div>
  </div>
);

function App() {
  return (
    <BrowserRouter>
     <SettingsProvider>
      <AuthProvider>
        <Routes>

          {/* Public Website */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/packages/:id" element={<PackageDetails />} />
            <Route path="/destinations/:id" element={<DestinationDetails />} />
            <Route path="/services" element={<Services />} />
            <Route path="/track-booking" element={<TrackBooking />} />
          </Route>

          {/* Admin Login */}
          <Route
            path="/admin/login"
            element={<AdminLogin />}
          />

          {/* Protected Admin Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/admin" element={<AdminLayout />}>

              <Route
                index
                element={<Navigate to="dashboard" replace />}
              />

              <Route
                path="dashboard"
                element={<AdminDashboard />}
              />

              <Route
                path="packages"
                element={<AdminPackages />}
              />

              <Route
                path="destinations"
                element={<AdminDestinations />}
              />

              <Route
                path="bookings"
                element={<AdminBookings />}
              />

            <Route
  path="inquiries"
  element={<AdminInquiries />}
/>

             <Route
  path="customers"
  element={<AdminCustomers />}
/>

            <Route
  path="reviews"
  element={<AdminReviews />}
/>

             <Route path="settings" element={<AdminSettings />} />
               <Route path="services" element={<AdminServices />} />


            </Route>
          </Route>

          {/* 404 */}
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>
          <WhatsAppButton />
      </AuthProvider>
      </SettingsProvider>
    </BrowserRouter>
  );
}

export default App;
