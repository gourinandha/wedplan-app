import { Navigate, Route, Routes } from "react-router-dom";

import Home from "./Pages/Home";
import Vendors from "./Pages/Vendors";
import VendorDetails from "./Pages/VendorDetails";
import Register from "./Pages/Register";
import Login from "./Pages/Login";

import Dashboard from "./Pages/Dashboard";
import WeddingProfile from "./Pages/WeddingProfile";
import Budget from "./Pages/Budget";
import Checklist from "./Pages/Checklist";
import Guests from "./Pages/Guests";
import Bookings from "./Pages/Bookings";
import Timeline from "./Pages/Timeline";
import VendorDashboard from "./Pages/VendorDashboard";
import AdminDashboard from "./Pages/AdminDashboard";

import ProtectedRoute from "./components/ProtectedRoute";

function NotFound() {
  return (
    <main className="container py-5">
      <h1>Page not found</h1>
      <p>That page does not exist.</p>
      <a className="btn btn-success" href="/">
        Go home
      </a>
    </main>
  );
}

function App() {
  return (
    <Routes>
      {/* Pages anyone can open */}
      <Route path="/" element={<Home />} />
      <Route path="/vendors" element={<Vendors />} />
     <Route path="/vendors/:id" element={
    <ProtectedRoute allowedRoles={["Couple"]}>
      <VendorDetails />
    </ProtectedRoute>
  }
/>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Couple pages */}
      <Route path="/dashboard"element={<ProtectedRoute allowedRoles={["Couple"]}><Dashboard /></ProtectedRoute>}/>
      <Route
        path="/wedding-profile"
        element={
          <ProtectedRoute allowedRoles={["Couple"]}>
            <WeddingProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/budget"
        element={
          <ProtectedRoute allowedRoles={["Couple"]}>
            <Budget />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checklist"
        element={
          <ProtectedRoute allowedRoles={["Couple"]}>
            <Checklist />
          </ProtectedRoute>
        }
      />
      <Route
        path="/guests"
        element={
          <ProtectedRoute allowedRoles={["Couple"]}>
            <Guests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/bookings"
        element={
          <ProtectedRoute allowedRoles={["Couple"]}>
            <Bookings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/timeline"
        element={
          <ProtectedRoute allowedRoles={["Couple"]}>
            <Timeline />
          </ProtectedRoute>
        }
      />

      {/* Vendor page */}
      <Route
        path="/vendor-dashboard"
        element={
          <ProtectedRoute allowedRoles={["Vendor"]}>
            <VendorDashboard />
          </ProtectedRoute>
        }
      />

      {/* Admin page */}
      <Route
        path="/admin-dashboard"
        element={
          <ProtectedRoute allowedRoles={["Admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
  path="/dashboard/profile"
  element={
    <ProtectedRoute allowedRoles={["Couple"]}>
      <WeddingProfile />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/tasks"
  element={
    <ProtectedRoute allowedRoles={["Couple"]}>
      <Checklist />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/guests"
  element={
    <ProtectedRoute allowedRoles={["Couple"]}>
      <Guests />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/budget"
  element={
    <ProtectedRoute allowedRoles={["Couple"]}>
      <Budget />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/bookings"
  element={
    <ProtectedRoute allowedRoles={["Couple"]}>
      <Bookings />
    </ProtectedRoute>
  }
/>
<Route
  path="/dashboard/timeline"
  element={
    <ProtectedRoute allowedRoles={["Couple"]}>
      <Timeline />
    </ProtectedRoute>
  }
/>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;