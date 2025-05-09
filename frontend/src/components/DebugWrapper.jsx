import React from "react";
import PropTypes from "prop-types";

export default function DebugWrapper({ children, name, color = "red" }) {
  const colors = {
    red: "border-red-500",
    blue: "border-blue-500",
    green: "border-green-500",
    yellow: "border-yellow-500",
    purple: "border-purple-500",
  };

  return (
    <div className={`border-2 ${colors[color]} p-1 relative`}>
      <span
        className={`absolute -top-3 left-2 px-1 text-xs ${colors[color]} bg-white`}
      >
        {name}
      </span>
      {children}
    </div>
  );
}

DebugWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  name: PropTypes.string.isRequired,
  color: PropTypes.string,
};
