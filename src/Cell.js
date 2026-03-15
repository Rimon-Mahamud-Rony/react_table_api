import React from "react";

const Cell = ({ cellData }) => {
  return (
    <td className="px-6 py-3 text-gray-700 text-sm font-medium border">{cellData}</td>
  );
};

export default Cell;
