import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Summarize from './pages/Summarize';
import Translator from './pages/Translator';
import HistoryPage from './pages/HistoryPage';
import AuthModal from './components/AuthModal';
import VerifyOtp from './pages/VerifyOtp';
export interface User {
  _id: string;
  name: string;
  email: string;
}

function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('texsum-user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    if (user) localStorage.setItem('texsum-user', JSON.stringify(user));
    else localStorage.removeItem('texsum-user');
  }, [user]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] transition-colors duration-300">
        <Navbar 
          user={user} 
          setUser={setUser} 
          openAuth={() => setIsAuthModalOpen(true)}
        />

        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/summarize" element={<Summarize user={user} />} />
            <Route path="/translate" element={<Translator user={user}/>} />
            <Route 
              path="/history" 
              element={user ? <HistoryPage user={user} /> : <Navigate to="/" />} 
            />
            <Route path="/verify-otp" element={<VerifyOtp setUser={setUser} />} />
          </Routes>
        </main>

        <Footer />

        <AuthModal 
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
          onAuthSuccess={(u: User) => {
            setUser(u);
            setIsAuthModalOpen(false);
          }}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;