import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import React from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Topic from './pages/Topic';
import Innovations from './pages/Innovations';
import CaseStudies from './pages/CaseStudies';
import Future from './pages/Future';
import Tracking from './pages/Tracking';
import References from './pages/References';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/topic" element={<RouteWrapper><Topic /></RouteWrapper>} />
          <Route path="/innovations" element={<RouteWrapper><Innovations /></RouteWrapper>} />
          <Route path="/tracking" element={<RouteWrapper><Tracking /></RouteWrapper>} />
          <Route path="/case-studies" element={<RouteWrapper><CaseStudies /></RouteWrapper>} />
          <Route path="/future" element={<RouteWrapper><Future /></RouteWrapper>} />
          <Route path="/references" element={<RouteWrapper><References /></RouteWrapper>} />
        </Routes>
      </Layout>
    </Router>
  );
}

function RouteWrapper({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
