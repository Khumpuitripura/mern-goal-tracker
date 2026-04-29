import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3001/tasks')
      .then(res => setTasks(res.data))
      .catch(err => console.error(err));
  }, []);

  const addTask = () => {
    if (input.trim()) {
      axios.post('http://localhost:3001/tasks', { text: input })
        .then(res => {
          setTasks([...tasks, res.data]);
          setInput('');
        });
    }
  };

  const deleteTask = (id) => {
    axios.delete(`http://localhost:3001/tasks/${id}`)
      .then(() => setTasks(tasks.filter(t => t._id !== id)));
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-8">
        
        <h1 className="text-2xl font-bold text-white mb-8 tracking-tight">
          Goal Tracker
        </h1>

        <div className="flex gap-3 mb-10">
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTask()}
            className="flex-1 bg-slate-800 border border-slate-700 rounded-2xl px-5 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            placeholder="Enter a goal..."
          />
          <button 
            onClick={addTask}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-2xl transition-all active:scale-95 shadow-lg shadow-indigo-500/20"
          >
            Add
          </button>
        </div>

        <div className="space-y-4">
          {tasks.map(task => (
            <div 
              key={task._id} 
              className="flex items-center justify-between bg-slate-800/50 border border-slate-800 rounded-2xl p-5 group hover:border-slate-700 transition-colors"
            >
              <span className="text-slate-200 font-medium">{task.text}</span>
              <button 
                onClick={() => deleteTask(task._id)}
                className="text-slate-500 hover:text-red-400 transition-colors p-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          ))}

          {tasks.length === 0 && (
            <p className="text-center text-slate-500 text-sm py-4">No active goals.</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;