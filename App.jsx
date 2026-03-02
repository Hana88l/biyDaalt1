import React, { useState } from 'react';
import Navbar from './Components/Navbar.jsx';
import Main from './Components/Main.jsx';
import Tuslah from './Components/Tuslah.jsx';

function App() {
  const [activeTab, setActiveTab] = useState('Features');

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-purple-500/30">
      {/* Арын дэвсгэр: Торлог болон Ягаан туяа */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid-pattern [background-size:40px_40px]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* Агуулга солигдох хэсэг */}
        <main className="pt-24">
          {activeTab === 'Features' ? (
            <>
              <Main />
              <Tuslah />
            </>
          ) : (
            <div className="h-[60vh] flex items-center justify-center text-gray-500 uppercase tracking-widest">
              {activeTab} хэсэг бэлтгэгдэж байна...
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;