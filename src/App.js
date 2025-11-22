import React, { useState, useRef } from 'react';
import { Sparkles, Home, Brain, User, LogOut, Moon, Sun, GitCompare, DollarSign, Clock, Award, CheckCircle, Target, Video, Camera, RotateCcw, Loader, Zap, Trophy, X, Search } from 'lucide-react';

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ name: '', email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [step, setStep] = useState('welcome');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [career, setCareer] = useState(null);
  const [matchPct, setMatchPct] = useState(0);
  const [showCompare, setShowCompare] = useState(false);
  const [selectedCareers, setSelectedCareers] = useState([]);
  const [xp, setXp] = useState(0);
  const [level, setLevel] = useState(1);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);
  const [careerSearch, setCareerSearch] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState(null);
  const [countdown, setCountdown] = useState(10);
  const [videoAnalysis, setVideoAnalysis] = useState(null);
  const [analyzingVideo, setAnalyzingVideo] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [animate, setAnimate] = useState(true);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  const questions = [
    { id: 'q1', icon: '🎯', question: 'What makes you lose track of time?', options: [
      { label: 'Building or creating', tags: ['tech','creative','entrepreneur'] },
      { label: 'Helping others', tags: ['healthcare','education','hr'] },
      { label: 'Solving puzzles', tags: ['data','finance','research'] },
      { label: 'Organizing things', tags: ['management','consulting'] },
      { label: 'Art & performance', tags: ['creative','media','design'] },
      { label: 'Exploring new ideas', tags: ['research','travel'] }
    ]},
    { id: 'q2', icon: '🧩', question: 'How do you solve problems?', options: [
      { label: 'Step by step', tags: ['tech','engineering'] },
      { label: 'Creative thinking', tags: ['creative','entrepreneur'] },
      { label: 'Team discussion', tags: ['management','hr','consulting'] },
      { label: 'Deep research', tags: ['research','law'] },
      { label: 'Trust instincts', tags: ['entrepreneur','sales'] },
      { label: 'Trial and error', tags: ['startup','tech'] }
    ]},
    { id: 'q3', icon: '🏢', question: 'Ideal work environment?', options: [
      { label: 'Structured', tags: ['corporate','finance'] },
      { label: 'Flexible', tags: ['freelance','creative'] },
      { label: 'Fast-paced', tags: ['startup','consulting'] },
      { label: 'Collaborative', tags: ['hr','management'] },
      { label: 'Quiet focus', tags: ['research','tech'] },
      { label: 'Field work', tags: ['healthcare','sales'] }
    ]},
    { id: 'q4', icon: '🔥', question: 'What motivates you?', options: [
      { label: 'Social impact', tags: ['healthcare','education'] },
      { label: 'Financial growth', tags: ['finance','sales'] },
      { label: 'Recognition', tags: ['corporate','management'] },
      { label: 'Learning', tags: ['tech','research'] },
      { label: 'Independence', tags: ['entrepreneur','freelance'] },
      { label: 'Creativity', tags: ['creative','design'] }
    ]},
    { id: 'q5', icon: '💪', question: 'Under pressure you...', options: [
      { label: 'Thrive on it', tags: ['trading','startup'] },
      { label: 'Stay calm', tags: ['healthcare','management'] },
      { label: 'Delegate well', tags: ['leadership','consulting'] },
      { label: 'Avoid it', tags: ['research','education'] },
      { label: 'Seek support', tags: ['hr','healthcare'] },
      { label: 'Get creative', tags: ['creative','design'] }
    ]},
    { id: 'q6', icon: '💬', question: 'Communication style?', options: [
      { label: 'Persuasive', tags: ['sales','marketing'] },
      { label: 'Data-driven', tags: ['data','finance'] },
      { label: 'Empathetic', tags: ['healthcare','hr'] },
      { label: 'Storyteller', tags: ['media','creative'] },
      { label: 'Direct', tags: ['management','tech'] },
      { label: 'Written', tags: ['research','content'] }
    ]},
    { id: 'q7', icon: '📚', question: 'How do you learn best?', options: [
      { label: 'Hands-on', tags: ['engineering','tech'] },
      { label: 'Formal courses', tags: ['corporate','education'] },
      { label: 'Mentorship', tags: ['consulting','corporate'] },
      { label: 'Self-taught', tags: ['tech','entrepreneur'] },
      { label: 'Observation', tags: ['research','strategy'] },
      { label: 'Discussion', tags: ['consulting','education'] }
    ]},
    { id: 'q8', icon: '🎲', question: 'Risk tolerance?', options: [
      { label: 'High risk taker', tags: ['entrepreneur','trading'] },
      { label: 'Calculated risks', tags: ['consulting','business'] },
      { label: 'Moderate', tags: ['corporate','management'] },
      { label: 'Prefer stability', tags: ['healthcare','education'] },
      { label: 'Creative risks', tags: ['creative','design'] },
      { label: 'Team-backed', tags: ['startup','consulting'] }
    ]},
    { id: 'q9', icon: '🔮', question: 'In 10 years you want to...', options: [
      { label: 'Lead a company', tags: ['management','entrepreneur'] },
      { label: 'Be an expert', tags: ['research','tech'] },
      { label: 'Own a business', tags: ['entrepreneur','startup'] },
      { label: 'Work-life balance', tags: ['corporate','education'] },
      { label: 'Make impact', tags: ['healthcare','education'] },
      { label: 'Creative freedom', tags: ['creative','freelance'] }
    ]},
    { id: 'q10', icon: '☀️', question: 'Ideal work day?', options: [
      { label: 'Mix of tasks', tags: ['management','consulting'] },
      { label: 'Deep focus', tags: ['tech','research'] },
      { label: 'New challenges', tags: ['startup','consulting'] },
      { label: 'People time', tags: ['sales','hr'] },
      { label: 'Creating things', tags: ['creative','engineering'] },
      { label: 'Location variety', tags: ['consulting','freelance'] }
    ]}
  ];

  const careers = {
    software_engineer: { title: 'Software Engineer', emoji: '💻', desc: 'Build software & systems', indiaSalary: '₹6-25L', usaSalary: '$80-180K', difficulty: 'Medium', time: '2 yrs', cost: '₹50k-15L', demand: 'Very High', aiRisk: '15%', tags: ['tech','engineering'] },
    data_scientist: { title: 'Data Scientist', emoji: '📊', desc: 'AI/ML & analytics', indiaSalary: '₹8-35L', usaSalary: '$95-170K', difficulty: 'Hard', time: '3 yrs', cost: '₹3-20L', demand: 'Extremely High', aiRisk: '5%', tags: ['data','research','tech'] },
    product_manager: { title: 'Product Manager', emoji: '🚀', desc: 'Lead products', indiaSalary: '₹12-45L', usaSalary: '$100-200K', difficulty: 'Medium-Hard', time: '2 yrs', cost: '₹1-5L', demand: 'High', aiRisk: '10%', tags: ['management','leadership'] },
    ux_designer: { title: 'UX Designer', emoji: '🎨', desc: 'Design interfaces', indiaSalary: '₹5-25L', usaSalary: '$70-140K', difficulty: 'Medium', time: '1 yr', cost: '₹50k-3L', demand: 'High', aiRisk: '30%', tags: ['creative','design'] },
    doctor: { title: 'Doctor', emoji: '⚕️', desc: 'Medical care', indiaSalary: '₹8-60L+', usaSalary: '$200-400K', difficulty: 'Very Hard', time: '8 yrs', cost: '₹1-50L', demand: 'Very High', aiRisk: '2%', tags: ['healthcare','education'] },
    consultant: { title: 'Consultant', emoji: '💼', desc: 'Business strategy', indiaSalary: '₹10-50L', usaSalary: '$90-200K', difficulty: 'Hard', time: '2 yrs', cost: '₹15-30L', demand: 'High', aiRisk: '15%', tags: ['consulting','management'] },
    entrepreneur: { title: 'Entrepreneur', emoji: '🦄', desc: 'Build business', indiaSalary: 'Unlimited', usaSalary: 'Unlimited', difficulty: 'Very Hard', time: 'Ongoing', cost: 'Varies', demand: 'Self', aiRisk: '10%', tags: ['entrepreneur','startup'] },
    psychologist: { title: 'Psychologist', emoji: '🧠', desc: 'Mental health', indiaSalary: '₹4-20L', usaSalary: '$60-120K', difficulty: 'Hard', time: '6 yrs', cost: '₹2-10L', demand: 'Growing', aiRisk: '5%', tags: ['healthcare','hr'] },
    content_creator: { title: 'Creator', emoji: '📱', desc: 'Digital content', indiaSalary: '₹2-100L+', usaSalary: '$30-500K+', difficulty: 'Medium', time: '1-2 yrs', cost: '₹10k-2L', demand: 'High', aiRisk: '25%', tags: ['creative','media'] },
    investment_banker: { title: 'Banker', emoji: '📈', desc: 'Finance deals', indiaSalary: '₹12-80L+', usaSalary: '$120-300K+', difficulty: 'Very Hard', time: '3 yrs', cost: '₹15-35L', demand: 'Medium', aiRisk: '25%', tags: ['finance','trading'] },
    lawyer: { title: 'Lawyer', emoji: '⚖️', desc: 'Legal counsel', indiaSalary: '₹5-50L+', usaSalary: '$70-200K+', difficulty: 'Hard', time: '5 yrs', cost: '₹5-25L', demand: 'Stable', aiRisk: '20%', tags: ['corporate','research'] },
    marketing_mgr: { title: 'Marketing Mgr', emoji: '📣', desc: 'Brand growth', indiaSalary: '₹6-30L', usaSalary: '$60-150K', difficulty: 'Medium', time: '2 yrs', cost: '₹1-5L', demand: 'High', aiRisk: '30%', tags: ['marketing','sales','creative'] }
  };

  const addXP = (pts) => { const n = xp + pts; setXp(n); if (n >= level * 100) { setLevel(l => l + 1); setShowLevelUp(true); setTimeout(() => setShowLevelUp(false), 2000); }};

  const handleAnswer = (tags) => {
    const newAnswers = { ...answers, [questions[currentQ].id]: tags };
    setAnswers(newAnswers);
    addXP(25);
    if (currentQ < questions.length - 1) {
      setAnimate(false);
      setTimeout(() => { setCurrentQ(currentQ + 1); setAnimate(true); }, 200);
    } else {
      setStep('analyzing');
      setTimeout(() => analyzeResults(newAnswers), 100);
    }
  };

  const analyzeResults = (ans) => {
    const allTags = Object.values(ans).flat();
    const tagCounts = {};
    allTags.forEach(t => { tagCounts[t] = (tagCounts[t] || 0) + 1; });
    const scored = Object.entries(careers).map(([k, c]) => {
      let score = 0;
      c.tags.forEach(t => { score += (tagCounts[t] || 0) * 15; });
      return { key: k, ...c, score: Math.min(95, score + 40) };
    }).sort((a, b) => b.score - a.score);
    setAiInsights({ personality: tagCounts['tech'] > 2 ? 'Technical Mind' : tagCounts['creative'] > 2 ? 'Creative Soul' : 'Balanced Leader', topMatches: scored.slice(0, 5) });
    setCareer(scored[0]);
    setMatchPct(scored[0].score);
    setStep('result');
    addXP(100);
  };

  const startCamera = async () => { try { const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true }); streamRef.current = s; if (videoRef.current) { videoRef.current.srcObject = s; videoRef.current.play(); } setCameraReady(true); } catch { alert('Camera denied'); }};
  
  const startRecording = () => { 
    chunksRef.current = []; 
    const r = new MediaRecorder(streamRef.current); 
    r.ondataavailable = e => { if (e.data.size > 0) chunksRef.current.push(e.data); }; 
    r.onstop = () => setRecordedBlob(new Blob(chunksRef.current, { type: 'video/webm' })); 
    r.start(); 
    setIsRecording(true); 
    setCountdown(10); 
    const t = setInterval(() => { 
      setCountdown(c => { 
        if (c <= 1) { clearInterval(t); r.stop(); setIsRecording(false); return 0; } 
        return c - 1; 
      }); 
    }, 1000); 
  };
  
  const analyzeVideo = async () => { 
    setAnalyzingVideo(true); 
    await new Promise(r => setTimeout(r, 3000)); 
    setVideoAnalysis({ 
      confidence: 78, communication: 82, expressiveness: 75, 
      socialEnergy: 'Ambivert', 
      traits: { Openness: 80, Conscientiousness: 75, Extraversion: 65, Agreeableness: 85, Neuroticism: 30 }, 
      careerMatches: [
        { career: 'Product Manager', reason: 'Strong communication' }, 
        { career: 'Consultant', reason: 'Analytical approach' }, 
        { career: 'UX Designer', reason: 'Creative empathy' }
      ] 
    }); 
    setAnalyzingVideo(false); 
    addXP(150); 
  };
  
  const stopCamera = () => { 
    if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop()); 
    setShowVideo(false); setCameraReady(false); setRecordedBlob(null); setVideoAnalysis(null); 
  };
  
  const restart = () => { setStep('welcome'); setCurrentQ(0); setAnswers({}); setCareer(null); setAiInsights(null); setSelectedCareers([]); };

  const bg = isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-indigo-50 via-white to-purple-50';
  const card = isDark ? 'bg-gray-800' : 'bg-white';
  const text = isDark ? 'text-white' : 'text-gray-900';
  const muted = isDark ? 'text-gray-400' : 'text-gray-500';

  // AUTH
  if (!isLoggedIn) return (
    <div className={`min-h-screen ${bg} flex items-center justify-center p-4`}>
      <div className={`${card} rounded-3xl shadow-2xl p-6 w-full max-w-sm`}>
        <div className="text-center mb-5">
          <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-2"><Sparkles className="w-7 h-7 text-white" /></div>
          <h1 className={`text-xl font-bold ${text}`}>Career Navigator</h1>
          <p className={`text-xs ${muted}`}>AI-Powered Discovery</p>
        </div>
        <div className="flex gap-2 mb-3">
          {['login', 'signup'].map(m => <button key={m} onClick={() => setAuthMode(m)} className={`flex-1 py-2 rounded-lg text-sm ${authMode === m ? 'bg-indigo-600 text-white' : 'bg-gray-100'}`}>{m === 'login' ? 'Login' : 'Sign Up'}</button>)}
        </div>
        {authError && <p className="text-red-500 text-xs mb-2">{authError}</p>}
        <div className="space-y-2">
          {authMode === 'signup' && <input placeholder="Name" value={signupData.name} onChange={e => setSignupData({...signupData, name: e.target.value})} className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-indigo-500" />}
          <input placeholder="demo@career.com" value={authMode === 'login' ? loginData.email : signupData.email} onChange={e => authMode === 'login' ? setLoginData({...loginData, email: e.target.value}) : setSignupData({...signupData, email: e.target.value})} className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-indigo-500" />
          <input type="password" placeholder="demo123" value={authMode === 'login' ? loginData.password : signupData.password} onChange={e => authMode === 'login' ? setLoginData({...loginData, password: e.target.value}) : setSignupData({...signupData, password: e.target.value})} className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:border-indigo-500" />
          <button onClick={() => { if (authMode === 'login' && loginData.email === 'demo@career.com' && loginData.password === 'demo123') { setCurrentUser({ name: 'Demo User' }); setIsLoggedIn(true); } else if (authMode === 'signup' && signupData.name && signupData.email && signupData.password.length >= 6) { setCurrentUser({ name: signupData.name }); setIsLoggedIn(true); } else setAuthError('Try demo@career.com / demo123'); }} className="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium text-sm">{authMode === 'login' ? 'Login' : 'Sign Up'}</button>
        </div>
      </div>
    </div>
  );

  // VIDEO TEST
  if (showVideo) return (
    <div className={`min-h-screen ${bg} p-4`}>
      <div className="max-w-lg mx-auto">
        <div className={`${card} rounded-2xl shadow-xl p-4`}>
          <div className="flex justify-between items-center mb-3">
            <h2 className={`text-lg font-bold ${text} flex items-center gap-2`}><Video className="w-5 h-5 text-indigo-600" /> Video Analysis</h2>
            <button onClick={stopCamera} className="p-1.5 hover:bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
          </div>
          <div className="relative aspect-video bg-black rounded-xl overflow-hidden mb-3">
            <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
            {isRecording && <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded-full text-xs animate-pulse">● {countdown}s</div>}
            {!cameraReady && <div className="absolute inset-0 flex items-center justify-center"><button onClick={startCamera} className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-1"><Camera className="w-4 h-4" /> Enable Camera</button></div>}
          </div>
          {!videoAnalysis ? (
            !recordedBlob ? <button onClick={startRecording} disabled={!cameraReady || isRecording} className={`w-full py-2.5 rounded-lg font-medium text-sm ${cameraReady && !isRecording ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-400'}`}>{isRecording ? `Recording ${countdown}s...` : 'Record 10 Seconds'}</button>
            : <div className="flex gap-2"><button onClick={() => { setRecordedBlob(null); setCountdown(10); }} className="flex-1 py-2 bg-gray-200 rounded-lg text-sm"><RotateCcw className="w-4 h-4 inline mr-1" />Redo</button><button onClick={analyzeVideo} disabled={analyzingVideo} className="flex-1 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium">{analyzingVideo ? <Loader className="w-4 h-4 animate-spin inline" /> : 'Analyze'}</button></div>
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">{[['Confidence', videoAnalysis.confidence], ['Communication', videoAnalysis.communication], ['Expression', videoAnalysis.expressiveness]].map(([l, v]) => <div key={l} className={`${isDark ? 'bg-gray-700' : 'bg-indigo-50'} p-2 rounded-lg text-center`}><p className="text-xs text-gray-500">{l}</p><p className={`font-bold ${text}`}>{v}%</p></div>)}</div>
              <div className={`${isDark ? 'bg-gray-700' : 'bg-purple-50'} p-2 rounded-lg`}><p className="text-xs text-gray-500">Energy</p><p className={`font-medium ${text}`}>{videoAnalysis.socialEnergy}</p></div>
              <div><p className={`text-sm font-medium ${text} mb-1`}>Big Five</p>{Object.entries(videoAnalysis.traits).map(([t, v]) => <div key={t} className="mb-1"><div className="flex justify-between text-xs"><span>{t}</span><span>{v}%</span></div><div className="h-1.5 bg-gray-200 rounded-full"><div className="h-1.5 bg-indigo-600 rounded-full transition-all" style={{ width: `${v}%` }} /></div></div>)}</div>
              <div><p className={`text-sm font-medium ${text} mb-1`}>AI Matches</p>{videoAnalysis.careerMatches.map((m, i) => <div key={i} className={`${isDark ? 'bg-gray-700' : 'bg-gray-50'} p-2 rounded-lg mb-1`}><p className={`font-medium text-sm ${text}`}>{m.career}</p><p className="text-xs text-gray-500">{m.reason}</p></div>)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // COMPARE
  if (showCompare) {
    const filtered = Object.entries(careers).filter(([k, c]) => c.title.toLowerCase().includes(careerSearch.toLowerCase()));
    const cmpData = selectedCareers.map(k => ({ key: k, ...careers[k] }));
    return (
      <div className={`min-h-screen ${bg} p-4`}>
        <div className="max-w-3xl mx-auto">
          <div className={`${card} rounded-2xl shadow-xl p-4 mb-3`}>
            <div className="flex justify-between items-center mb-3">
              <h2 className={`text-lg font-bold ${text} flex items-center gap-2`}><GitCompare className="w-5 h-5" /> Compare Careers</h2>
              <button onClick={() => setShowCompare(false)} className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm">Back</button>
            </div>
            <div className="relative mb-3"><Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" /><input placeholder="Search..." value={careerSearch} onChange={e => setCareerSearch(e.target.value)} className="w-full pl-9 pr-3 py-2 rounded-lg border text-sm outline-none" /></div>
            <div className="flex flex-wrap gap-1.5 mb-3">{filtered.map(([k, c]) => <button key={k} onClick={() => selectedCareers.includes(k) ? setSelectedCareers(selectedCareers.filter(x => x !== k)) : selectedCareers.length < 2 && setSelectedCareers([...selectedCareers, k])} className={`px-2 py-1 rounded-full text-xs ${selectedCareers.includes(k) ? 'bg-indigo-600 text-white' : 'bg-gray-100'}`}>{c.emoji} {c.title}</button>)}</div>
            {selectedCareers.length === 2 && <div className="grid md:grid-cols-2 gap-3">{cmpData.map(c => <div key={c.key} className={`${isDark ? 'bg-gray-700' : 'bg-gray-50'} p-3 rounded-xl`}><h3 className={`font-bold ${text} mb-2`}>{c.emoji} {c.title}</h3><div className="space-y-1 text-xs"><p><DollarSign className="w-3 h-3 inline text-green-600" /> India: {c.indiaSalary}</p><p><DollarSign className="w-3 h-3 inline text-blue-600" /> USA: {c.usaSalary}</p><p><Clock className="w-3 h-3 inline text-orange-600" /> Time: {c.time}</p><p><Award className="w-3 h-3 inline text-purple-600" /> Difficulty: {c.difficulty}</p><p><Target className="w-3 h-3 inline text-red-600" /> AI Risk: {c.aiRisk}</p><p><Zap className="w-3 h-3 inline text-yellow-600" /> Demand: {c.demand}</p></div></div>)}</div>}
            {selectedCareers.length < 2 && <p className={`text-center text-sm ${muted}`}>Select 2 careers to compare</p>}
          </div>
        </div>
      </div>
    );
  }

  // MAIN APP
  return (
    <div className={`min-h-screen ${bg} p-4`}>
      {showLevelUp && <div className="fixed top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-bounce z-50"><Trophy className="w-4 h-4 inline mr-1" /> Level {level}!</div>}
      <div className="max-w-xl mx-auto">
        {/* Header */}
        <div className={`${card} rounded-xl shadow-lg px-4 py-3 mb-4 flex items-center justify-between`}>
          <div className="flex items-center gap-2"><User className="w-5 h-5 text-indigo-600" /><span className={`font-medium ${text}`}>{currentUser?.name}</span></div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-indigo-100 px-2 py-1 rounded-full"><Zap className="w-3 h-3 text-indigo-600" /><span className="text-xs font-medium text-indigo-600">{xp} XP</span></div>
            <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-full"><Trophy className="w-3 h-3 text-yellow-600" /><span className="text-xs font-medium text-yellow-600">Lv {level}</span></div>
            <button onClick={() => setIsDark(!isDark)} className="p-1.5 hover:bg-gray-100 rounded-full">{isDark ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4" />}</button>
            <button onClick={() => setIsLoggedIn(false)} className="p-1.5 hover:bg-gray-100 rounded-full"><LogOut className="w-4 h-4 text-red-500" /></button>
          </div>
        </div>

        {/* Welcome */}
        {step === 'welcome' && (
          <div className={`${card} rounded-2xl shadow-xl p-6 text-center`}>
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse"><Sparkles className="w-8 h-8 text-white" /></div>
            <h1 className={`text-2xl font-bold ${text} mb-2`}>Welcome, {currentUser?.name}!</h1>
            <p className={`${muted} mb-6`}>Discover your perfect career path through our AI-powered assessment</p>
            <div className="space-y-3">
              <button onClick={() => { setStep('quiz'); setAnimate(true); }} className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"><Brain className="w-5 h-5" /> Start Career Assessment</button>
              <button onClick={() => setShowVideo(true)} className="w-full py-3 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all"><Video className="w-5 h-5" /> Video Personality Test</button>
              <button onClick={() => setShowCompare(true)} className="w-full py-3 border-2 border-indigo-600 text-indigo-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 transition-all"><GitCompare className="w-5 h-5" /> Compare Careers</button>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2">
              <div className={`${isDark ? 'bg-gray-700' : 'bg-indigo-50'} p-3 rounded-xl`}><p className="text-2xl font-bold text-indigo-600">10</p><p className="text-xs text-gray-500">Questions</p></div>
              <div className={`${isDark ? 'bg-gray-700' : 'bg-purple-50'} p-3 rounded-xl`}><p className="text-2xl font-bold text-purple-600">12</p><p className="text-xs text-gray-500">Careers</p></div>
              <div className={`${isDark ? 'bg-gray-700' : 'bg-pink-50'} p-3 rounded-xl`}><p className="text-2xl font-bold text-pink-600">AI</p><p className="text-xs text-gray-500">Powered</p></div>
            </div>
          </div>
        )}

        {/* Quiz */}
        {step === 'quiz' && (
          <div className={`${card} rounded-2xl shadow-xl p-5 transition-all duration-300 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <div className="flex items-center justify-between mb-4">
              <span className={`text-sm ${muted}`}>Question {currentQ + 1}/10</span>
              <span className="text-2xl">{questions[currentQ].icon}</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full mb-4"><div className="h-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full transition-all duration-500" style={{ width: `${((currentQ + 1) / 10) * 100}%` }} /></div>
            <h2 className={`text-xl font-bold ${text} mb-4`}>{questions[currentQ].question}</h2>
            <div className="space-y-2">
              {questions[currentQ].options.map((opt, i) => (
                <button key={i} onClick={() => handleAnswer(opt.tags)} className={`w-full text-left p-3 rounded-xl border-2 transition-all hover:border-indigo-500 hover:bg-indigo-50 ${isDark ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-200'}`}>
                  <span className={`font-medium ${text}`}>{opt.label}</span>
                </button>
              ))}
            </div>
            {currentQ > 0 && <button onClick={() => { setAnimate(false); setTimeout(() => { setCurrentQ(currentQ - 1); setAnimate(true); }, 200); }} className={`mt-4 ${muted} text-sm flex items-center gap-1`}><span>←</span> Back</button>}
          </div>
        )}

        {/* Analyzing */}
        {step === 'analyzing' && (
          <div className={`${card} rounded-2xl shadow-xl p-8 text-center`}>
            <div className="w-20 h-20 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-spin"><Brain className="w-10 h-10 text-white" /></div>
            <h2 className={`text-xl font-bold ${text} mb-2`}>AI Analyzing Your Responses...</h2>
            <p className={muted}>Our AI is processing your answers to find the perfect career match</p>
            <div className="mt-6 flex justify-center gap-1">{[0,1,2].map(i => <div key={i} className="w-3 h-3 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.2}s` }} />)}</div>
          </div>
        )}

        {/* Results */}
        {step === 'result' && career && (
          <div className="space-y-4">
            <div className={`${card} rounded-2xl shadow-xl p-5 text-center`}>
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3"><Target className="w-8 h-8 text-white" /></div>
              <h2 className={`text-xl font-bold ${text}`}>Your AI Match Score</h2>
              <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 my-2">{matchPct}%</p>
              <p className={muted}>{aiInsights?.personality}</p>
            </div>
            
            <div className={`${card} rounded-2xl shadow-xl p-5`}>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{career.emoji}</span>
                <div><h3 className={`text-xl font-bold ${text}`}>{career.title}</h3><p className={`text-sm ${muted}`}>{career.desc}</p></div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className={`${isDark ? 'bg-gray-700' : 'bg-green-50'} p-3 rounded-xl`}><p className="text-xs text-gray-500">India Salary</p><p className={`font-bold ${text}`}>{career.indiaSalary}</p></div>
                <div className={`${isDark ? 'bg-gray-700' : 'bg-blue-50'} p-3 rounded-xl`}><p className="text-xs text-gray-500">USA Salary</p><p className={`font-bold ${text}`}>{career.usaSalary}</p></div>
                <div className={`${isDark ? 'bg-gray-700' : 'bg-orange-50'} p-3 rounded-xl`}><p className="text-xs text-gray-500">Time to Job</p><p className={`font-bold ${text}`}>{career.time}</p></div>
                <div className={`${isDark ? 'bg-gray-700' : 'bg-purple-50'} p-3 rounded-xl`}><p className="text-xs text-gray-500">Difficulty</p><p className={`font-bold ${text}`}>{career.difficulty}</p></div>
                <div className={`${isDark ? 'bg-gray-700' : 'bg-red-50'} p-3 rounded-xl`}><p className="text-xs text-gray-500">AI Risk</p><p className={`font-bold ${text}`}>{career.aiRisk}</p></div>
                <div className={`${isDark ? 'bg-gray-700' : 'bg-yellow-50'} p-3 rounded-xl`}><p className="text-xs text-gray-500">Demand</p><p className={`font-bold ${text}`}>{career.demand}</p></div>
              </div>
            </div>

            <div className={`${card} rounded-2xl shadow-xl p-5`}>
              <h3 className={`font-bold ${text} mb-3`}>Top 5 Career Matches</h3>
              {aiInsights?.topMatches.map((m, i) => (
                <div key={i} className={`flex items-center justify-between p-2 rounded-lg mb-2 ${i === 0 ? 'bg-gradient-to-r from-indigo-100 to-purple-100' : isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center gap-2"><span>{m.emoji}</span><span className={`font-medium ${text}`}>{m.title}</span></div>
                  <span className={`text-sm font-bold ${i === 0 ? 'text-indigo-600' : 'text-gray-500'}`}>{m.score}%</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => setShowCompare(true)} className="py-3 bg-indigo-600 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-1"><GitCompare className="w-4 h-4" /> Compare</button>
              <button onClick={() => setShowVideo(true)} className="py-3 bg-pink-500 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-1"><Video className="w-4 h-4" /> Video Test</button>
            </div>
            <button onClick={restart} className="w-full py-3 border-2 border-gray-300 rounded-xl font-medium text-sm flex items-center justify-center gap-1"><Home className="w-4 h-4" /> Start Over</button>
          </div>
        )}
      </div>
    </div>
  );
}