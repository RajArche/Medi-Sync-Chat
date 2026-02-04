import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';
import ChatPage from './pages/ChatPage';

const Placeholder = ({ title }) => <h2>{title} Page (Coming Soon)</h2>;

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="polls" element={<Placeholder title="Polls" />} />
        <Route path="feed" element={<Placeholder title="Feed" />} />
        <Route path="consultation" element={<Placeholder title="Consultation" />} />
      </Route>
    </Routes>
  );
}

export default App;
