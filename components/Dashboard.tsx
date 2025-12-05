import React from 'react';
import { User } from '../types';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  return (
    <div className="w-full h-full flex flex-col gap-8 min-h-[400px]">
       {/* Welcome Header */}
       <div className="flex items-center justify-between pb-6 border-b border-white/5">
         <div>
            <h2 className="text-3xl font-bold text-white mb-1">مرحباً، {user.username}</h2>
            <p className="text-muted text-sm dir-ltr text-right">{user.email}</p>
         </div>
         <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-3xl font-bold text-white shadow-lg shadow-accent/20">
            {user.username.charAt(0).toUpperCase()}
         </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Status */}
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 hover:bg-white/[0.05] transition-colors">
             <h3 className="text-white font-semibold text-lg">حالة الحساب</h3>
             <div className="flex-1 flex items-center justify-center">
                <span className="px-4 py-1.5 bg-green-500/10 text-green-400 border border-green-500/20 rounded-full text-sm font-medium">نشط</span>
             </div>
          </div>

          {/* Card 2: Activity */}
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 hover:bg-white/[0.05] transition-colors">
             <h3 className="text-white font-semibold text-lg">النشاط الأخير</h3>
             <div className="flex-1 flex flex-col items-center justify-center text-muted text-sm text-center gap-2">
                <span className="text-white/80">تسجيل دخول ناجح</span>
                <span className="text-xs opacity-50 bg-white/5 px-2 py-1 rounded">{new Date().toLocaleDateString()}</span>
             </div>
          </div>

           {/* Card 3: Actions */}
          <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-6 flex flex-col gap-4 hover:bg-white/[0.05] transition-colors">
             <h3 className="text-white font-semibold text-lg">إجراءات سريعة</h3>
             <div className="flex flex-col gap-3 w-full">
                <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-white transition-colors font-medium border border-white/5">
                    تعديل الملف الشخصي
                </button>
                <button className="w-full py-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-sm text-white transition-colors font-medium border border-white/5">
                   طلباتي السابقة
                </button>
             </div>
          </div>
       </div>

       <div className="mt-auto pt-6 flex justify-end border-t border-white/5">
          <button 
            onClick={onLogout}
            className="px-8 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl transition-all font-bold text-sm"
          >
            تسجيل الخروج
          </button>
       </div>
    </div>
  );
};
export default Dashboard;