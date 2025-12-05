import React, { useState } from 'react';
import { loadUsers, saveUsers, setSession } from '../auth';

interface LoginFormProps {
  onLoginSuccess: (username: string) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const [isRegister, setIsRegister] = useState(false);
  
  // Form States
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return alert('الرجاء تعبئة جميع الحقول');
    
    setIsLoading(true);
    
    setTimeout(() => {
        const users = loadUsers();
        // Allow login by username or email
        const user = users.find(u => u.username === username || u.email === username.toLowerCase());
        
        if (!user) {
            setIsLoading(false);
            return alert('المستخدم غير موجود');
        }
        
        // Simple base64 check for demo purposes
        if (user.pass !== btoa(password)) {
            setIsLoading(false);
            return alert('كلمة المرور غير صحيحة');
        }
        
        setSession(user.username);
        setIsLoading(false);
        onLoginSuccess(user.username);
    }, 800);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password || !confirmPassword) return alert('الرجاء تعبئة جميع الحقول');
    
    if (password.length < 6) return alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
    if (password !== confirmPassword) return alert('كلمتا المرور غير متطابقتين');
    
    setIsLoading(true);

    setTimeout(() => {
        const users = loadUsers();
        if (users.find(u => u.email === email.toLowerCase() || u.username === username)) {
            setIsLoading(false);
            return alert('المستخدم أو البريد الإلكتروني موجود مسبقاً');
        }

        const newUser = {
            username,
            email: email.toLowerCase(),
            pass: btoa(password),
            created: Date.now()
        };

        users.push(newUser);
        saveUsers(users);
        setSession(username);
        
        setIsLoading(false);
        alert('تم إنشاء الحساب بنجاح');
        onLoginSuccess(username);
    }, 800);
  };

  return (
    <div className="w-full md:w-[380px] bg-card-gradient border border-panel-border rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-sm relative overflow-hidden">
        
      {/* Top subtle highlight */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

      <h2 className="text-2xl font-bold text-white mb-6 text-right">
        {isRegister ? 'إنشاء حساب جديد' : 'تسجيل الدخول'}
      </h2>

      {/* Tabs */}
      <div className="flex gap-2 bg-panel/50 p-1 rounded-xl mb-6">
        <button 
            onClick={() => setIsRegister(false)}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!isRegister ? 'bg-white/10 text-white shadow-sm' : 'text-muted hover:text-white'}`}
        >
            دخول
        </button>
        <button 
            onClick={() => setIsRegister(true)}
            className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${isRegister ? 'bg-white/10 text-white shadow-sm' : 'text-muted hover:text-white'}`}
        >
            تسجيل
        </button>
      </div>

      <form onSubmit={isRegister ? handleRegister : handleLogin} className="flex flex-col gap-4">
        
        <div className="space-y-1.5">
          <label className="block text-xs text-muted font-medium pr-1">
            {isRegister ? 'اسم المستخدم' : 'اسم المستخدم أو البريد'}
          </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-panel/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all text-sm"
            placeholder={isRegister ? "username" : "user123"}
            dir="ltr"
          />
        </div>

        {isRegister && (
            <div className="space-y-1.5 animate-fadeIn">
            <label className="block text-xs text-muted font-medium pr-1">
                البريد الإلكتروني
            </label>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-panel/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all text-sm"
                placeholder="you@example.com"
                dir="ltr"
            />
            </div>
        )}

        <div className="space-y-1.5">
          <label className="block text-xs text-muted font-medium pr-1">
            كلمة المرور
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-panel/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all text-sm"
            placeholder="••••••••"
            dir="ltr"
          />
        </div>

        {isRegister && (
             <div className="space-y-1.5 animate-fadeIn">
             <label className="block text-xs text-muted font-medium pr-1">
               تأكيد كلمة المرور
             </label>
             <input
               type="password"
               value={confirmPassword}
               onChange={(e) => setConfirmPassword(e.target.value)}
               className="w-full bg-panel/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all text-sm"
               placeholder="••••••••"
               dir="ltr"
             />
           </div>
        )}

        <div className="pt-2 flex flex-col gap-3">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-gradient-to-l from-accent to-accent-dark hover:from-[#ff5e4d] hover:to-[#d64534] text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-accent/20 transition-all duration-200 transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center`}
          >
             {isLoading ? (
                 <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
             ) : (isRegister ? 'سجل الآن' : 'دخول')}
          </button>
        </div>

        {!isRegister && (
            <div className="text-center mt-2">
            <a href="#" className="text-xs text-muted hover:text-accent transition-colors">
                نسيت كلمة المرور؟
            </a>
            </div>
        )}
      </form>
    </div>
  );
};

export default LoginForm;