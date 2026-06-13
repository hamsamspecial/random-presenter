import React, { useState } from 'react';
import { X, ArrowRight, Trash2 } from 'lucide-react';

function SecretPanel({ students, secretQueue, setSecretQueue, onClose }) {
  const [selectedStudentId, setSelectedStudentId] = useState('');

  const handleAddToQueue = () => {
    if (!selectedStudentId) return;
    
    // Prevent adding if already in queue to keep it simple, or allow multiple times? Let's allow but it's better to add unique instance.
    setSecretQueue([...secretQueue, selectedStudentId]);
    setSelectedStudentId('');
  };

  const handleRemoveFromQueue = (index) => {
    const newQueue = [...secretQueue];
    newQueue.splice(index, 1);
    setSecretQueue(newQueue);
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.85)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 2000
    }}>
      <div style={{
        width: '90%', maxWidth: '400px',
        backgroundColor: '#1e272e',
        color: '#d2dae2',
        borderRadius: '16px',
        display: 'flex', flexDirection: 'column',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        border: '1px solid #485460'
      }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #485460', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ color: '#ffdd59', margin: 0 }}>🕵️ Teacher Mode</h2>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '8px', color: '#d2dae2' }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ padding: '20px' }}>
          <p style={{ marginBottom: '15px', fontSize: '0.9rem', color: '#808e9b' }}>
            비밀 큐에 추가된 학생은 다음 뽑기에서 무조건 우선적으로 선택됩니다. 학생들은 이를 알 수 없습니다.
          </p>

          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <select 
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              style={{
                flex: 1, padding: '10px', borderRadius: '8px', 
                backgroundColor: '#485460', color: 'white', border: 'none', outline: 'none'
              }}
            >
              <option value="">학생 선택...</option>
              {students.map(s => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <button 
              onClick={handleAddToQueue}
              style={{ 
                backgroundColor: '#0be881', color: '#1e272e', border: 'none', 
                borderRadius: '8px', padding: '0 15px', cursor: 'pointer', fontWeight: 'bold'
              }}
            >
              추가
            </button>
          </div>

          <div>
            <h3 style={{ marginBottom: '10px', fontSize: '1.1rem', color: '#ef5777' }}>비밀 큐 목록</h3>
            {secretQueue.length === 0 ? (
              <p style={{ color: '#808e9b', fontStyle: 'italic', textAlign: 'center' }}>큐가 비어있습니다.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {secretQueue.map((id, index) => {
                  const student = students.find(s => s.id === id);
                  return (
                    <li key={`${id}-${index}`} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      backgroundColor: '#3867d6', padding: '10px 15px', borderRadius: '8px', color: 'white'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ backgroundColor: 'rgba(0,0,0,0.2)', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem' }}>
                          {index + 1}
                        </span>
                        {student ? student.name : 'Unknown'}
                      </div>
                      <button 
                        onClick={() => handleRemoveFromQueue(index)}
                        style={{ background: 'none', border: 'none', color: '#ffda79', cursor: 'pointer', padding: 0 }}
                      >
                        <Trash2 size={18} />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          
          {secretQueue.length > 0 && (
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button 
                onClick={() => setSecretQueue([])}
                style={{ background: 'transparent', border: '1px solid #ef5777', color: '#ef5777', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}
              >
                큐 전체 초기화
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SecretPanel;
