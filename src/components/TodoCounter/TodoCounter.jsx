import styles from './TodoCounter.module.css'

function TodoCounter({ todos }) {
  const remaining = todos.filter((todo) => !todo.completed).length

  return (
    <p className={styles.counter}>
      {remaining} of {todos.length} tasks remaining
    </p>
  )
}

export default TodoCounter
