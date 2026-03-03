export default function Modal({ title, sub, onClose, children, actions, className = "", showClose = false }) {
  return (
    <div className="mo" onClick={onClose}>
      <div className={`md fa ${className}`} onClick={(e) => e.stopPropagation()}>
        {(title || sub || showClose) && (
          <div className="md-header">
            <div>
              {title && <div className="mt2">{title}</div>}
              {sub && <div className="ms">{sub}</div>}
            </div>
            {showClose && (
              <button className="md-close" onClick={onClose} aria-label="Close">
                ✕
              </button>
            )}
          </div>
        )}
        {children}
        {actions && <div className="ma">{actions}</div>}
      </div>
    </div>
  );
}
