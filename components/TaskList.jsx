import { useContext, useState } from 'react';
import { DataContext } from '../context/DataContext';
import { Trash2, Plus, ArrowRight, ArrowLeft, Check } from 'lucide-react';

export const TaskList = () => {
  const { tasks, moveTask, deleteTask, updateTask, addTask } = useContext(DataContext);
  const [input, setInput] = useState("");

  const Column = ({ title, status, priority, label, colorClass }) => (
    <div className="col-md-4 mb-4">
      <div className="p-3 rounded h-100" style={{background: 'rgba(128,128,128,0.05)', minHeight: '60vh'}}>
        <h6 className={`mb-4 fw-bold text-uppercase ${colorClass}`}>{label} {title}</h6>
        {tasks.filter(t => (status === 'completed' ? t.status === 'completed' : t.status === 'pending' && t.priority === priority)).map(task => (
          <div key={task.id} className="glass-card p-3 mb-3">
            <input 
              className="w-100 border-0 bg-transparent fw-bold" 
              style={{outline: 'none', color: 'var(--text)'}}
              value={task.title} 
              onChange={(e) => updateTask(task.id, e.target.value)} 
            />
            <div className="d-flex justify-content-between mt-3">
              <div className="d-flex gap-1">
                <button onClick={() => moveTask(task.id, 'pending', 'important')} className="btn btn-sm btn-dark" title="Urgent">🔥</button>
                <button onClick={() => moveTask(task.id, 'pending', 'normal')} className="btn btn-sm btn-dark" title="Standard">📅</button>
                <button onClick={() => moveTask(task.id, 'completed', 'normal')} className="btn btn-sm btn-dark" title="Terminer">✅</button>
              </div>
              <button onClick={() => deleteTask(task.id)} className="btn btn-sm text-danger"><Trash2 size={16}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="container py-4 fade-in">
      <div className="glass-card p-3 mb-5">
        <div className="input-group">
          <input className="form-control nexus-input" placeholder="Ajouter un objectif..." value={input} onChange={e => setInput(e.target.value)} onKeyPress={e => e.key === 'Enter' && addTask(input)} />
          <button className="btn btn-primary px-4" onClick={() => { addTask(input); setInput(""); }}><Plus /></button>
        </div>
      </div>
      <div className="row">
        <Column title="Urgent" status="pending" priority="important" label="🔴" colorClass="text-danger" />
        <Column title="Standard" status="pending" priority="normal" label="🔵" colorClass="text-primary" />
        <Column title="Terminé" status="completed" priority="normal" label="🟢" colorClass="text-success" />
      </div>
    </div>
  );
};