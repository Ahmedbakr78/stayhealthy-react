import { useEffect, useState } from "react";

// App-wide notification banner (e.g. appointment reminders)
export default function Notification({ message, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(!!message);
  }, [message]);

  if (!visible || !message) return null;

  return (
    <div className="notification" role="alert" aria-live="assertive">
      <span>🔔 {message}</span>
      <button
        aria-label="Dismiss notification"
        onClick={() => { setVisible(false); onClose?.(); }}
      >✕</button>
    </div>
  );
}
