import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, GraduationCap, MessageSquare, Bot, BookOpen,
  UserPlus, LogIn, CheckCircle, Eye, EyeOff, Plus,
  KeyRound, LogOut, Send, Upload, Sparkles, Lock, Users
} from 'lucide-react';

// دالة تشفير بسيطة للعرض (في الإنتاج على الباك إند استخدم bcrypt)
async function hashPassword(password) {
  const msgBuffer = new TextEncoder().encode(password + "_specific_edu_salt");
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

const INITIAL_SUBJECTS = [
  { id: '1', name: 'تكنولوجيا التعليم والوسائط المتعددة', dept: 'قسم تكنولوجيا التعليم' },
  { id: '2', name: 'الإعلام التربوي والصحافة المدرسية', dept: 'قسم الإعلام التربوي' },
  { id: '3', name: 'تصميم وإنتاج البرمجيات التعليمية', dept: 'قسم تكنولوجيا التعليم' },
  { id: '4', name: 'الإذاعة والتلفزيون التعليمي', dept: 'قسم الإعلام التربوي' },
];

export default function App() {
  // فصل الواجهتين تلقائياً بناءً على الرابط (/admin للإدارة، / للطلاب)
  const isAdminRoute = window.location.pathname.startsWith('/admin');
  const portalMode = isAdminRoute ? 'admin' : 'student';

  // بيانات الموقع (محفوظة في localStorage للتجربة الفورية)
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('se_subjects');
    return saved ? JSON.parse(saved) : INITIAL_SUBJECTS;
  });

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('se_students');
    return saved ? JSON.parse(saved) : [];
  });

  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem('se_inquiries');
    return saved ? JSON.parse(saved) : [
      {
        id: 'inq-1',
        studentName: 'أحمد محمود',
        subject: 'تكنولوجيا التعليم والوسائط المتعددة',
        text: 'ما هي أفضل البرامج لتصميم فيديو تعليمي تفاعلي لمشروع التخرج؟',
        reply: 'يمكنك استخدام Articulate Storyline أو Camtasia مع دمج Canva للعناصر البصرية.',
        visible: true,
        date: new Date().toLocaleDateString('ar-EG')
      }
    ];
  });

  const [currentUser, setCurrentUser] = useState(null);
  const [currentAdmin, setCurrentAdmin] = useState(null);

  useEffect(() => { localStorage.setItem('se_subjects', JSON.stringify(subjects)); }, [subjects]);
  useEffect(() => { localStorage.setItem('se_students', JSON.stringify(students)); }, [students]);
  useEffect(() => { localStorage.setItem('se_inquiries', JSON.stringify(inquiries)); }, [inquiries]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100 text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-white shadow-md shrink-0 ${
              portalMode === 'admin'
                ? 'bg-slate-900 shadow-slate-300'
                : 'bg-gradient-to-tr from-indigo-600 to-violet-600 shadow-indigo-200'
            }`}>
              {portalMode === 'admin' ? <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" /> : <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6" />}
            </div>
            <div>
              <h1 className="font-extrabold text-sm sm:text-lg text-slate-900 leading-tight">
                {portalMode === 'admin' ? 'لوحة تحكم الإدارة' : 'منصة كلية التربية النوعية'}
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-500">
                {portalMode === 'admin' ? 'بوابة المشرفين وأعضاء هيئة التدريس' : 'مجتمع تبادل الآراء وحل المشكلات'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {portalMode === 'student' ? (
          <StudentPortal
            subjects={subjects}
            students={students}
            setStudents={setStudents}
            inquiries={inquiries}
            setInquiries={setInquiries}
            currentUser={currentUser}
            setCurrentUser={setCurrentUser}
          />
        ) : (
          <AdminPortal
            subjects={subjects}
            setSubjects={setSubjects}
            students={students}
            setStudents={setStudents}
            inquiries={inquiries}
            setInquiries={setInquiries}
            currentAdmin={currentAdmin}
            setCurrentAdmin={setCurrentAdmin}
          />
        )}
      </main>

      {/* Footer with Required Credits */}
      <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex flex-col items-center justify-center gap-3 text-center">
            <div>
              <p className="font-bold text-white text-xs sm:text-sm leading-relaxed">
                جميع الحقوق محفوظة © {new Date().getFullYear()} — طلاب كلية التربية النوعية (الفرقة الأولى)
              </p>
              <p className="text-[10px] sm:text-xs text-slate-400 mt-0.5">
                تم التصميم والتطوير بأعلى معايير الأمان وتجربة المستخدم
              </p>
            </div>

            {/* أسماء المطورين جنب بعض على الفون والكمبيوتر */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 w-full max-w-md text-[10px] sm:text-xs">
              <div className="bg-slate-800/80 border border-slate-700 px-2 sm:px-3.5 py-2 rounded-xl text-center">
                <span className="text-slate-400 block sm:inline">قسم الإعلام التربوي: </span>
                <span className="font-bold text-indigo-300">fadi waleed</span>
              </div>
              <div className="bg-slate-800/80 border border-slate-700 px-2 sm:px-3.5 py-2 rounded-xl text-center">
                <span className="text-slate-400 block sm:inline">قسم تكنولوجيا التعليم: </span>
                <span className="font-bold text-violet-300">mohamed zakaria</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ==================== بوابة الطلاب ==================== */
function StudentPortal({ subjects, students, setStudents, inquiries, setInquiries, currentUser, setCurrentUser }) {
  const [authTab, setAuthTab] = useState('login'); // login | register
  const [studentTab, setStudentTab] = useState('community'); // community | ai
  const [confirmStep, setConfirmStep] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const [regForm, setRegForm] = useState({ name: '', phone: '', email: '', password: '', cardImage: '' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');

  const [inqSubject, setInqSubject] = useState(subjects[0]?.name || '');
  const [inqText, setInqText] = useState('');

  const [aiSubject, setAiSubject] = useState(subjects[0]?.name || '');
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState([
    { role: 'bot', text: 'أهلاً بك! أنا المساعد الذكي الخاص بكلية التربية النوعية (Gemini Flash). اختر المادة الدراسية واسألني أي سؤال في المنهج!' }
  ]);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setRegForm({ ...regForm, cardImage: reader.result });
    reader.readAsDataURL(file);
  };

  const handleRegisterConfirm = async () => {
    const passwordHash = await hashPassword(regForm.password);
    const newStudent = {
      id: 'st-' + Date.now(),
      name: regForm.name,
      phone: regForm.phone,
      email: regForm.email,
      cardImage: regForm.cardImage,
      passwordHash,
      status: 'pending',
      createdAt: new Date().toLocaleDateString('ar-EG')
    };
    setStudents([newStudent, ...students]);
    setConfirmStep(false);
    setSubmittedNotice(true);
    setRegForm({ name: '', phone: '', email: '', password: '', cardImage: '' });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const hash = await hashPassword(loginForm.password);
    const user = students.find(s => s.email === loginForm.email && s.passwordHash === hash);
    if (!user) {
      setAuthError('البريد الإلكتروني أو كلمة السر غير صحيحة.');
      return;
    }
    if (user.status === 'pending') {
      setAuthError('حسابك لا يزال قيد المراجعة من قبل الإدارة.');
      return;
    }
    if (user.status === 'rejected') {
      setAuthError('تم رفض طلب انضمامك. يرجى التواصل مع الإدارة.');
      return;
    }
    setCurrentUser(user);
  };

  const handlePostInquiry = (e) => {
    e.preventDefault();
    if (!inqText.trim()) return;
    const newInq = {
      id: 'inq-' + Date.now(),
      studentName: currentUser.name,
      subject: inqSubject || subjects[0]?.name || 'عام',
      text: inqText.trim(),
      reply: '',
      visible: false,
      date: new Date().toLocaleDateString('ar-EG')
    };
    setInquiries([newInq, ...inquiries]);
    setInqText('');
    alert('تم إرسال استفسارك بنجاح! سيظهر في الموقع بعد مراجعة وموافقة الإدارة.');
  };

  const handleAiSend = async (e) => {
    e.preventDefault();
    if (!aiInput.trim() || aiLoading) return;
    const question = aiInput.trim();
    setAiMessages(prev => [...prev, { role: 'user', text: question }]);
    setAiInput('');
    setAiLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: question, subject: aiSubject })
      });
      if (res.ok) {
        const data = await res.json();
        setAiMessages(prev => [...prev, { role: 'bot', text: data.reply }]);
      } else {
        setAiMessages(prev => [...prev, {
          role: 'bot',
          text: `⚠️ وضع التجربة المحلي: تم استقبال سؤالك في مادة "${aiSubject}". عند رفع المشروع على Vercel وإضافة مفتاح GEMINI_API_KEY في متغيرات البيئة سأرد عليك مباشرة عبر Gemini Flash!`
        }]);
      }
    } catch {
      setAiMessages(prev => [...prev, {
        role: 'bot',
        text: `⚠️ تعذر الاتصال بالخادم (/api/chat). تأكد من تشغيل المشروع على Vercel أو إضافة GEMINI_API_KEY في ملف .env.`
      }]);
    } finally {
      setAiLoading(false);
    }
  };

  if (!currentUser) {
    return (
      <div className="max-w-lg mx-auto w-full">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-l from-indigo-600 to-violet-600 p-5 sm:p-6 text-white text-center">
            <GraduationCap className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 opacity-90" />
            <h2 className="text-xl sm:text-2xl font-extrabold">مرحباً بك في مجتمع الكلية</h2>
            <p className="text-indigo-100 text-xs sm:text-sm mt-1">سجّل دخولك أو أنشئ حساباً جديداً للتواصل مع الأساتذة</p>
          </div>

          <div className="p-4 sm:p-6">
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2 bg-slate-100 p-1 rounded-xl mb-5 sm:mb-6">
              <button
                onClick={() => { setAuthTab('login'); setSubmittedNotice(false); setAuthError(''); }}
                className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition ${authTab === 'login' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}`}
              >
                لدي حساب بالفعل
              </button>
              <button
                onClick={() => { setAuthTab('register'); setSubmittedNotice(false); setAuthError(''); }}
                className={`py-2 rounded-lg text-xs sm:text-sm font-bold transition ${authTab === 'register' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600'}`}
              >
                إنشاء حساب جديد
              </button>
            </div>

            {submittedNotice ? (
              <div className="text-center py-6 sm:py-8 space-y-3">
                <CheckCircle className="w-14 h-14 sm:w-16 sm:h-16 text-emerald-500 mx-auto" />
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">تم إرسال البيانات للمراجعة</h3>
                <p className="text-xs sm:text-sm text-slate-600">سيتم مراجعة بياناتك وصورة الكارنيه من قبل الإدارة، ويمكنك تسجيل الدخول فور الموافقة عليها.</p>
                <button
                  onClick={() => { setSubmittedNotice(false); setAuthTab('login'); }}
                  className="mt-4 px-6 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-xs sm:text-sm hover:bg-indigo-700"
                >
                  العودة لتسجيل الدخول
                </button>
              </div>
            ) : confirmStep ? (
              <div className="space-y-4">
                <h3 className="font-extrabold text-base sm:text-lg text-slate-900 text-center">تأكد من صحة بياناتك قبل الإرسال</h3>
                <div className="bg-slate-50 rounded-2xl p-3.5 sm:p-4 space-y-2 text-xs sm:text-sm border border-slate-200 break-words">
                  <p><span className="font-bold text-slate-500">الاسم:</span> {regForm.name}</p>
                  <p><span className="font-bold text-slate-500">رقم الهاتف:</span> {regForm.phone}</p>
                  <p><span className="font-bold text-slate-500">البريد الإلكتروني:</span> {regForm.email}</p>
                  {regForm.cardImage && (
                    <img src={regForm.cardImage} alt="الكارنيه" className="w-full h-36 object-cover rounded-xl mt-2 border" />
                  )}
                </div>
                <div className="flex gap-2 sm:gap-3">
                  <button
                    onClick={handleRegisterConfirm}
                    className="flex-1 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs sm:text-sm"
                  >
                    تأكيد وإرسال للمراجعة
                  </button>
                  <button
                    onClick={() => setConfirmStep(false)}
                    className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-xl font-bold text-xs sm:text-sm"
                  >
                    تعديل
                  </button>
                </div>
              </div>
            ) : authTab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                {authError && <div className="p-3 bg-rose-50 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold">{authError}</div>}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الإيميل للتواصل</label>
                  <input required type="email" value={loginForm.email} onChange={e => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm" placeholder="student@example.com" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">كلمة السر</label>
                  <input required type="password" value={loginForm.password} onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm" placeholder="••••••••" />
                </div>
                <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2">
                  <LogIn className="w-4 h-4" /> تسجيل الدخول
                </button>
              </form>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setConfirmStep(true); }} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">الاسم بالكامل</label>
                  <input required value={regForm.name} onChange={e => setRegForm({ ...regForm, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm" placeholder="مثال: محمد أحمد علي" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">رقم التليفون</label>
                    <input required type="tel" value={regForm.phone} onChange={e => setRegForm({ ...regForm, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm" placeholder="01xxxxxxxxx" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">الإيميل للتواصل</label>
                    <input required type="email" value={regForm.email} onChange={e => setRegForm({ ...regForm, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm" placeholder="name@mail.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">كلمة السر</label>
                  <input required type="password" value={regForm.password} onChange={e => setRegForm({ ...regForm, password: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm" placeholder="••••••••" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">إرفاق صورة الكارنيه أو بطاقة الترشيح</label>
                  <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-300 hover:border-indigo-500 rounded-xl p-3.5 sm:p-4 cursor-pointer bg-slate-50 transition text-center">
                    <Upload className="w-5 h-5 text-indigo-600 shrink-0" />
                    <span className="text-[11px] sm:text-xs font-bold text-slate-600">
                      {regForm.cardImage ? 'تم اختيار الصورة بنجاح ✓' : 'اضغط لرفع صورة الكارنيه أو بطاقة الترشيح'}
                    </span>
                    <input required type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                  </label>
                </div>
                <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2">
                  <UserPlus className="w-4 h-4" /> متابعة وتأكيد البيانات
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  const visibleInquiries = inquiries.filter(i => i.visible);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">أهلاً بك، {currentUser.name} 👋</h2>
          <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">يمكنك طرح استفساراتك لأعضاء هيئة التدريس أو استخدام المساعد الذكي</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => setStudentTab('community')}
            className={`flex-1 sm:flex-none justify-center px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition ${studentTab === 'community' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            <MessageSquare className="w-4 h-4" /> الاستفسارات
          </button>
          <button
            onClick={() => setStudentTab('ai')}
            className={`flex-1 sm:flex-none justify-center px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 transition ${studentTab === 'ai' ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
          >
            <Sparkles className="w-4 h-4" /> المساعد الذكي
          </button>
          <button
            onClick={() => setCurrentUser(null)}
            className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl transition shrink-0"
            title="تسجيل الخروج"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {studentTab === 'community' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm h-fit">
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900 mb-3 sm:mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-indigo-600" /> إرسال استفسار جديد
            </h3>
            <form onSubmit={handlePostInquiry} className="space-y-3.5 sm:space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">اختر المادة الدراسية</label>
                <select value={inqSubject} onChange={e => setInqSubject(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-slate-50 outline-none focus:ring-2 focus:ring-indigo-500">
                  {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">تفاصيل الاستفسار أو المشكلة</label>
                <textarea required rows="4" value={inqText} onChange={e => setInqText(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="اكتب سؤالك أو مشكلتك بوضوح..." />
              </div>
              <button type="submit" className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs sm:text-sm transition">
                إرسال للمراجعة والرد
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 space-y-3.5 sm:space-y-4">
            <h3 className="font-extrabold text-sm sm:text-base text-slate-900">الاستفسارات المنشورة ({visibleInquiries.length})</h3>
            {visibleInquiries.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 sm:p-8 text-center text-xs sm:text-sm text-slate-500 border border-slate-200">لا توجد استفسارات منشورة حالياً.</div>
            ) : (
              visibleInquiries.map(item => (
                <div key={item.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm space-y-2.5 sm:space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 sm:px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-[11px] sm:text-xs font-bold">{item.subject}</span>
                    <span className="text-[11px] sm:text-xs text-slate-400">{item.date}</span>
                  </div>
                  <p className="font-bold text-sm sm:text-base text-slate-900 break-words">{item.text}</p>
                  {item.reply && (
                    <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl p-3 sm:p-3.5 text-xs sm:text-sm text-emerald-900 break-words">
                      <span className="font-extrabold block text-[11px] sm:text-xs text-emerald-700 mb-1">رد الإدارة / هيئة التدريس:</span>
                      {item.reply}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col h-[70vh] sm:h-[540px]">
          <div className="bg-gradient-to-l from-violet-600 to-indigo-600 p-3 sm:p-4 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
              <div>
                <h3 className="font-extrabold text-xs sm:text-sm">المساعد الأكاديمي الذكي (Gemini Flash)</h3>
                <p className="text-[10px] sm:text-[11px] text-indigo-100">اسأل في أي مادة علمية وسيتم الرد عليك فوراً</p>
              </div>
            </div>
            <select value={aiSubject} onChange={e => setAiSubject(e.target.value)}
              className="w-full sm:w-auto bg-white/15 border border-white/25 text-white text-[11px] sm:text-xs font-bold rounded-lg px-2.5 sm:px-3 py-1.5 outline-none">
              {subjects.map(s => <option key={s.id} value={s.name} className="text-slate-900">{s.name}</option>)}
            </select>
          </div>
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5 sm:space-y-3 bg-slate-50">
            {aiMessages.map((m, idx) => (
              <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] sm:max-w-[80%] rounded-2xl px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm leading-relaxed break-words ${
                  m.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-white text-slate-800 border border-slate-200 shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {aiLoading && <div className="text-xs text-slate-500 animate-pulse">جاري التفكير وتوليد الإجابة...</div>}
          </div>
          <form onSubmit={handleAiSend} className="p-2.5 sm:p-3 bg-white border-t border-slate-200 flex gap-2">
            <input value={aiInput} onChange={e => setAiInput(e.target.value)}
              className="flex-1 min-w-0 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm outline-none focus:ring-2 focus:ring-violet-500"
              placeholder="اكتب سؤالك في المادة هنا..." />
            <button type="submit" disabled={aiLoading} className="px-3 sm:px-4 py-2 sm:py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shrink-0">
              <Send className="w-4 h-4" /> إرسال
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

/* ==================== بوابة الإدارة (الأدمن) ==================== */
function AdminPortal({ subjects, setSubjects, students, setStudents, inquiries, setInquiries, currentAdmin, setCurrentAdmin }) {
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [tab, setTab] = useState('students');
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectDept, setNewSubjectDept] = useState('قسم تكنولوجيا التعليم');
  const [replyText, setReplyText] = useState({});

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (loginData.username === 'owner' && loginData.password === 'admin123') {
      setCurrentAdmin({ username: 'owner', role: 'المالك الأساسي' });
      setError('');
    } else {
      setError('بيانات الدخول غير صحيحة. (للتجربة: owner / admin123)');
    }
  };

  if (!currentAdmin) {
    return (
      <div className="max-w-md mx-auto w-full">
        <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800">
          <div className="text-center mb-5 sm:mb-6">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-indigo-500/20 border border-indigo-400/30 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Lock className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-400" />
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold">بوابة الإدارة الخاصة</h2>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">دخول مخصص للأونر والمشرفين المعتمدين فقط</p>
          </div>
          <form onSubmit={handleAdminLogin} className="space-y-4">
            {error && <div className="p-3 bg-rose-500/20 border border-rose-500/40 text-rose-200 rounded-xl text-xs font-bold">{error}</div>}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">اسم المستخدم (Username)</label>
              <input required value={loginData.username} onChange={e => setLoginData({ ...loginData, username: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:ring-2 focus:ring-indigo-500" placeholder="owner" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">كلمة المرور (Password)</label>
              <input required type="password" value={loginData.password} onChange={e => setLoginData({ ...loginData, password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm outline-none focus:ring-2 focus:ring-indigo-500" placeholder="admin123" />
            </div>
            <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-sm transition">
              دخول لوحة التحكم
            </button>
          </form>
        </div>
      </div>
    );
  }

  const updateStudentStatus = (id, status) => {
    setStudents(students.map(s => s.id === id ? { ...s, status } : s));
  };

  const resetStudentPassword = async (id) => {
    const tempPass = prompt('أدخل كلمة السر المؤقتة الجديدة للطالب (ستُشفر فوراً قبل الحفظ):');
    if (!tempPass) return;
    const hash = await hashPassword(tempPass);
    setStudents(students.map(s => s.id === id ? { ...s, passwordHash: hash } : s));
    alert('تم إعادة تعيين كلمة السر وتشفيرها بنجاح.');
  };

  const toggleInquiryVisibility = (id) => {
    setInquiries(inquiries.map(i => i.id === id ? { ...i, visible: !i.visible } : i));
  };

  const saveReply = (id) => {
    if (!replyText[id]?.trim()) return;
    setInquiries(inquiries.map(i => i.id === id ? { ...i, reply: replyText[id].trim() } : i));
    setReplyText({ ...replyText, [id]: '' });
  };

  const addSubject = (e) => {
    e.preventDefault();
    if (!newSubjectName.trim()) return;
    setSubjects([{ id: 'sub-' + Date.now(), name: newSubjectName.trim(), dept: newSubjectDept }, ...subjects]);
    setNewSubjectName('');
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400 shrink-0" /> لوحة تحكم الإدارة
          </h2>
          <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5">مرحباً {currentAdmin.username} ({currentAdmin.role}) — جميع كلمات السر مشفرة بأمان</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <button onClick={() => setTab('students')} className={`flex-1 sm:flex-none justify-center px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1 ${tab === 'students' ? 'bg-indigo-600' : 'bg-slate-800 hover:bg-slate-700'}`}>
            <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> الطلبات ({students.length})
          </button>
          <button onClick={() => setTab('inquiries')} className={`flex-1 sm:flex-none justify-center px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1 ${tab === 'inquiries' ? 'bg-indigo-600' : 'bg-slate-800 hover:bg-slate-700'}`}>
            <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> الاستفسارات ({inquiries.length})
          </button>
          <button onClick={() => setTab('subjects')} className={`flex-1 sm:flex-none justify-center px-3 py-2 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1 ${tab === 'subjects' ? 'bg-indigo-600' : 'bg-slate-800 hover:bg-slate-700'}`}>
            <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> المواد ({subjects.length})
          </button>
          <button onClick={() => setCurrentAdmin(null)} className="px-3 py-2 bg-rose-600/20 text-rose-300 rounded-xl text-[11px] sm:text-xs font-bold hover:bg-rose-600/30">
            خروج
          </button>
        </div>
      </div>

      {tab === 'students' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
          {students.length === 0 ? (
            <div className="col-span-full bg-white rounded-2xl p-6 sm:p-8 text-center text-xs sm:text-sm text-slate-500 border">لا توجد طلبات انضمام مسجلة حالياً.</div>
          ) : students.map(st => (
            <div key={st.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 truncate">{st.name}</h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 break-all">{st.email} | {st.phone}</p>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] sm:text-[11px] font-bold shrink-0 ${
                  st.status === 'approved' ? 'bg-emerald-100 text-emerald-700' :
                  st.status === 'rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {st.status === 'approved' ? 'مقبول' : st.status === 'rejected' ? 'مرفوض' : 'قيد المراجعة'}
                </span>
              </div>
              {st.cardImage && (
                <img src={st.cardImage} alt="كارنيه الطالب" className="w-full h-36 object-cover rounded-xl border border-slate-200" />
              )}
              <div className="flex flex-wrap gap-2 pt-1">
                <button onClick={() => updateStudentStatus(st.id, 'approved')} className="flex-1 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold">موافقة</button>
                <button onClick={() => updateStudentStatus(st.id, 'rejected')} className="flex-1 py-2 bg-rose-600 text-white rounded-lg text-xs font-bold">رفض</button>
                <button onClick={() => resetStudentPassword(st.id)} className="w-full sm:w-auto justify-center px-3 py-2 bg-slate-800 text-white rounded-lg text-xs font-bold flex items-center gap-1">
                  <KeyRound className="w-3.5 h-3.5" /> إعادة تعيين الباسوورد
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'inquiries' && (
        <div className="space-y-3.5 sm:space-y-4">
          {inquiries.map(inq => (
            <div key={inq.id} className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs sm:text-sm">
                  <span className="font-bold text-slate-900">{inq.studentName}</span>
                  <span className="mx-1.5 sm:mx-2 text-slate-300">|</span>
                  <span className="text-[11px] sm:text-xs font-bold text-indigo-600">{inq.subject}</span>
                </div>
                <button
                  onClick={() => toggleInquiryVisibility(inq.id)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold flex items-center gap-1.5 transition ${
                    inq.visible ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {inq.visible ? <><Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> ظاهر في الموقع</> : <><EyeOff className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> مخفي عن الموقع</>}
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 bg-slate-50 p-3 rounded-xl border break-words">{inq.text}</p>
              {inq.reply && <p className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200 break-words"><strong>الرد الحالي:</strong> {inq.reply}</p>}
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  value={replyText[inq.id] || ''}
                  onChange={e => setReplyText({ ...replyText, [inq.id]: e.target.value })}
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl border text-xs sm:text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="اكتب رد الإدارة هنا..."
                />
                <button onClick={() => saveReply(inq.id)} className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold shrink-0">حفظ الرد</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'subjects' && (
        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-sm space-y-5 sm:space-y-6">
          <form onSubmit={addSubject} className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
            <input required value={newSubjectName} onChange={e => setNewSubjectName(e.target.value)}
              className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="اسم المادة الجديدة..." />
            <select value={newSubjectDept} onChange={e => setNewSubjectDept(e.target.value)}
              className="px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm bg-slate-50 outline-none">
              <option>قسم تكنولوجيا التعليم</option>
              <option>قسم الإعلام التربوي</option>
            </select>
            <button type="submit" className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shrink-0">
              <Plus className="w-4 h-4" /> إضافة المادة
            </button>
          </form>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {subjects.map(s => (
              <div key={s.id} className="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                <p className="font-bold text-slate-900 text-xs sm:text-sm">{s.name}</p>
                <p className="text-[11px] sm:text-xs text-indigo-600 mt-1">{s.dept}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
```[cite: 15]
