import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RequireAuth from "./components/RequireAuth";

// Home is the landing page, so it ships in the main bundle. Every other page is
// split into its own chunk and downloaded only when visited.
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Profile = lazy(() => import("./pages/Profile"));
const PublicProfile = lazy(() => import("./pages/PublicProfile"));
const AddListing = lazy(() => import("./pages/AddListing"));
const Browse = lazy(() => import("./pages/Browse"));
const ListingDetail = lazy(() => import("./pages/ListingDetail"));
const Exchanges = lazy(() => import("./pages/Exchanges"));
const Messages = lazy(() => import("./pages/Messages"));
const Faq = lazy(() => import("./pages/Faq"));
const Terms = lazy(() => import("./pages/Terms"));
const Privacy = lazy(() => import("./pages/Privacy"));
const ForgotPassword = lazy(() => import("./pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AdminUsers = lazy(() => import("./pages/AdminUsers"));
const AdminListings = lazy(() => import("./pages/AdminListings"));
const AdminTransactions = lazy(() => import("./pages/AdminTransactions"));
const AdminReports = lazy(() => import("./pages/AdminReports"));
const AdminMessages = lazy(() => import("./pages/AdminMessages"));

function App() {
  return (
    <BrowserRouter>
      {/* ponytail: blank fallback while a page chunk loads (usually <200 ms); add a spinner if it ever feels slow */}
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/:id" element={<PublicProfile />} />
          <Route path="/add-listing" element={<AddListing />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/listing/:id" element={<ListingDetail />} />
          <Route path="/my-exchanges" element={<Exchanges />} />
          <Route path="/modifier-annonce/:id" element={<AddListing />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route element={<RequireAuth />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<AdminUsers />} />
            <Route path="/admin/listings" element={<AdminListings />} />
            <Route path="/admin/transactions" element={<AdminTransactions />} />
            <Route path="/admin/messages" element={<AdminMessages />} />
            <Route path="/admin/reports" element={<AdminReports />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
export default App;
