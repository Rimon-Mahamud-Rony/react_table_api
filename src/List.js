import React from 'react'
import ListItem from './ListItem';

const List = ({ items, setItems }) => {
    return (
        <ul className='border w-10/12 m-auto p-4'>
            {items.map(single_item => (
            <ListItem key={ single_item.id} single_item={single_item} />
            ))}
        </ul>
  )
};

export default List
