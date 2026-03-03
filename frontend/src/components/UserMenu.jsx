export default function UserMenu({ open, onClose, user, onLogout, onOrgDetails, onOrgStructure }) {
  if (!open) return null;
  const userName = user?.name || user?.email?.split("@")[0] || "User";
  const userEmail = user?.email || "";

  const handleClick = (fn) => {
    fn?.();
    onClose();
  };

  return (
    <>
      <div className="tb-overlay" onClick={onClose} aria-hidden="true" />
      <div className="tb-user-menu">
        <div className="tb-user-info">
          <div className="tb-user-avatar">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            </svg>
          </div>
          <div>
            <div className="tb-user-name">{userName}</div>
            <div className="tb-user-email">{userEmail}</div>
          </div>
        </div>
        <div className="tb-user-divider" />
        <button className="tb-user-item" onClick={() => handleClick(onOrgDetails)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          Organization Details
        </button>
        <button className="tb-user-item" onClick={() => handleClick(onOrgStructure)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
            <circle cx="18" cy="14" r="2" />
          </svg>
          Organization Structure
        </button>
        <button className="tb-user-item" onClick={() => handleClick(onLogout)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Logout
        </button>
      </div>
    </>
  );
}
