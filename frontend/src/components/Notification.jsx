import React from "react";

export default function Notification({ message, type = "success", onClose }) {
  if (!message) return null;

  const baseStyle = "p-4 rounded-md text-white mb-4";
  const typeStyles = {
    success: "bg-green-500",
    error: "bg-red-500",
    warning: "bg-yellow-500",
    info: "bg-blue-500",
  };

  return (
    <div
      className={`${baseStyle} ${typeStyles[type]} flex justify-between items-center`}
    >
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 font-bold">
        X
      </button>
    </div>
  );
}
