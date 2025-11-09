import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Banner from "./components/banner";
import { Navbar } from "./components/navbar";
import HeroSection from "./components/herosection";
import Login from "./components/login";
import Signup from "./components/signup";
import Dashboard from "./components/dashboard";
import { AuthProvider } from "./context/AuthContext";
import VendorMarketplace from "./components/vendorMarketplace";
import P2PMarketplace from "./components/p2pMarketplace";
import VendorDetail from "./components/vendorDetail";
import P2PDetail from "./components/p2pDetail";
import ParticlesComponent from "./components/particleBackground"; // <-- import background
import "./App.css";


function App() {
  return (
      <AuthProvider>
        <Router>
          {/* Wrap everything in a relative container */}
          <div className="relative min-h-screen w-full">
            {/* Particle Background */}
            <div className="absolute top-0 left-0 w-full h-full z-0">
              <ParticlesComponent id="tsparticles" />
            </div>

            {/* Foreground content */}
            <div className="relative z-10">
              <Banner />
              <Navbar />

              <Routes>
                <Route path="/" element={<HeroSection />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/p2p-marketplace" element={<P2PMarketplace />} />
                <Route path="/p2p-details/:idx" element={<P2PDetail />} />
                <Route path="/vendor-marketplace" element={<VendorMarketplace />} />
                <Route path="/vendor/:idx" element={<VendorDetail />} />
              </Routes>
            </div>
          </div>
        </Router>
      </AuthProvider>
  );
}

export default App;
