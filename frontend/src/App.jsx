import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Home from './Pages/Home';
import NotFound from './Pages/NotFound';
import Success from './Pages/Success';
import Payment from "./Pages/Payment";
import AdminRoutes from "./admin/AdminRoutes";

import './App.css'

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          {/* User routes */}
          <Route path='/' element={<Home />} />
          <Route path='/success' element={<Success />} />
          <Route path='/payment' element={<Payment />} />

          {/* Admin routes */}
          <Route path="/admin/*" element={<AdminRoutes />} />

          {/* Catch-all */}
          <Route path='*' element={<NotFound />} />
        </Routes>
        <Toaster />
      </Router>
    </>
  )
}

export default App;
