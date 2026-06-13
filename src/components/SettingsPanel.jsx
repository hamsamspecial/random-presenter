import React, { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';

function SettingsPanel({ students, setStudents, extractCount, setExtractCount, onClose }) {
  const [inputText, setInputText] = useState('');

  const handleAddStudent = () => {
    if (!inputText.trim()) return;
    
    // Support comma separated or newline separated
    const newNames = inputText
      .split(/,|\n/)
      .map(name => name.trim())
      .filter(name => name.length > 0);

    const newStudents = newNames.map(name => ({
      id: crypto.randomUUID(),
      name: name
    }));

    setStudents([...students, ...newStudents]);
    setInputText('');
  };

  const handleRemoveStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 1000
    }}>
      <div className="glass-panel" style={{
        width: '90%', maxWidth: '500px', maxHeight: '80vh',
        backgroundColor: 'var(--white)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '20px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>⚙️ 설정</h2>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '8px' }}>
            <X size={24} />
          </button>
        </div>

        <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>한 번에 뽑을 인원 (명)</label>
            <input 
              type="number" 
              min="1" 
              max={Math.max(1, students.length)} 
              value={extractCount}
              onChange={(e) => setExtractCount(parseInt(e.target.value) || 1)}
              style={{ width: '100px' }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>학생 추가 (쉼표나 줄바꿈으로 여러 명 추가 가능)</label>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
              <textarea 
                rows="3"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="예: 홍길동, 김철수, 이영희"
                style={{ flex: 1, resize: 'vertical' }}
              />
              <button className="btn-primary" onClick={handleAddStudent} style={{ padding: '12px' }}>
                <Plus size={24} />
              </button>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label style={{ fontWeight: 'bold' }}>현재 학생 명단 ({students.length}명)</label>
              {students.length > 0 && (
                <button className="btn-danger" onClick={() => setStudents([])} style={{ fontSize: '0.9rem', padding: '6px 12px' }}>
                  전체 삭제
                </button>
              )}
            </div>
            
            {students.length === 0 ? (
              <p style={{ color: '#aaa', textAlign: 'center', padding: '20px 0' }}>등록된 학생이 없습니다.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {students.map(student => (
                  <li key={student.id} style={{
                    backgroundColor: '#f1f2f6',
                    padding: '8px 16px',
                    borderRadius: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
                  }}>
                    {student.name}
                    <button 
                      className="btn-ghost" 
                      onClick={() => handleRemoveStudent(student.id)}
                      style={{ padding: '2px', color: '#e74c3c' }}
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SettingsPanel;
