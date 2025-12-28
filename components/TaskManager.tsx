
import React, { useState, useMemo } from 'react';
import { CheckSquare, Plus, Trash2, Calendar, Filter, AlertCircle, Check, X, Clock, Flag, RefreshCw } from 'lucide-react';
import { Task } from '../types';

export const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', title: 'Review Azure Key Vault Policies', completed: false, dueDate: '2025-12-31', priority: 'high', createdAt: Date.now() },
    { id: '2', title: 'Update Container App Secrets', completed: true, dueDate: '2025-11-15', priority: 'medium', createdAt: Date.now() - 86400000 },
    { id: '3', title: 'Audit DeepSeek Memory Logs', completed: false, dueDate: null, priority: 'low', createdAt: Date.now() - 172800000 },
  ]);

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDate, setNewTaskDate] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState<'low' | 'medium' | 'high'>('medium');
  
  // Filter States
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [dateFilter, setDateFilter] = useState<'all' | 'today' | 'overdue'>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'low' | 'medium' | 'high'>('all');

  // Modal State
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: newTaskTitle,
      completed: false,
      dueDate: newTaskDate || null,
      priority: newTaskPriority,
      createdAt: Date.now(),
    };

    setTasks([newTask, ...tasks]);
    setNewTaskTitle('');
    setNewTaskDate('');
    setNewTaskPriority('medium');
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const confirmDelete = (id: string) => {
    setTaskToDelete(id);
  };

  const executeDelete = () => {
    if (taskToDelete) {
      setTasks(tasks.filter(t => t.id !== taskToDelete));
      setTaskToDelete(null);
    }
  };

  const getLocalDate = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Calculate counts for filters
  const counts = useMemo(() => {
    const todayStr = getLocalDate();
    return {
        all: tasks.length,
        active: tasks.filter(t => !t.completed).length,
        completed: tasks.filter(t => t.completed).length,
        high: tasks.filter(t => t.priority === 'high').length,
        medium: tasks.filter(t => t.priority === 'medium').length,
        low: tasks.filter(t => t.priority === 'low').length,
        dueToday: tasks.filter(t => t.dueDate === todayStr && !t.completed).length,
        overdue: tasks.filter(t => t.dueDate && t.dueDate < todayStr && !t.completed).length
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Status Filter
      if (statusFilter === 'active' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;

      // Priority Filter
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;

      // Date Filter
      if (dateFilter !== 'all') {
         if (!task.dueDate) return false; // Hide no-date tasks if date filter is active
         
         const today = getLocalDate();
         if (dateFilter === 'today' && task.dueDate !== today) return false;
         if (dateFilter === 'overdue' && task.dueDate >= today) return false; // Overdue means strictly before today
      }

      return true;
    });
  }, [tasks, statusFilter, dateFilter, priorityFilter]);

  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'high': return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
      case 'medium': return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
      case 'low': return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
      default: return 'text-slate-400 border-slate-500/30 bg-slate-500/10';
    }
  };

  return (
    <div className="p-8 h-full overflow-y-auto relative">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <CheckSquare className="text-indigo-500" size={32} />
            Task Operations
          </h1>
          <p className="text-slate-400">Manage critical path objectives and deadlines.</p>
        </div>
        
        {/* Filters */}
        <div className="flex flex-wrap gap-2 bg-slate-900 border border-slate-800 p-1.5 rounded-xl">
            <div className="flex items-center px-2 text-slate-500">
                <Filter size={14} />
            </div>
            <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="bg-slate-800 text-slate-200 text-sm px-3 py-1.5 rounded-lg outline-none border border-transparent hover:border-slate-700 cursor-pointer transition-colors"
            >
                <option value="all">All Status ({counts.all})</option>
                <option value="active">Pending ({counts.active})</option>
                <option value="completed">Completed ({counts.completed})</option>
            </select>
            
            <select 
                value={priorityFilter} 
                onChange={(e) => setPriorityFilter(e.target.value as any)}
                className="bg-slate-800 text-slate-200 text-sm px-3 py-1.5 rounded-lg outline-none border border-transparent hover:border-slate-700 cursor-pointer transition-colors"
            >
                <option value="all">All Priorities</option>
                <option value="high">High ({counts.high})</option>
                <option value="medium">Medium ({counts.medium})</option>
                <option value="low">Low ({counts.low})</option>
            </select>

            <select 
                value={dateFilter} 
                onChange={(e) => setDateFilter(e.target.value as any)}
                className="bg-slate-800 text-slate-200 text-sm px-3 py-1.5 rounded-lg outline-none border border-transparent hover:border-slate-700 cursor-pointer transition-colors"
            >
                <option value="all">Any Date</option>
                <option value="today">Due Today ({counts.dueToday})</option>
                <option value="overdue">Overdue ({counts.overdue})</option>
            </select>
            
            {(statusFilter !== 'all' || priorityFilter !== 'all' || dateFilter !== 'all') && (
               <button 
                  onClick={() => { setStatusFilter('all'); setPriorityFilter('all'); setDateFilter('all'); }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors"
                  title="Clear Filters"
               >
                  <RefreshCw size={14} />
               </button>
            )}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={addTask} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-8 flex flex-col md:flex-row gap-4 items-end shadow-lg">
        <div className="flex-1 w-full">
          <label className="text-xs text-slate-500 font-bold ml-1 mb-1 block">TASK TITLE</label>
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="e.g. Rotate Access Keys"
            className="w-full bg-slate-950 border border-slate-700 text-white rounded-xl px-4 py-2.5 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="text-xs text-slate-500 font-bold ml-1 mb-1 block">DUE DATE</label>
          <div className="relative">
            <input
                type="date"
                value={newTaskDate}
                onChange={(e) => setNewTaskDate(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-slate-300 rounded-xl px-4 py-2.5 w-40 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all"
            />
            <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={16} />
          </div>
        </div>
        <div>
           <label className="text-xs text-slate-500 font-bold ml-1 mb-1 block">PRIORITY</label>
           <div className="relative">
             <select
               value={newTaskPriority}
               onChange={(e) => setNewTaskPriority(e.target.value as any)}
               className="bg-slate-950 border border-slate-700 text-slate-300 rounded-xl px-4 py-2.5 w-36 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none appearance-none cursor-pointer transition-all"
             >
               <option value="low">Low</option>
               <option value="medium">Medium</option>
               <option value="high">High</option>
             </select>
             <Flag className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={14} />
           </div>
        </div>
        <button
          type="submit"
          disabled={!newTaskTitle.trim()}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl p-2.5 transition-colors shadow-lg shadow-indigo-500/20"
        >
          <Plus size={24} />
        </button>
      </form>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
                <p>No tasks found matching current filters.</p>
                <button 
                    onClick={() => { setStatusFilter('all'); setDateFilter('all'); setPriorityFilter('all'); }}
                    className="mt-2 text-indigo-400 text-sm hover:underline"
                >
                    Clear all filters
                </button>
            </div>
        ) : (
            filteredTasks.map((task) => (
            <div 
                key={task.id} 
                className={`group flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 ${
                    task.completed 
                    ? 'bg-slate-900/30 border-slate-800/50' 
                    : 'bg-slate-900 border-slate-800 hover:border-slate-700 shadow-sm hover:shadow-md'
                }`}
            >
                <button
                onClick={() => toggleTask(task.id)}
                className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all ${
                    task.completed
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-slate-600 hover:border-indigo-500 text-transparent'
                }`}
                >
                <Check size={14} strokeWidth={3} />
                </button>

                <div className="flex-1">
                <h3 className={`font-medium transition-colors ${task.completed ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                    {task.title}
                </h3>
                <div className="flex items-center gap-3 mt-1.5">
                    {task.dueDate && (
                        <span className={`text-xs flex items-center gap-1 ${
                            !task.completed && task.dueDate < getLocalDate()
                            ? 'text-rose-400 font-bold animate-pulse' 
                            : 'text-slate-500'
                        }`}>
                            <Clock size={12} />
                            {new Date(task.dueDate).toLocaleDateString()}
                            {!task.completed && task.dueDate < getLocalDate() && <span>(Overdue)</span>}
                        </span>
                    )}
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
                        <Flag size={10} fill="currentColor" />
                        {task.priority}
                    </span>
                </div>
                </div>

                <button
                onClick={() => confirmDelete(task.id)}
                className="text-slate-600 hover:text-rose-400 p-2 rounded-lg hover:bg-rose-500/10 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                title="Delete Task"
                >
                <Trash2 size={18} />
                </button>
            </div>
            ))
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {taskToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3 mb-4 text-rose-400">
                <div className="p-3 bg-rose-500/10 rounded-full">
                    <AlertCircle size={24} />
                </div>
                <h2 className="text-xl font-bold text-white">Confirm Deletion</h2>
            </div>
            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
              Are you sure you want to permanently delete this task? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setTaskToDelete(null)}
                className="px-4 py-2 text-slate-300 hover:text-white font-medium transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={executeDelete}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg shadow-lg shadow-rose-500/20 font-medium transition-colors text-sm"
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
