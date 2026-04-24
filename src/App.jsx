import { useState, useMemo } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import { isOverdue, isThisWeek } from './utils/dateUtils';
import './App.css';

function getCurrentDateString() {
  return new Date().toLocaleDateString('ru-RU', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');

  const addTask = (task) => {
    setTasks((prev) => [...prev, task]);
  };

  const filteredTasks = useMemo(() => {
    const sorted = [...tasks].sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    switch (filter) {
      case 'overdue':
        return sorted.filter((t) => isOverdue(t.deadline));
      case 'week':
        return sorted.filter((t) => isThisWeek(t.deadline));
      default:
        return sorted;
    }
  }, [tasks, filter]);

  return (
    <div className="app">
      <header>
        <h1>Календарь дедлайнов</h1>
        <p className="current-date">Сегодня: {getCurrentDateString()}</p>
      </header>
      <TaskForm onAdd={addTask} />
      <FilterBar currentFilter={filter} onFilterChange={setFilter} />
      <TaskList tasks={filteredTasks} />
    </div>
  );
}