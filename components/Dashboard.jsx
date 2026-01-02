import React, { useContext } from 'react';
import { DataContext } from '../context/DataContext';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Target, Calendar } from 'lucide-react';

export const Dashboard = () => {
  const { tasks, settings } = useContext(DataContext);

  const total = tasks.length || 0;
  const done = tasks.filter(t => t.status === 'completed').length;
  const urgent = tasks.filter(t => t.priority === 'important' && t.status !== 'completed').length;
  const standard = tasks.filter(t => t.priority === 'normal' && t.status !== 'completed').length;

  const getPercent = (val) => total ? Math.round((val / total) * 100) : 0;
  const diffDays = Math.ceil(Math.abs(new Date() - new Date('2026-01-01')) / (1000 * 60 * 60 * 24));

  const dailyData = [...Array(7)].map((_, i) => {
    const d = new Date(); d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    return { day: dateStr.split('-')[2] + "/" + dateStr.split('-')[1], count: tasks.filter(t => t.completedAt === dateStr).length };
  }).reverse();

  return (
    <div className="container py-4 fade-in">
      <div className="title-black-box p-3 mb-4 rounded shadow-sm d-flex align-items-center justify-content-between">
        <h2 className="m-0 fw-bold">Analyse Globale - {settings.userName}</h2>
        <span className="fw-bold opacity-50">ZOOM NOTE</span>
      </div>

      <div className="row g-4">
        <div className="col-md-4"><div className="glass-card p-4 border-start border-danger border-4"><span>🔴 Urgent</span><h2>{getPercent(urgent)}%</h2></div></div>
        <div className="col-md-4"><div className="glass-card p-4 border-start border-primary border-4"><span>🔵 Standard</span><h2>{getPercent(standard)}%</h2></div></div>
        <div className="col-md-4"><div className="glass-card p-4 border-start border-success border-4"><span>🟢 Terminé</span><h2>{getPercent(done)}%</h2></div></div>

        <div className="col-lg-8">
          <div className="glass-card p-4" style={{minHeight: '300px'}}>
            <h5>Historique Journalier (JSON Data)</h5>
            <div style={{ width: '100%', height: '220px' }} className="mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dailyData}>
                  <XAxis dataKey="day" stroke="var(--muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{borderRadius: '10px', border:'none', background:'var(--card)', color:'var(--text)'}} />
                  <Bar dataKey="count" fill="var(--primary)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 text-center d-flex flex-column justify-content-center">
            <Calendar size={40} className="mx-auto mb-3 text-success"/>
            <h6 className="muted">Jours depuis 2026</h6>
            <h1>{diffDays}</h1>
            <div className="mt-3 pt-3 border-top border-secondary">
               <span className="muted small">Focus Global</span>
               <h3 className="text-primary">{getPercent(done)}%</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};