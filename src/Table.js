import React from "react";
import Row from "./Row";
import TableHeader from "./TableHeader";

const Table = ({ items }) => {
    const headers = items.length > 0 ? Object.keys(items[0]) : [];
  return (
    <div className="w-10/12 overflow-x-auto mt-6 m-auto">
      <table className="min-w-full border border-gray-300 rounded-lg shadow-md bg-white">
        <TableHeader headers={headers} />
        <tbody>
          {items.map((single_item) => (
            <Row key={single_item.id} single_item={single_item} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
