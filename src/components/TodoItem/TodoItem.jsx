import styles from './TodoItem.module.css'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={styles.item}>
      <label className={styles.label}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className={todo.completed ? styles.completed : ''}>
          {todo.text}
        </span>
      </label>
      <button
        type="button"
        className={styles.deleteButton}
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.text}`}
      >
        ✕
      </button>
    </li>
  )
}

export default TodoItem
