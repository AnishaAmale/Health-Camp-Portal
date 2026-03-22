import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Camps from './pages/Camps';
import CampDetails from './pages/CampDetails';
import Registration from './pages/Registration';
import Login from './pages/Login';
import Register from './pages/Register';
import Contact from './pages/Contact';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
        <Router>
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow pt-16">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/camps" element={<Camps />} />
                        <Route path="/camps/:id" element={<CampDetails />} />
                        <Route path="/camp-registration" element={
                            <ProtectedRoute>
                                <Registration />
                            </ProtectedRoute>
                        } />
                        <Route path="/register" element={<Register />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
