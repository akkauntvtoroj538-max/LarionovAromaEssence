import { createContext, useContext, useState } from 'react';

const NotificationContext = createContext();

export const useNotification = () => useContext(NotificationContext);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = (message, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const getBgColor = (type) => {
    switch (type) {
      case 'success': return 'bg-mint';
      case 'error': return 'bg-red-500';
      case 'warning': return 'bg-gold';
      default: return 'bg-mint';
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'success': return '✅';
      case 'error': return '❌';
      case 'warning': return '⚠️';
      default: return '🌿';
    }
  };

  return (
    <NotificationContext.Provider value={{ addNotification }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[200] space-y-2">
        {notifications.map(notif => (
          <div 
            key={notif.id} 
            className={`${getBgColor(notif.type)} text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slide-in-right border border-white/10`}
          >
            <span className="text-lg">{getIcon(notif.type)}</span>
            <span className="text-sm font-medium">{notif.message}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slide-in-right {
          animation: slideInRight 0.4s ease-out forwards;
        }
      `}</style>
    </NotificationContext.Provider>
  );
};