import { isOverdue } from '../utils/dateUtils';
import { formatDate } from '../utils/dateUtils';

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p className="empty-message">Нет заданий для отображения</p>;
  }

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li
          key={index}
          className={isOverdue(task.deadline) ? 'overdue' : ''}
        >
          <span className="task-title">{task.title}</span>
          <span className="task-date">{formatDate(task.deadline)}</span>
        </li>
      ))}
    </ul>
  );
}