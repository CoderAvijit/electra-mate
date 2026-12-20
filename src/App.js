import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { SpeedInsights } from '@vercel/speed-insights/react';
import './App.css';
import services from './services';
import Admin from './component/Admin';
import Home from './component/Home';
import Layout from './component/Layout';
import NotFound from './component/NotFound';
import RequestForm from './component/RequestForm';
import ServicePage from './component/ServicePage';
import Track from './component/Track';

function App() {
  return (
    <Router>
      <SpeedInsights />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          {services.map((service) => (
            <Route key={service.slug} path={`/${service.slug}`} element={<ServicePage service={service} />} />
          ))}
          <Route path="/request-form" element={<RequestForm />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/track" element={<Track />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
