import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import VideoCall from './pages/VideoCall';
import api from './api/axios';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.get('/me');
          setUser(res.data);
        } catch (err) {
          localStorage.removeItem('token');
          setUser(null);
        }
      }
      setLoading(false);
    };
    fetchUser();
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to={user.role === 'patient' ? '/patient' : '/doctor'} />} />
        <Route path="/register" element={!user ? <Register /> : <Navigate to={user.role === 'patient' ? '/patient' : '/doctor'} />} />
        
        <Route path="/patient/*" element={user?.role === 'patient' ? <PatientDashboard user={user} /> : <Navigate to="/login" />} />
        <Route path="/doctor/*" element={user?.role === 'doctor' ? <DoctorDashboard user={user} /> : <Navigate to="/login" />} />
        <Route path="/video/:roomID" element={<VideoCall user={user} />} />
        
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
