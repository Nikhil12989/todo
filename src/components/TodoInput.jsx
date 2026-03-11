import React from 'react'

export default function TodoInput(props) {
    const { handleAddTodos } = props
    return (
        <header>
            <input type="text" placeholder='Enter Todo...' />
            <button>Add</button>
        </header>
    )
}
