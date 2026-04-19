import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import AddTaskForm from './AddTaskForm';
import TaskCard from './TaskCard';
import { sortTasksByPanic, calculatePanicScore } from './panicMeter';
import { supabase } from './supabaseClient';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const user = JSON.parse(localStorage.getItem('qt_currentUser') || 'null');

  if (!user) return <Navigate to="/login" />;

  // Load tasks from Supabase
  async function loadTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('userId', user.id)
      .eq('completed', false);

    if (error) {
      console.log("Error loading tasks:", error.message);
    } else {
      setTasks(data);
    }
  }

  useEffect(() => { loadTasks(); }, []);

  function handleAddTask(data) {
    const newTask = {
      id: Date.now().toString(),
      userId: user.id,
      title: data.title,
      weight: data.weight,
      dueDate: data.dueDate,
      completed: false,
    };
    
    supabase.from('tasks').insert([newTask]).then(({ error }) => {
      if (error) {
        console.log("Error adding task:", error.message);
        alert("Database error: " + error.message);
      } else {
        loadTasks();
        setShowForm(false);
      }
    });
  }

  function handleEditTask(data) {
    supabase
      .from('tasks')
      .update({ title: data.title, weight: data.weight, dueDate: data.dueDate })
      .eq('id', editingTask.id)
      .then(() => {
        loadTasks();
        setEditingTask(null);
      });
  }

  function handleDeleteTask(id) {
    supabase.from('tasks').delete().eq('id', id).then(() => loadTasks());
  }

  function handleCompleteTask(id) {
    supabase.from('tasks').update({ completed: true }).eq('id', id).then(() => loadTasks());
  }

  const sortedTasks = sortTasksByPanic(tasks);
  const highPriorityCount = tasks.filter((t) => calculatePanicScore(t.weight, t.dueDate) >= 5).length;

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Dashboard</h1>
        <p className="text-sm text-stone-400 mt-1">
          {tasks.length === 0
            ? 'No active tasks right now.'
            : tasks.length + ' task' + (tasks.length !== 1 ? 's' : '') + ' tracked' +
              (highPriorityCount > 0 ? ' · ' + highPriorityCount + ' high priority' : '')}
        </p>
      </div>

      <div className="mb-6">
        {editingTask ? (
          <AddTaskForm initialData={editingTask} onSubmit={handleEditTask} onCancel={() => setEditingTask(null)} />
        ) : showForm ? (
          <AddTaskForm onSubmit={handleAddTask} onCancel={() => setShowForm(false)} />
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full py-3 rounded-xl border-2 border-dashed border-stone-300 text-stone-400 font-medium hover:border-teal-400 hover:text-teal-600 transition-colors"
          >
            + Add a Task
          </button>
        )}
      </div>

      {sortedTasks.length > 0 ? (
        <div className="space-y-3">
          {sortedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={(t) => { setEditingTask(t); setShowForm(false); }}
              onDelete={handleDeleteTask}
              onComplete={handleCompleteTask}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-xl font-semibold text-stone-600 dark:text-stone-400">Great job! No tasks left.</h2>
          <p className="text-stone-400 dark:text-stone-600 mt-1">Add a new task to get started.</p>
        </div>
      )}
    </main>
  );
}

export default Dashboard;