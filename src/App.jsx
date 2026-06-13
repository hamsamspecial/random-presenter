import { useState, useEffect, useRef } from 'react';
import { Settings, Users } from 'lucide-react';
import SlotMachine from './components/SlotMachine';
import SettingsPanel from './components/SettingsPanel';
import SecretPanel from './components/SecretPanel';
import Lever from './components/Lever';

function App() {
  const [students, setStudents] = useState([]);
  const [extractCount, setExtractCount] = useState(1);
  const [secretQueue, setSecretQueue] = useState([]);
  
  const [showSettings, setShowSettings] = useState(false);
  const [showSecretPanel, setShowSecretPanel] = useState(false);
  const [results, setResults] = useState([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [isStopping, setIsStopping] = useState(false);
  
  // Triple click logic
  const titleClickCount = useRef(0);
  const titleClickTimer = useRef(null);

  // Load from local storage
  useEffect(() => {
    const savedStudents = localStorage.getItem('students');
    const savedExtractCount = localStorage.getItem('extractCount');
    if (savedStudents) setStudents(JSON.parse(savedStudents));
    if (savedExtractCount) setExtractCount(parseInt(savedExtractCount, 10));
  }, []);

  // Save to local storage
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('extractCount', extractCount.toString());
  }, [extractCount]);

  const handleTitleClick = () => {
    titleClickCount.current += 1;
    if (titleClickCount.current === 3) {
      setShowSecretPanel(true);
      titleClickCount.current = 0;
    }
    
    if (!titleClickTimer.current) {
      titleClickTimer.current = setTimeout(() => {
        titleClickCount.current = 0;
        titleClickTimer.current = null;
      }, 500); // 500ms to click 3 times
    }
  };

  const handleSpin = () => {
    if (students.length === 0) {
      alert("학생 명단을 먼저 추가해주세요!");
      return;
    }
    
    if (students.length < extractCount) {
      alert("추출할 인원이 전체 학생 수보다 많습니다!");
      return;
    }

    setIsSpinning(true);
    setIsStopping(false);
    setResults([]); // Clear previous results
  };

  const handleStop = () => {
    if (isSpinning && !isStopping) {
      setIsStopping(true);
    }
  };

  const onSpinComplete = (selectedStudents) => {
    setResults(selectedStudents);
    setIsSpinning(false);
    setIsStopping(false);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px', marginTop: '20px' }}>
        <h1 
          onClick={handleTitleClick}
          style={{ 
            fontSize: '3rem', 
            color: 'var(--primary)',
            textShadow: '2px 2px 0px rgba(0,0,0,0.1)',
            cursor: 'default',
            userSelect: 'none'
          }}
        >
          🎰 랜덤 발표자 뽑기
        </h1>
        <button className="btn-ghost" onClick={() => setShowSettings(true)} style={{ fontSize: '1.5rem', opacity: isSpinning ? 0.5 : 1, pointerEvents: isSpinning ? 'none' : 'auto' }}>
          <Settings size={32} color="var(--text)" />
        </button>
      </header>

      <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1.5rem', fontWeight: 'bold' }}>
          <Users size={28} />
          <span>총 인원: <span style={{ color: 'var(--primary)' }}>{students.length}</span>명</span>
          <span style={{ margin: '0 15px' }}>|</span>
          <span>뽑을 인원: <span style={{ color: 'var(--secondary)' }}>{extractCount}</span>명</span>
        </div>

        <SlotMachine 
          students={students} 
          extractCount={extractCount} 
          isSpinning={isSpinning}
          isStopping={isStopping}
          onSpinComplete={onSpinComplete}
          secretQueue={secretQueue}
          setSecretQueue={setSecretQueue}
        />

        {!isSpinning && (
          <button 
            className="btn-primary" 
            onClick={handleSpin}
            style={{ fontSize: '2rem', padding: '15px 40px', borderRadius: '20px', marginTop: '20px' }}
          >
            발표자 뽑기 시작! 🚀
          </button>
        )}

        {isSpinning && !isStopping && (
          <Lever onPull={handleStop} />
        )}

      </main>

      {/* Modals */}
      {showSettings && !isSpinning && (
        <SettingsPanel 
          students={students} 
          setStudents={setStudents}
          extractCount={extractCount}
          setExtractCount={setExtractCount}
          onClose={() => setShowSettings(false)} 
        />
      )}

      {showSecretPanel && (
        <SecretPanel 
          students={students}
          secretQueue={secretQueue}
          setSecretQueue={setSecretQueue}
          onClose={() => setShowSecretPanel(false)}
        />
      )}
    </div>
  );
}

export default App;
