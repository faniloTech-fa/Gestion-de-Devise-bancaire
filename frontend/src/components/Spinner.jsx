import React from "react";
import PropTypes from "prop-types";

export default function Spinner({ size = "md", color = "blue" }) {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-4",
    lg: "w-12 h-12 border-4",
  };

  const colorClasses = {
    blue: "border-blue-500 border-t-transparent",
    gray: "border-gray-400 border-t-transparent",
    white: "border-white border-t-transparent",
    green: "border-green-500 border-t-transparent",
    red: "border-red-500 border-t-transparent",
  };

  return (
    <div className="flex justify-center items-center p-4">
      <div
        className={`rounded-full animate-spin ${
          sizeClasses[size] || sizeClasses.md
        } ${colorClasses[color] || colorClasses.blue}`}
      ></div>
    </div>
  );
}

Spinner.propTypes = {
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  color: PropTypes.oneOf(["blue", "gray", "white", "green", "red"]),
};
