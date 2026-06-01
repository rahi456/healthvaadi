import React, { useEffect, useState } from 'react';
// import { Users, Mail, Activity, TrendingUp } from 'lucide-react';

const WELCOME_TEXT = 'Welcome to our Healthvadi';

// const stats = [
//   { label: 'Total Users', value: '1,284', icon: Users, color: 'bg-blue-500' },
//   { label: 'Emails Received', value: '342', icon: Mail, color: 'bg-amber-500' },
//   { label: 'Active Sessions', value: '57', icon: Activity, color: 'bg-green-500' },
//   { label: 'Growth This Month', value: '+18%', icon: TrendingUp, color: 'bg-purple-500' },
// ];

export const AdminDashboard: React.FC = () => {
  const [displayedText, setDisplayedText] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  // const [statsVisible, setStatsVisible] = useState(false);

  // Typewriter effect
  useEffect(() => {
    if (charIndex < WELCOME_TEXT.length) {
      const timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + WELCOME_TEXT[charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    }
    // else {
    //   // After typing done, show stats with delay
    //   const timer = setTimeout(() => setStatsVisible(true), 300);
    //   return () => clearTimeout(timer);
    // }
  }, [charIndex]);

  // Blinking cursor
  useEffect(() => {
    const interval = setInterval(() => setShowCursor((v) => !v), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Hero */}
      <div className="relative bg-hv-forest rounded-2xl p-10 overflow-hidden shadow-lg">
        {/* Background decoration */}
        <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-green-700 opacity-30" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-amber-400 opacity-20" />

        <div className="relative z-10">
          <p className="text-amber-400 text-sm uppercase tracking-widest font-semibold mb-3">
            Admin Panel
          </p>
          <h1 className="text-white font-serif text-4xl md:text-5xl font-bold leading-tight min-h-[3.5rem]">
            {displayedText}
            <span
              className={`inline-block w-0.5 h-10 bg-amber-400 ml-1 align-middle transition-opacity duration-100 ${
                showCursor ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </h1>
          <p className="text-green-200 mt-4 text-base max-w-lg">
            Manage your users, monitor activity, and stay on top of your wellness community — all in one place.
          </p>
        </div>
      </div>

      {/* Stats Cards — commented out for now */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color }, i) => (
          <div
            key={label}
            className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-500 text-sm">{label}</p>
                <p className="text-2xl font-bold text-hv-forest mt-1">{value}</p>
              </div>
              <div className={`${color} p-2 rounded-lg`}>
                <Icon size={20} className="text-white" />
              </div>
            </div>
          </div>
        ))}
      </div> */}

      {/* Recent Activity — commented out for now */}
      {/* <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-hv-forest font-semibold text-lg mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            { text: 'New user registered: Priya Sharma', time: '2 min ago', color: 'bg-green-400' },
            { text: 'Email received from: ananya@example.com', time: '15 min ago', color: 'bg-amber-400' },
            { text: 'New user registered: Rahul Mehta', time: '1 hr ago', color: 'bg-blue-400' },
            { text: 'Email received from: suresh@example.com', time: '3 hr ago', color: 'bg-amber-400' },
            { text: 'New user registered: Kavita Patel', time: 'Yesterday', color: 'bg-green-400' },
          ].map(({ text, time, color }, i) => (
            <div key={i} className="flex items-center gap-3 py-2 border-b border-gray-50 last:border-0">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${color}`} />
              <span className="text-sm text-gray-700 flex-1">{text}</span>
              <span className="text-xs text-gray-400">{time}</span>
            </div>
          ))}
        </div>
      </div> */}
    </div>
  );
};
