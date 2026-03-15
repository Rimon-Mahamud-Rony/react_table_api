import React from "react";

const TableHeader = ({ headers }) => {
  return (
    <thead className="bg-gray-100">
      <tr>
        {headers.map((header) => (
          <th
            key={header}
            className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider border"
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
  );
};

export default TableHeader;
