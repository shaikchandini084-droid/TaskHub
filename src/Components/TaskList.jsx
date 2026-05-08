export default function TaskList({ tasks, updateTask, deleteTask }) {
  return (
    <ul className="task-List">
      {tasks.map((task, index) => {
        const updatedTask = {
          ...task,
          completed: !task.completed
        };

        return (
          <li
            key={index}
            className={task.completed ? "completed" : ""}
            data-priority={task.priority}
          >
            <div>
              <span>{task.text}</span>
              <small>{task.priority}, {task.category}</small>
            </div>

            <div>
              <button onClick={() => updateTask(index, updatedTask)}>
                {task.completed ? "Undo" : "Completed"}
              </button>

              <button onClick={() => deleteTask(index)}>
                Delete
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}