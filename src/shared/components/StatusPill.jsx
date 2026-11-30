// components/StatusPill.tsx
import React from "react";

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-300",
  progress: "bg-blue-100 text-blue-800 border-blue-300",
  delivered: "bg-green-100 text-green-800 border-green-300",
  returned: "bg-red-100 text-red-800 border-red-300",
};

const StatusPill = ({ status }) => {
  return (
    <span
      className={`px-3 font-raleway py-1 text-xs font-semibold rounded-full border ${statusStyles[status]}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

export default StatusPill;
