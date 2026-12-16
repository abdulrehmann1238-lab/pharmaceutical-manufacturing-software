import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { usePharma } from '../../context/PharmaContext';

export const NotificationsPage: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = usePharma();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold text-[#23473F]">Notification Center</h1>
          <p className="text-xs text-[#718079] mt-0.5">Operational alerts, pending approvals, and calibration reminders.</p>
        </div>
        <button
          onClick={markAllNotificationsRead}
          className="px-3.5 py-2 text-xs font-medium text-[#315F55] bg-[#EDF4EF] hover:bg-[#DDE9E2] rounded-lg inline-flex items-center gap-1.5"
        >
          <CheckCheck className="w-4 h-4" /> Mark All as Read
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#E4EAE5] divide-y divide-[#E4EAE5]">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => {
              markNotificationRead(n.id);
              navigate(n.targetPath);
            }}
            className={`p-4 flex items-start justify-between gap-4 cursor-pointer hover:bg-[#F5F7F5] transition-colors ${
              !n.read ? 'bg-[#EDF4EF]/35' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <Bell className={`w-4 h-4 mt-0.5 shrink-0 ${!n.read ? 'text-[#315F55]' : 'text-[#718079]'}`} />
              <div>
                <p className={`text-xs ${!n.read ? 'font-semibold text-[#26342F]' : 'font-medium text-[#54635D]'}`}>
                  {n.title}
                </p>
                <p className="text-xs text-[#718079] mt-0.5">{n.description}</p>
              </div>
            </div>
            <span className="text-[11px] text-[#718079] shrink-0">{n.timestamp}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
