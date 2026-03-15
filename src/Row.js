import React from "react";
import Cell from "./Cell";

const Row = ({ single_item }) => {
  return (
    <tr className="border hover:bg-gray-100 transition duration-200">
      {Object.entries(single_item).map(([key, value]) => (
        <Cell key={key} cellData={JSON.stringify(value)} />
      ))}
    </tr>
  );
};

export default Row;
