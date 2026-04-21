import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { localAuth } from './lib/localStorage';
import { useAppStore } from './store';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Meetings from './pages/Meetings';
import NewMeeting from './pages/NewMeeting';
import MeetingDetail from './pages/MeetingDetail';
import LiveMeeting from './pages/LiveMeeting';
import AppLayout from './components/AppLayout';

const queryClient = new QueryClient();

function App() {
  const { setUser } = useAppStore();

  useEffect(() => {
    const user = localAuth.getUser();
    setUser(user);
  }, [setUser]);

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="meetings" element={<Meetings />} />
            <Route path="meetings/new" element={<NewMeeting />} />
            <Route path="meetings/:id" element={<MeetingDetail />} />
            <Route path="live" element={<LiveMeeting />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" />
    </QueryClientProvider>
  );
}

export default App;
