import { useState, useEffect, useRef, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import {
  FaBars,
  FaCalendarAlt,
  FaUserCircle,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa';

const getGreeting = () => {
  const hour = new Date().getHours();
  const day = new Date().toLocaleString('en-us', { weekday: 'long' });
  let timeOfDay, icon;

  if (hour < 12) {
    timeOfDay = 'Good Morning';
    icon = '🌅';
  } else if (hour < 18) {
    timeOfDay = 'Good Afternoon';
    icon = '☀️';
  } else {
    timeOfDay = 'Good Evening';
    icon = '🌙';
  }
  return `${timeOfDay} ${icon} – Happy ${day}!`;
};

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const CalendarPopup = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('monthly');
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const monthGrid = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const grid = [];
    for (let i = 0; i < firstDay; i++) grid.push(null);
    for (let i = 1; i <= daysInMonth; i++) grid.push(i);
    return grid;
  }, [currentDate]);
  
  const weekGrid = useMemo(() => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay());
    const week = [];
    for(let i=0; i<7; i++){
        const day = new Date(startOfWeek);
        day.setDate(day.getDate() + i);
        week.push(day);
    }
    return week;
  },[currentDate])

  const navigateDate = (amount) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (view === 'monthly') newDate.setMonth(prev.getMonth() + amount);
      else newDate.setDate(prev.getDate() + (amount * 7));
      return newDate;
    });
  };

  return (
    <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg p-4 w-72 z-50 border animate-fade-in-fast">
      <div className="flex justify-between items-center mb-3">
        <button onClick={() => navigateDate(-1)} className="p-2 rounded-full hover:bg-gray-100" aria-label="Previous"><FaChevronLeft size={12} /></button>
        <div className="font-semibold text-gray-800 text-center">
            {view === 'monthly' 
                ? currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })
                : `Week of ${weekGrid[0].getDate()} ${weekGrid[0].toLocaleString('default', { month: 'short' })}`}
        </div>
        <button onClick={() => navigateDate(1)} className="p-2 rounded-full hover:bg-gray-100" aria-label="Next"><FaChevronRight size={12} /></button>
      </div>

      <div className="flex justify-center bg-gray-100 rounded-full p-1 mb-3">
          <button onClick={() => setView('monthly')} className={`px-4 py-1 text-xs rounded-full ${view==='monthly' ? 'bg-white shadow' : ''}`}>Monthly</button>
          <button onClick={() => setView('weekly')} className={`px-4 py-1 text-xs rounded-full ${view==='weekly' ? 'bg-white shadow' : ''}`}>Weekly</button>
      </div>

      <div className="grid grid-cols-7 gap-y-2 text-center text-sm">
        {daysOfWeek.map(day => <div key={day} className="font-medium text-gray-400 text-xs">{day[0]}</div>)}
        {view === 'monthly' && monthGrid.map((day, i) => (
          <div key={i} className={`p-1 ${day && new Date().getDate() === day && new Date().getMonth() === currentDate.getMonth() ? 'bg-blue-500 text-white rounded-full' : ''}`}>
            {day}
          </div>
        ))}
        {view === 'weekly' && weekGrid.map((day, i) => (
            <div key={i} className={`p-1 ${new Date().getDate() === day.getDate() && new Date().getMonth() === day.getMonth() ? 'bg-blue-500 text-white rounded-full' : ''}`}>
                {day.getDate()}
            </div>
        ))}
      </div>
      
      <div className="mt-3 pt-3 border-t text-center text-lg font-mono text-gray-700">
        {time.toLocaleTimeString()}
      </div>
    </div>
  );
};


export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const navbarRef = useRef(null);

  const [activePopup, setActivePopup] = useState(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setActivePopup(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePopupToggle = (popupName) => {
    setActivePopup(prev => (prev === popupName ? null : popupName));
  };
  
  if (['/login', '/register', '/'].includes(location.pathname)) {
    return null;
  }

  const iconClass = 'text-gray-700 hover:text-gray-900 transition-transform transform hover:scale-110 cursor-pointer';

  return (
    <nav ref={navbarRef} className="sticky top-0 z-50 bg-white/70 backdrop-blur border-b border-gray-200 px-5 h-20 flex items-center justify-between">
      
      <div className="relative">
        <button onClick={() => handlePopupToggle('menu')} className={iconClass} title="Menu" aria-label="Toggle Menu"><FaBars size={18} /></button>
        {activePopup === 'menu' && (
          <div className="absolute top-full mt-2 bg-white rounded-xl shadow-lg w-40 py-2 z-50 border animate-fade-in-fast">
            {['dashboard', 'tasks', 'profile'].map(page => (
              <Link key={page} to={`/${page}`} onClick={() => setActivePopup(null)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                {page.charAt(0).toUpperCase() + page.slice(1)}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center gap-2 select-none">
        <div className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center"><span className="text-white font-bold text-sm">✓</span></div>
        <span className="font-semibold tracking-widest text-gray-800">SMART TASK</span>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
            <button onClick={() => handlePopupToggle('calendar')} className={iconClass} title="Calendar" aria-label="Toggle Calendar"><FaCalendarAlt size={18} /></button>
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-max bg-gray-200 text-black text-xs rounded-md px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap animate-fade-in-fast">
                {getGreeting()}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-b-4 border-b-gray-800"></div>
            </div>
            {activePopup === 'calendar' && <CalendarPopup />}
        </div>
        
        <div className="relative">
          <button onClick={() => handlePopupToggle('profile')} className={iconClass} title="Profile" aria-label="User Profile"><FaUserCircle size={22} /></button>
          {activePopup === 'profile' && (
            <div className="absolute right-0 top-full mt-2 bg-white rounded-xl shadow-lg w-48 py-2 z-50 border animate-fade-in-fast">
              <div className="px-4 py-2 border-b">
                <p className="text-xs text-gray-500">Signed in as</p>
                <p className="font-medium text-gray-800 truncate">{user?.name || 'User'}</p>
              </div>
              <Link to="/profile" onClick={() => setActivePopup(null)} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">My Profile</Link>
              <button onClick={logout} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50">
                <FaSignOutAlt /> Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}