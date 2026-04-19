import { useState } from 'react';

function AddTaskForm({ onSubmit, onCancel, initialData }) {
  const [title, setTitle] = useState(initialData?.title || '');
  const [weight, setWeight] = useState(initialData?.weight ?? '');
  const [dueDate, setDueDate] = useState(initialData?.dueDate || '');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }
    if (!dueDate) {
      setError('Due date is required.');
      return;
    }

    const weightNum = parseFloat(weight) || 0;
    if (weightNum < 0 || weightNum > 100) {
      setError('Weight must be between 0 and 100.');
      return;
    }

    onSubmit({
      title: title.trim(),
      weight: weightNum,
      dueDate: dueDate,
    });
  }

  // Reusable input classes to keep code clean
  const inputClasses = "w-full px-3 py-2 rounded-lg border border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-700 text-stone-900 dark:text-stone-100 text-sm placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 p-5 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1">
          <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">Task Title</label>
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Assignment 3" className={inputClasses} />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">Weight (%)</label>
          <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder="e.g. 15" min="0" max="100" step="1" className={inputClasses} />
        </div>
        <div>
          <label className="block text-sm font-medium text-stone-600 dark:text-stone-400 mb-1">Due Date</label>
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputClasses} />
        </div>
      </div>

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <div className="flex items-center gap-3 pt-1">
        <button type="submit" className="px-5 py-2 rounded-lg bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-700 text-white text-sm font-semibold transition-colors">
          {initialData ? 'Update Task' : 'Add Task'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="px-5 py-2 rounded-lg text-stone-400 dark:text-stone-500 text-sm font-medium hover:bg-stone-100 dark:hover:bg-stone-700 transition-colors">
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default AddTaskForm;