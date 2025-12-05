import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroVisual from './components/HeroVisual';
import LoginForm from './components/LoginForm';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import InfoPage from './components/InfoPage';
import { getSession, loadUsers, clearSession } from './auth';
import { User } from './types';

type ViewState = 'home' | 'dashboard' | 'info';

function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('home');

  useEffect(() => {
    // Check session on load
    const session = getSession();
    if (session) {
        const users = loadUsers();
        const found = users.find(u => u.username === session.user);
        if (found) {
          setCurrentUser(found);
          setCurrentView('dashboard');
        }
    }
  }, []);

  const handleLoginSuccess = (username: string) => {
    const users = loadUsers();
    const found = users.find(u => u.username === username);
    if (found) {
      setCurrentUser(found);
      setCurrentView('dashboard');
    }
  };

  const handleLogout = () => {
    clearSession();
    setCurrentUser(null);
    setCurrentView('home');
  };

  const handleNavigate = (page: string) => {
    if (page === 'home') {
       // If logged in, home could act as dashboard, but let's stick to 'home' view (Login/Hero) or 'dashboard'
       // Design choice: Home always shows Hero/Login if not logged in.
       // If logged in, "Home" might mean Dashboard for this specific single-page style.
       // However, requested flow: "الرئيسية" -> Home View.
       setCurrentView('home');
    } else if (page === 'info') {
       setCurrentView('info');
    } else if (page === 'dashboard') {
       if (currentUser) setCurrentView('dashboard');
       else setCurrentView('home');
    }
  };

  // Determine what to render inside the main card
  const renderContent = () => {
    if (currentView === 'info') {
      return <InfoPage />;
    }

    if (currentView === 'dashboard' && currentUser) {
      return <Dashboard user={currentUser} onLogout={handleLogout} />;
    }

    // Default: Home View (Hero + Login)
    // If logged in but on 'home' view, we can either show dashboard or show hero with a "Go to Dashboard" button.
    // For simplicity, if logged in and view is 'home', we show the Hero/Visual but maybe the Login form is hidden or different?
    // Let's stick to the original design: Home = Hero + Login Form. 
    // If user is logged in, the login form logic will probably just say "Logged in" or we redirect.
    // But better UX: If logged in, main view is Dashboard. 
    // If user explicitly clicks "Home", let's show the Hero page but replace Login form with a mini-profile or "Go to Dashboard".
    // For this request, let's keep it simple: Home View renders Hero + Login Form.
    return (
        <>
            <div className="flex flex-col lg:flex-row gap-8 items-stretch mb-8">
                {/* Left: Product Visuals */}
                <HeroVisual />

                {/* Right: Login Panel */}
                <div className="flex-shrink-0 flex items-center justify-center lg:justify-end">
                    {currentUser ? (
                      // If user is logged in but on Home page, show a card to go back to dashboard
                      <div className="w-full md:w-[380px] bg-card-gradient border border-panel-border rounded-2xl p-8 flex flex-col items-center justify-center text-center">
                         <h2 className="text-xl font-bold text-white mb-4">مرحباً, {currentUser.username}</h2>
                         <button 
                           onClick={() => setCurrentView('dashboard')}
                           className="bg-accent hover:bg-accent-dark text-white px-6 py-2 rounded-xl transition-all"
                         >
                           الذهاب للوحة التحكم
                         </button>
                      </div>
                    ) : (
                      <LoginForm onLoginSuccess={handleLoginSuccess} />
                    )}
                </div>
            </div>
            
            {/* Footer / Payment Methods (Only show on Login/Home page) */}
            <div className="mt-auto">
                <Footer />
            </div>
        </>
    );
  };

  return (
    <div className="min-h-screen w-full bg-[#0d0d0d] flex flex-col font-sans selection:bg-[#ff2a2a] selection:text-white">
      
      {/* Full Width Navigation */}
      <Navbar username={currentUser?.username} onNavigate={handleNavigate} />

      {/* Main Content Area */}
      <div className="flex-1 flex items-center justify-center p-4 md:p-8">
        <div className="w-full max-w-[1200px]">
            
            {/* Content Card */}
            <main className="w-full bg-white/[0.02] border border-white/5 rounded-3xl p-4 md:p-8 shadow-2xl overflow-hidden relative min-h-[600px] flex flex-col">
                
                {/* Ambient Background Light inside Card */}
                <div className="absolute -left-20 top-0 w-96 h-96 bg-[#ff2a2a]/5 blur-[100px] rounded-full pointer-events-none"></div>

                <div className="relative z-10 flex-1 flex flex-col w-full h-full">
                    {renderContent()}
                </div>

            </main>
        </div>
      </div>
    </div>
  );
}

export default App;