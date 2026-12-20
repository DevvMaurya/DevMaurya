import React from "react";
export default function ToastContainer({ toasts = [] }) {
  return <div className="toast-stack" id="toastStack" aria-live="polite" aria-atomic="true">{toasts.map((toast) => <div key={toast.id} className="toast-msg show"><span className="toast-dot" /><span>{toast.message}</span></div>)}</div>;
}
