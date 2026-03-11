import React from 'react'
import { FaEdit } from "react-icons/fa";
import { CiTrash } from "react-icons/ci";



export default function TodoCard(props) {
    const { children } = props
    return (
        <li className='todoItem'>
            {children}
            <div className='actionsContainer'>

                <FaEdit />
                <CiTrash />
            </div>
        </li>
    )
}
