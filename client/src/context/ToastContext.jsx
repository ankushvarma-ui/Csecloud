import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import '../components/common/Toast.css';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  const showToast = useCallback((title, msg, icon = '✅', duration = 3500) => {
    setToast({ title, msg, icon });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), duration);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <div className="toast">
          <span className="toast-icon">{toast.icon}</span>
          <div>
            <div className="toast-title">{toast.title}</div>
            <div className="toast-msg">{toast.msg}</div>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);
