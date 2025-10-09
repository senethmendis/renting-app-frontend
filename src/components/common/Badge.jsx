import React from "react";

const Badge = ({ children, color = "green" }) => {
  return (
    <span
      class={`inline-flex items-center rounded-md bg-${color}-400/10 px-2 py-1 text-xs font-medium text-${color}-400 inset-ring inset-ring-${color}-500/20 
      `}
    >
      {children}
    </span>
  );
};

export default Badge;
