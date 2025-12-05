import React from 'react';

const InfoPage: React.FC = () => {
  return (
    <div className="w-full h-full text-right dir-rtl animate-fadeIn overflow-y-auto custom-scrollbar p-2">
      <header className="mb-8 border-b border-[#333] pb-4">
        <h2 className="text-2xl font-bold text-[#ff2a2a]">PAWER PLUS – معلومات الموقع</h2>
      </header>

      <div className="flex flex-col gap-8 max-w-4xl mx-auto">
        
        {/* Support Section */}
        <section>
            <h3 className="text-xl font-bold text-[#ff2a2a] mb-3 border-r-4 border-[#ff2a2a] pr-3">الدعم الفني</h3>
            <div className="bg-[#151515] border border-[#222] rounded-xl p-5 text-gray-300 leading-relaxed">
                <p className="mb-2">مرحباً بك في قسم الدعم الخاص بموقع <strong>PAWER PLUS</strong>.</p>
                <p className="mb-4">للتواصل معنا:</p>
                
                <div className="mb-4">
                    <span className="block text-white font-semibold mb-1">📧 البريد الإلكتروني:</span>
                    <a href="mailto:appssaits@gmail.com" className="text-[#ff4444] hover:text-[#ff7a7a] font-bold transition-colors">
                        appssaits@gmail.com
                    </a>
                </div>

                <div>
                    <span className="block text-white font-semibold mb-1">📨 الدعم الفوري عبر التلجرام:</span>
                    <a href="https://t.me/Rats2026/1" target="_blank" rel="noreferrer" className="text-[#ff4444] hover:text-[#ff7a7a] font-bold transition-colors flex items-center gap-2">
                         اضغط هنا للتواصل
                         <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .24z"/></svg>
                    </a>
                </div>
            </div>
        </section>

        {/* About Us */}
        <section>
            <h3 className="text-xl font-bold text-[#ff2a2a] mb-3 border-r-4 border-[#ff2a2a] pr-3">من نحن</h3>
            <div className="bg-[#151515] border border-[#222] rounded-xl p-5 text-gray-300 leading-relaxed">
                <p className="mb-2">نحن فريق <strong>PAWER PLUS</strong> متخصصون في تقديم منتجات وخدمات رقمية عالية الجودة، مع التركيز على تجربة مستخدم سريعة وسهلة.</p>
                <p>نلتزم دائماً بتوفير خدمات موثوقة، دعم فني سريع، وضمان جودة لجميع المنتجات.</p>
            </div>
        </section>

        {/* About Website */}
        <section>
            <h3 className="text-xl font-bold text-[#ff2a2a] mb-3 border-r-4 border-[#ff2a2a] pr-3">حول الموقع</h3>
            <div className="bg-[#151515] border border-[#222] rounded-xl p-5 text-gray-300 leading-relaxed">
                <p className="mb-2">موقع <strong>PAWER PLUS</strong> منصة إلكترونية صممت لتقديم خدمات رقمية بطريقة احترافية تعتمد على السرعة والبساطة والعرض البصري الواضح.</p>
                <p>الموقع يدعم طرق دفع آمنة، نظام حسابات، وصفحات منظمة لتسهيل تجربة المستخدم.</p>
            </div>
        </section>

        {/* Privacy Policy */}
        <section>
            <h3 className="text-xl font-bold text-[#ff2a2a] mb-3 border-r-4 border-[#ff2a2a] pr-3">سياسة الخصوصية</h3>
            <div className="bg-[#151515] border border-[#222] rounded-xl p-5 text-gray-300 leading-relaxed space-y-4">
                <p>نحن ملتزمون بحماية خصوصية المستخدم، وفيما يلي أهم النقاط:</p>
                
                <ul className="list-disc list-inside space-y-2 text-sm md:text-base">
                    <li><strong className="text-white">1. البيانات التي نجمعها:</strong> البريد الإلكتروني – معلومات الدخول – بيانات الاستخدام – ولا نقوم أبداً بتخزين بيانات الدفع الحساسة.</li>
                    <li><strong className="text-white">2. استخدام البيانات:</strong> لتفعيل الحسابات، تنفيذ الطلبات، تحسين تجربة الاستخدام، وحماية الموقع من الاستخدام غير المشروع.</li>
                    <li><strong className="text-white">3. حماية المعلومات:</strong> نستخدم تقنيات حديثة لحماية البيانات ومنع الوصول غير المصرح به.</li>
                    <li><strong className="text-white">4. ملفات تعريف الارتباط:</strong> نستخدمها لتحسين التصفح ويمكنك تعطيلها من إعدادات متصفحك.</li>
                    <li><strong className="text-white">5. عدم مشاركة المعلومات:</strong> لا نقوم ببيع أو مشاركة معلومات المستخدم مع أي طرف خارجي.</li>
                </ul>

                <p className="pt-2 border-t border-[#333] mt-2 text-sm">
                    لأي سؤال حول الخصوصية: 
                    <a href="mailto:appssaits@gmail.com" className="text-[#ff4444] hover:text-[#ff7a7a] mx-1">appssaits@gmail.com</a>
                </p>
            </div>
        </section>

      </div>
    </div>
  );
};

export default InfoPage;
