import React from 'react'

const ListItem = ({ single_item }) => {
    return (
      <li className="w-full border-b-1 flex flex-row-wrap justify-start gap-x-2">
        <div className="w-1/4 border">{JSON.stringify(single_item.id)}</div>
        <div className="w-1/4 border">{JSON.stringify(single_item.name)}</div>
        <div className="w-2/4 border">
          {JSON.stringify(single_item.address)}
        </div>
      </li>
    );
};

export default ListItem
