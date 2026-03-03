export default function NotificationsPanel({ open, onClose, count = 0 }) {
  if (!open) return null;
  return (
    <>
      <div className="tb-overlay" onClick={onClose} aria-hidden="true" />
      <div className="tb-notifications-panel">
        <div className="tb-panel-title">Notifications</div>
        <div className="tb-notifications-empty">
          <div className="tb-notif-illus">
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <circle cx="60" cy="60" r="50" fill="#f3f4f6" />
              <path d="M60 28c-6 0-11 2-15 6l-3 5H38c-3 0-5 2-5 5v32c0 3 2 5 5 5h44c3 0 5-2 5-5V44c0-3-2-5-5-5h-4l-3-5c-4-4-9-6-15-6z" fill="#3b82f6" stroke="#1e293b" strokeWidth="2" />
              <circle cx="84" cy="42" r="16" fill="#1e293b" />
              <text x="84" y="48" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700" fontFamily="system-ui">{count}</text>
              <path d="M60 78c0 5 5 10 10 10s10-5 10-10" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
              <circle cx="48" cy="68" r="2.5" fill="#f97316" opacity="0.9" />
              <circle cx="72" cy="68" r="2.5" fill="#f97316" opacity="0.9" />
            </svg>
          </div>
          <div className="tb-notif-empty-text">No Notification Yet</div>
        </div>
      </div>
    </>
  );
}
