import { useState } from 'react'
import styles from './AddTodo.module.css'

function AddTodo({ onAdd }) {
  const [text, setText] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setText('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="Add a new task..."
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <button type="submit" className={styles.button}>
        Add
      </button>
    </form>
  )
}

export default AddTodo
