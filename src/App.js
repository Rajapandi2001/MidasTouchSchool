import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { AuthProvider } from "./components/contexts/AuthContext";
import Layout from "./components/Layout/Layout";
import Login from "./components/Auth/Login";
import Dashboard from "./components/Dashboard/Dashboard";
import EventList from "./components/Events/EventList";
import VideoList from "./components/Videos/VideoList";
import GalleryGrid from "./components/Gallery/GalleryGrid";
import InquiryList from "./components/Inquiries/InquiryList";

function App() {
  return (
    <AnimatePresence mode="wait">
      <AuthProvider>
        <Router>
          <div className="App">
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route
                path="/admin/*"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <Routes>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="events" element={<EventList />} />
                        <Route path="videos" element={<VideoList />} />
                        <Route path="gallery" element={<GalleryGrid />} />
                        <Route path="inquiries" element={<InquiryList />} />
                        <Route
                          path=""
                          element={<Navigate to="dashboard" replace />}
                        />
                      </Routes>
                    </Layout>
                  </ProtectedRoute>
                }
              />
              <Route
                path="/"
                element={<Navigate to="/admin/dashboard" replace />}
              />
            </Routes>
          </div>
        </Router>
      </AuthProvider>
    </AnimatePresence>
  );
}

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

export default App;
