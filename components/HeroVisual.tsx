import React, { useEffect, useState } from 'react';

const HeroVisual: React.FC = () => {
  const [imageSrc, setImageSrc] = useState('');

  useEffect(() => {
    const hours = new Date().getHours();
    // Night time (6 PM to 6 AM) vs Day time
    if (hours >= 18 || hours < 6) {
      setImageSrc('https://images.unsplash.com/photo-1546484959-f6f61d8b3b61?q=80&w=1600&auto=format&fit=crop');
    } else {
      setImageSrc('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1600&auto=format&fit=crop');
    }
  }, []);

  return (
    <div className="relative flex-1 min-h-[300px] md:min-h-[450px] w-full flex items-center justify-center p-4">
      
      {/* Abstract Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-accent/10 blur-[80px] rounded-full pointer-events-none"></div>

      <div className="relative w-full h-full flex flex-col items-center justify-center gap-8 z-10">
        
        {/* Main Product Visual */}
        <div className="relative w-full max-w-xl aspect-[16/9] group">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60 rounded-xl"></div>
            {imageSrc && (
                <img 
                src={imageSrc} 
                alt="Main Product" 
                className="w-full h-full object-cover rounded-xl border border-white/5 shadow-2xl transition-all duration-500"
                />
            )}
             <div className="absolute top-4 left-4 bg-white/5 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10 text-sm font-bold text-white shadow-lg">
                منتجات تكتيكية
            </div>
        </div>

      </div>
    </div>
  );
};

export default HeroVisual;