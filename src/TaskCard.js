import { calculatePanicScore, getUrgencyLevel, getUrgencyLabel } from './panicMeter';

function TaskCard({ task, onEdit, onDelete, onComplete }) {
  const score = calculatePanicScore(task.weight, task.dueDate);
  const urgency = getUrgencyLevel(score);
  const label = getUrgencyLabel(urgency);

  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const due = new Date(task.dueDate + 'T00:00:00');
  due.setHours(0, 0, 0, 0);
  const daysLeft = Math.ceil((due - now) / (1000 * 60 * 60 * 24));

  const tagColors = {
    high: 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-400',
    medium: 'bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400',
    low: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400',
  };
  const dotColors = { high: 'bg-red-500', medium: 'bg-amber-500', low: 'bg-emerald-500' };
  const barColors = { high: 'bg-red-500', medium: 'bg-amber-500', low: 'bg-emerald-500' };

  const barWidth = Math.min(score * 10, 100);
  const formattedDate = due.toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });

  let daysText = daysLeft + ' days left';
  if (daysLeft <= 0) daysText = 'Overdue';
  else if (daysLeft === 1) daysText = 'Due tomorrow';

  return (
    <div className="bg-white dark:bg-stone-800 rounded-xl border border-stone-200 dark:border-stone-700 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3">
        <button
          onClick={() => onComplete(task.id)}
          className="mt-0.5 w-5 h-5 rounded-full border-2 border-stone-300 dark:border-stone-600 hover:border-teal-500 transition-colors flex-shrink-0"
          title="Mark as complete"
        ></button>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-stone-900 dark:text-stone-100 truncate">{task.title}</h3>
            <span className={'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium border ' + tagColors[urgency]}>
              <span className={'w-1.5 h-1.5 rounded-full ' + dotColors[urgency]}></span>
              {label}
            </span>
          </div>

          <div className="mt-1.5 flex items-center gap-4 text-xs text-stone-400 dark:text-stone-500">
            <span>{task.weight}% weight</span>
            <span>Due {formattedDate}</span>
            <span className={daysLeft <= 0 ? 'text-red-500 dark:text-red-400 font-medium' : daysLeft === 1 ? 'text-amber-600 dark:text-amber-400 font-medium' : ''}>
              {daysText}
            </span>
          </div>

          <div className="mt-2.5 h-1 bg-stone-100 dark:bg-stone-700 rounded-full overflow-hidden">
            <div
              className={'h-full rounded-full transition-all duration-300 ' + barColors[urgency]}
              style={{ width: barWidth + '%' }}
            ></div>
          </div>
          <div className="mt-1 text-[10px] text-stone-300 dark:text-stone-600">
            Panic score: {score}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={() => onEdit(task)} className="text-xs text-stone-400 dark:text-stone-500 hover:text-stone-700 dark:hover:text-stone-200 transition-colors">Edit</button>
          <button onClick={() => onDelete(task.id)} className="text-xs text-stone-400 dark:text-stone-500 hover:text-red-600 dark:hover:text-red-400 transition-colors">Delete</button>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;