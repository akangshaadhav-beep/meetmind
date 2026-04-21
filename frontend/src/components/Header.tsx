import { User, LogOut, Bell } from 'lucide-react';
import { useAppStore } from '../store';
import { localAuth } from '../lib/localStorage';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

export default function Header() {
  const { user } = useAppStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await localAuth.logout();
    navigate('/login');
  };

  return (
    <header className="h-16 bg-slate-900/50 backdrop-blur-xl border-b border-slate-800/50 flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <span className="text-slate-600">/</span>
          <span className="text-slate-200 font-medium">Dashboard</span>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
        </Button>
        
        <div className="flex items-center gap-3 pl-3 border-l border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-slate-200">{user?.name}</p>
              <p className="text-xs text-slate-500">Admin</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="ghost"
            size="icon"
            className="text-slate-400 hover:text-red-400"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
