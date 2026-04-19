import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase } from './supabaseClient';

function CompletedTasks() {
  const [completedTasks, setCompletedTasks] = useState([]);
  const user = JSON.parse(localStorage.getItem('qt_currentUser') || 'null');

  if (!user) return <Navigate to="/login" />;

   async function loadCompletedTasks() {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('userId', user.id)
      .eq('completed', true)
      .order('createdAt', { ascending: false }); // Put this back

    if (!error && data) setCompletedTasks(data);
  }

  useEffect(() => { loadCompletedTasks(); }, []);

  function handleRestore(id) {
    supabase.from('tasks').update({ completed: false }).eq('id', id).then(() => loadCompletedTasks());
  }

  function handleDelete(id) {
    supabase.from('tasks').delete().eq('id', id).then(() => loadCompletedTasks());
  }

  function formatDate(dateStr) {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-stone-900">Completed Tasks</h1>
        <p className="text-sm text-stone-400 mt-1">
          {completedTasks.length === 0
            ? 'Nothing completed yet.'
            : completedTasks.length + ' task' + (completedTasks.length !== 1 ? 's' : '') + ' done'}
        </p>
      </div>

      {completedTasks.length > 0 ? (
        <div className="space-y-3">
          {completedTasks.map((task) => (
            <div key={task.id} className="bg-white rounded-xl border border-stone-200 p-4 opacity-60 hover:opacity-80 transition-opacity">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">&#10003;</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-stone-400 line-through truncate">{task.title}</h3>
                  <div className="mt-1 flex items-center gap-4 text-xs text-stone-300">
                    <span>{task.weight}% weight</span>
                    <span>Due {formatDate(task.dueDate)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => handleRestore(task.id)} className="text-xs text-stone-400 hover:text-teal-600 transition-colors">Restore</button>
                  <button onClick={() => handleDelete(task.id)} className="text-xs text-stone-400 hover:text-red-600 transition-colors">Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h2 className="text-xl font-semibold text-stone-600 dark:text-stone-400">No completed tasks yet</h2>
          <p className="text-stone-400 dark:text-stone-600 mt-1">Complete some tasks from your dashboard and they will show up here.</p>
        </div>
      )}
    </main>
  );
}

export default CompletedTasks;