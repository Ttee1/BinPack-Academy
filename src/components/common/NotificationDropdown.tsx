import React from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext';
import { Bell, Flame, Award, Ticket, BookOpen, Check } from 'lucide-react';

interface NotificationDropdownProps {
  onClose: () => void;
}

export const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ onClose }) => {
  const { notifications, markNotificationAsRead, setActiveView, setSelectedCourseId } = useApp();

  const getIcon = (type: string) => {
    switch (type) {
      case 'streak':
        return <Flame className="h-4 w-4 text-amber-400" />;
      case 'badge':
        return <Award className="h-4 w-4 text-purple-400" />;
      case 'event':
        return <Ticket className="h-4 w-4 text-sky-400" />;
      case 'certificate':
      case 'course':
      default:
        return <BookOpen className="h-4 w-4 text-emerald-400" />;
    }
  };

  const handleItemClick = (notifId: string, type: string) => {
    markNotificationAsRead(notifId);
    onClose();
    if (type === 'event') {
      setActiveView('my-events');
    } else if (type === 'badge' || type === 'streak') {
      setActiveView('dashboard');
    } else if (type === 'certificate' || type === 'course') {
      setActiveView('my-courses');
    }
  };

  return (
    <motion.div
      id="notification-dropdown-panel"
      initial={{ opacity: 0, scale: 0.9, y: -8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: -6 }}
      transition={{ type: 'spring', damping: 22, stiffness: 350 }}
      className="absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl border border-slate-800 bg-slate-900/95 p-4 shadow-2xl backdrop-blur-xl z-50 origin-top-right"
    >
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Bell className="h-4 w-4 text-emerald-400" />
          <h3 className="font-semibold text-sm text-slate-100">Notifications</h3>
        </div>
        <span className="text-[11px] font-medium text-slate-400">
          {(notifications || []).filter((n) => !n?.isRead).length} unread
        </span>
      </div>

      <div className="mt-2 divide-y divide-slate-800/50 max-h-80 overflow-y-auto pr-1">
        {(notifications || []).length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">No notifications yet.</div>
        ) : (
          (notifications || []).map((n) => (
            <div
              key={n.id}
              onClick={() => handleItemClick(n.id, n.type)}
              className={`flex items-start gap-3 py-3 px-2 rounded-xl transition cursor-pointer hover:bg-slate-800/60 ${
                !n.isRead ? 'bg-slate-800/30' : ''
              }`}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/50 bg-slate-800">
                {getIcon(n.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-slate-200">{n.title}</p>
                  {!n.isRead && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                </div>
                <p className="text-[11px] text-slate-400 mt-1 leading-snug">{n.message}</p>
                <span className="text-[10px] text-slate-500 mt-1.5 inline-block">{n.date}</span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="border-t border-slate-800/80 pt-2.5 mt-2 flex justify-between items-center text-[11px]">
        <button
          onClick={() => {
            notifications.forEach((n) => markNotificationAsRead(n.id));
          }}
          className="text-slate-400 hover:text-slate-200 transition"
        >
          Mark all as read
        </button>
        <button
          onClick={() => {
            onClose();
            setActiveView('dashboard');
          }}
          className="text-emerald-400 hover:text-emerald-300 font-medium transition"
        >
          View activity
        </button>
      </div>
    </motion.div>
  );
};
