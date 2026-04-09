import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { 
  LayoutDashboard, 
  Activity, 
  ClipboardList, 
  Calendar, 
  MessageSquare, 
  Video, 
  Bell, 
  LogOut,
  ChevronRight,
  TrendingUp,
  Scale,
  UserCircle,
  XCircle,
  CheckCircle2,
  Clock,
  PlusCircle,
  Flame,
  Heart
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

// --- SUB-COMPONENTS ---

const HealthProtocol = ({ recentPrediction }) => {
  const isHighRisk = recentPrediction?.prediction_result.pcod_risk === 'High' || recentPrediction?.prediction_result.thyroid_risk === 'High';

  const protocols = {
    high: {
      diet: [
        { title: "Metabolic Support", items: ["Complex carbohydrates (Oats, Quinoa)", "Anti-inflammatory fats (Avocado, Omega-3)", "High fiber intake (25g+ daily)"] },
        { title: "Hormonal Balance", items: ["Cruciferous vegetables (Broccoli, Cauliflower)", "Spearmint tea (twice daily)", "Gluten-free/Dairy-limiting options"] }
      ],
      exercise: [
        { title: "Low Intensity Steady State", desc: "45 mins of brisk walking or swimming to manage cortisol." },
        { title: "Hormonal Yoga", desc: "Butterfly pose, Cobra pose, and Child's pose for 15 mins." },
        { title: "Strength Training", desc: "Bodyweight squats and lunges (3 times a week)." }
      ]
    },
    normal: {
      diet: [
        { title: "General Wellness", items: ["Balanced macronutrients (40/30/30)", "Seasonal whole fruits", "Adequate hydration (2-3L water)"] },
        { title: "Energy Maintenance", items: ["Lean protein sources", "Healthy snacks (Nuts, Seeds)", "Limit processed sugars"] }
      ],
      exercise: [
        { title: "Active Lifestyle", desc: "150 mins of moderate aerobic activity weekly." },
        { title: "Muscle Conditioning", desc: "Full-body strength training 2 days a week." },
        { title: "Flexibility", desc: "Daily stretching routine for 10 mins." }
      ]
    }
  };

  const current = isHighRisk ? protocols.high : protocols.normal;

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Personalized Health Protocol</h2>
          <p className="text-slate-500 mt-2">Based on your latest Clinical Risk Assessment: <span className={`font-bold ${isHighRisk ? 'text-rose-500' : 'text-emerald-500'}`}>{isHighRisk ? 'High Risk Management' : 'Maintenance Mode'}</span></p>
        </div>
        <div className={`px-6 py-3 rounded-2xl flex items-center space-x-3 ${isHighRisk ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100'}`}>
          <Heart className="w-5 h-5 flex-shrink-0" />
          <span className="text-sm font-bold uppercase tracking-wider">{isHighRisk ? 'Hormonal Focus' : 'Wellness Guard'}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Diet Section */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center">
            <ClipboardList className="w-6 h-6 mr-3 text-primary-600" />
            Nutritional Strategy
          </h3>
          <div className="grid gap-6">
            {current.diet.map((section, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <h4 className="font-bold text-lg mb-4 text-primary-600">{section.title}</h4>
                <ul className="space-y-3">
                  {section.items.map((item, jndex) => (
                    <li key={jndex} className="flex items-start space-x-3 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Exercise Section */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-800 flex items-center">
            <Flame className="w-6 h-6 mr-3 text-orange-500" />
            Activity & Exercise
          </h3>
          <div className="space-y-4">
            {current.exercise.map((ex, idx) => (
              <div key={idx} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm flex items-center space-x-6">
                <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 shrink-0">
                  <Activity className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{ex.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{ex.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-8 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <Heart className="w-24 h-24" />
            </div>
            <h4 className="font-bold mb-2">Trainer Tip</h4>
            <p className="text-xs text-slate-400 leading-relaxed italic">"Consistency over intensity. For hormonal health, avoiding extreme stress during exercise is key. Listen to your body's signals."</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const RiskAnalysis = ({ user, fetchHistory }) => {
  const [formData, setFormData] = useState({
    age: '', weight: '', height: '', cycle_regularity: 0, hair_growth: 0, 
    skin_darkening: 0, weight_gain: 0, fast_food: 0, stress: 0, thyroid_symptoms: 0,
    period_pain: 0, hair_loss: 0, acne: 0, fatigue: 0, cold_sensitivity: 0, mood_swings: 0
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);
    if (isNaN(weight) || isNaN(height) || height === 0) return alert("Valid data please.");
    setLoading(true);
    try {
      const bmi = weight / ((height/100)**2);
      // Backend expects 15 features specifically mapped:
      const features = [
        parseInt(formData.age || 0), 
        bmi, 
        parseInt(formData.cycle_regularity || 0),
        parseInt(formData.hair_growth || 0), 
        parseInt(formData.skin_darkening || 0),
        parseInt(formData.weight_gain || 0), 
        parseInt(formData.fast_food || 0),
        parseInt(formData.stress || 0), 
        parseInt(formData.thyroid_symptoms || 0),
        parseInt(formData.period_pain || 0), 
        parseInt(formData.hair_loss || 0),
        parseInt(formData.acne || 0), 
        parseInt(formData.fatigue || 0),
        parseInt(formData.cold_sensitivity || 0), 
        parseInt(formData.mood_swings || 0)
      ];
      const res = await api.post('/predict', { features });
      setResult({...res.data, bmi: bmi.toFixed(1)});
      fetchHistory();
    } catch (err) {
      console.error(err);
      alert("Prediction error.");
    } finally {
      setLoading(false);
    }
  };

  const renderBinaryToggle = (label, name, description) => (
    <div className="space-y-3">
      <div>
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">{label}</label>
        {description && <p className="text-[10px] text-slate-400 mt-1 leading-tight">{description}</p>}
      </div>
      <div className="flex bg-slate-100 p-1 rounded-xl w-full">
        <button 
          type="button"
          onClick={() => setFormData({...formData, [name]: 0})}
          className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${formData[name] === 0 ? 'bg-white shadow-sm text-primary-600' : 'text-slate-500'}`}
        >
          No
        </button>
        <button 
          type="button"
          onClick={() => setFormData({...formData, [name]: 1})}
          className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg transition-all ${formData[name] === 1 ? 'bg-white shadow-sm text-primary-600' : 'text-slate-500'}`}
        >
          Yes
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto glass-card p-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Clinical Risk Assessment</h2>
          <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-semibold">15-Feature Multi-Model Diagnostic</p>
        </div>
        <div className="w-12 h-12 bg-primary-50 rounded-2xl flex items-center justify-center text-primary-600">
          <Activity className="w-6 h-6" />
        </div>
      </div>

      {result ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-8 rounded-3xl bg-slate-900 text-white text-center shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-20"><Scale className="w-12 h-12" /></div>
              <p className="text-[10px] uppercase opacity-60 font-bold mb-2">Metadata BMI</p>
              <h4 className="text-4xl font-bold tracking-tighter">{result.bmi}</h4>
            </div>
            <div className={`p-8 rounded-3xl text-white text-center shadow-2xl relative overflow-hidden ${result.pcod_risk === 'High' ? 'bg-rose-500' : 'bg-emerald-500'}`}>
              <div className="absolute top-0 right-0 p-2 opacity-20"><Activity className="w-12 h-12" /></div>
              <p className="text-[10px] uppercase opacity-60 font-bold mb-2">PCOS Propensity</p>
              <h4 className="text-4xl font-bold tracking-tighter">{result.pcod_risk}</h4>
            </div>
            <div className={`p-8 rounded-3xl text-white text-center shadow-2xl relative overflow-hidden ${result.thyroid_risk === 'High' ? 'bg-amber-600' : 'bg-emerald-500'}`}>
              <div className="absolute top-0 right-0 p-2 opacity-20"><Flame className="w-12 h-12" /></div>
              <p className="text-[10px] uppercase opacity-60 font-bold mb-2">Thyroid Stress</p>
              <h4 className="text-4xl font-bold tracking-tighter">{result.thyroid_risk}</h4>
            </div>
          </div>
          <button onClick={() => setResult(null)} className="btn-secondary w-full py-4 text-xs font-bold uppercase tracking-widest border-2">Run New AI Diagnostic</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-16">
           {/* Section 1: Biometrics */}
           <div className="p-10 rounded-3xl bg-slate-50 border border-slate-100 space-y-8">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Chronological Age</label>
                  <input type="number" required placeholder="Years" className="w-full p-4 rounded-xl border bg-white focus:ring-2 focus:ring-primary-500 outline-none text-sm font-semibold" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Current Weight</label>
                  <input type="number" required placeholder="Weight (kg)" className="w-full p-4 rounded-xl border bg-white focus:ring-2 focus:ring-primary-500 outline-none text-sm font-semibold" value={formData.weight} onChange={e => setFormData({...formData, weight: e.target.value})} />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stature Height</label>
                  <input type="number" required placeholder="Height (cm)" className="w-full p-4 rounded-xl border bg-white focus:ring-2 focus:ring-primary-500 outline-none text-sm font-semibold" value={formData.height} onChange={e => setFormData({...formData, height: e.target.value})} />
                </div>
             </div>
           </div>

           {/* Section 2: Clinical Hormonal Assessment */}
           <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-12">
              {renderBinaryToggle("Irregular Cycles", "cycle_regularity", "Periods delayed by 35+ days or missed entirely.")}
              {renderBinaryToggle("Excess Hair Growth", "hair_growth", "Coarse hair on face, chest, or back (Hirsutism).")}
              {renderBinaryToggle("Skin Darkening", "skin_darkening", "Dark/thick patches around neck or underarms.")}
              {renderBinaryToggle("Weight Gain", "weight_gain", "Difficulty losing weight in the abdominal area.")}
              {renderBinaryToggle("Thyroid Swelling", "thyroid_symptoms", "Visible or felt swelling (goiter) in the neck area.")}
              {renderBinaryToggle("Period Pain", "period_pain", "Severe cramping affecting daily activities.")}
              {renderBinaryToggle("Hair Thinning", "hair_loss", "Significant loss of hair on the scalp.")}
              {renderBinaryToggle("Adult Acne", "acne", "Persistent/cystic acne recurring after puberty.")}
              {renderBinaryToggle("Dietary Habits", "fast_food", "Frequent consumption of high-sugar/refined foods.")}
              {renderBinaryToggle("High Stress", "stress", "Persistent high cortisol or emotional pressure.")}
              {renderBinaryToggle("Chronic Fatigue", "fatigue", "Consistent low energy despite adequate sleep.")}
              {renderBinaryToggle("Cold Sensitivity", "cold_sensitivity", "Feeling cold easily or cold hands and feet.")}
              {renderBinaryToggle("Mood Flux", "mood_swings", "Intense mood shifts or sudden irritability.")}
           </div>

           <button type="submit" disabled={loading} className="w-full bg-primary-600 hover:bg-primary-700 text-white py-6 font-bold shadow-2xl shadow-primary-200 text-lg uppercase tracking-widest rounded-3xl translate-y-0 hover:-translate-y-1 active:translate-y-1 transition-all">
             {loading ? 'Synthesizing Diagnostic Factors...' : 'Run Advanced Analysis'}
           </button>
        </form>
      )}
    </div>
  );
};

const HealthAssistant = () => {
  const [messages, setMessages] = useState([{ role: 'bot', text: 'Hello! I am your AI Health Assistant. Ask me anything about PCOS or Thyroid health.' }]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setTimeout(() => {
      setMessages([...newMessages, { role: 'bot', text: 'For precise clinical advice, please consult the specialists available in the Appointments section. Irregular cycles or consistent fatigue are strong clinical indicators.' }]);
    }, 500);
  };

  return (
    <div className="max-w-3xl mx-auto h-[calc(100vh-12rem)] flex flex-col glass-card p-6 animate-in fade-in duration-500">
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-4 rounded-2xl ${m.role === 'user' ? 'bg-primary-600 text-white shadow-lg' : 'bg-slate-100 text-slate-700'}`}>
              <p className="text-sm">{m.text}</p>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="flex space-x-2">
        <input type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask Health Assistant..." className="flex-1 p-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-primary-500" />
        <button type="submit" className="btn-primary px-6">Send</button>
      </form>
    </div>
  );
};

const Overview = ({ history, user, appointments }) => {
  const recentPrediction = history[0];
  const nextAppointment = appointments.find(a => a.status === 'Accepted' && new Date(a.date) > new Date());
  
  const chartData = history.slice(0, 7).reverse().map(h => ({ name: new Date(h.timestamp).toLocaleDateString(), bmi: h.bmi }));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {nextAppointment ? (
        <div className="p-6 bg-primary-600 rounded-3xl text-white shadow-xl flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md"><Video className="w-8 h-8" /></div>
            <div>
              <p className="text-primary-100 text-xs font-bold uppercase tracking-widest mb-1">Upcoming Consultation</p>
              <h3 className="text-2xl font-bold">{new Date(nextAppointment.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</h3>
            </div>
          </div>
          <Link to={`/video/meeting-${nextAppointment.id}`} className="px-6 py-3 bg-white text-primary-600 rounded-xl font-bold hover:bg-primary-50 transition-colors shadow-lg">Join Call</Link>
        </div>
      ) : (
         <div className="p-6 bg-white border border-slate-200 rounded-3xl flex items-center justify-between text-slate-400">
            <div className="flex items-center space-x-4"><Clock className="w-6 h-6" /><span>No upcoming video sessions scheduled.</span></div>
            <Link to="/patient/appointments" className="text-primary-600 text-sm font-bold hover:underline">Book Now</Link>
         </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 bg-gradient-to-br from-white to-primary-50 border-primary-100">
          <div className="flex items-center justify-between mb-4"><div className="p-2 bg-primary-500 rounded-lg text-white"><Scale className="w-5 h-5" /></div><span className="text-xs font-semibold text-primary-600 uppercase tracking-wider">Latest BMI</span></div>
          <h3 className="text-3xl font-bold text-slate-900">{recentPrediction?.bmi || '--'}</h3>
          <p className="text-sm text-slate-500 mt-1">Status: {recentPrediction?.bmi < 25 ? 'Healthy' : 'Focus Needed'}</p>
        </div>
        <div className="glass-card p-6 bg-gradient-to-br from-white to-rose-50 border-rose-100">
          <div className="flex items-center justify-between mb-4"><div className="p-2 bg-rose-500 rounded-lg text-white"><Activity className="w-5 h-5" /></div><span className="text-xs font-semibold text-rose-600 uppercase tracking-wider">PCOS Risk</span></div>
          <h3 className="text-3xl font-bold text-slate-900">{recentPrediction?.prediction_result.pcod_risk || 'N/A'}</h3>
        </div>
        <div className="glass-card p-6 bg-gradient-to-br from-white to-amber-50 border-amber-100">
          <div className="flex items-center justify-between mb-4"><div className="p-2 bg-amber-500 rounded-lg text-white"><Flame className="w-5 h-5" /></div><span className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Thyroid Risk</span></div>
          <h3 className="text-3xl font-bold text-slate-900">{recentPrediction?.prediction_result.thyroid_risk || 'N/A'}</h3>
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Metabolic Trend</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs><linearGradient id="colorBmi" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/><stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" /><XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} /><Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none' }} />
              <Area type="monotone" dataKey="bmi" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorBmi)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const AppointmentBooking = ({ user, appointments, fetchAppointments }) => {
  const [doctors, setDoctors] = useState([]);
  const [booking, setBooking] = useState({ doctor_id: '', type: 'Video Call', date: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchDoctors(); }, []);
  const fetchDoctors = async () => { try { const res = await api.get('/doctors'); setDoctors(res.data); } catch (err) { console.error(err); } };

  const handleBook = async (e) => {
    e.preventDefault();
    if (!booking.doctor_id) return alert("Select a doctor.");
    setLoading(true);
    try { await api.post('/appointments', booking); fetchAppointments(); alert('Request sent!'); } catch (err) { console.error(err); } finally { setLoading(false); }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-in fade-in duration-500">
      <div className="glass-card p-8 bg-white">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center"><PlusCircle className="w-6 h-6 mr-2 text-primary-600" />Request Consultation</h3>
        <form onSubmit={handleBook} className="space-y-6">
          <select className="w-full p-4 rounded-2xl border bg-slate-50" onChange={e => setBooking({...booking, doctor_id: e.target.value})} required>
            <option value="">Select Doctor</option>
            {doctors.map(d => <option key={d.id} value={d.id}>Dr. {d.name} (Specialist)</option>)}
          </select>
          <div className="grid grid-cols-2 gap-4">
             <button type="button" onClick={() => setBooking({...booking, type: 'Video Call'})} className={`p-4 rounded-2xl border flex flex-col items-center space-y-2 ${booking.type === 'Video Call' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-100 text-slate-500'}`}><Video className="w-6 h-6" /> <span className="text-xs font-bold">Video</span></button>
             <button type="button" onClick={() => setBooking({...booking, type: 'In-person'})} className={`p-4 rounded-2xl border flex flex-col items-center space-y-2 ${booking.type === 'In-person' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-slate-100 text-slate-500'}`}><UserCircle className="w-6 h-6" /> <span className="text-xs font-bold">Clinic</span></button>
          </div>
          <input type="datetime-local" className="w-full p-4 rounded-2xl border bg-slate-50" required onChange={e => setBooking({...booking, date: e.target.value})} />
          <button type="submit" disabled={loading} className="w-full btn-primary h-14 font-bold shadow-xl shadow-primary-200">{loading ? 'Processing...' : 'Book Request'}</button>
        </form>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-900 flex items-center"><Clock className="w-6 h-6 mr-2 text-primary-600" />Appointment List</h3>
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
          {appointments.length === 0 ? <p className="text-slate-400 p-8 text-center glass-card border-dashed">No bookings found.</p> : appointments.map(app => (
            <div key={app.id} className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center space-x-4"><div className={`p-3 rounded-2xl ${app.status === 'Accepted' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>{app.type === 'Video Call' ? <Video className="w-5 h-5" /> : <Calendar className="w-5 h-5" />}</div>
                 <div><h4 className="font-bold text-slate-800">#{app.id} {app.type}</h4><p className="text-xs text-slate-500">{new Date(app.date).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}</p></div>
              </div>
              <div className="text-right">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${app.status === 'Accepted' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-700'}`}>{app.status}</span>
                {app.status === 'Accepted' && app.type === 'Video Call' && (
                  <Link to={`/video/meeting-${app.id}`} className="block mt-3 text-xs font-bold text-primary-600 underline underline-offset-4">Join Now</Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- DASHBOARD CONTAINER ---

const PatientDashboard = ({ user }) => {
  const [history, setHistory] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeToast, setActiveToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => { fetchHistory(); fetchAppointments(); setupWebSocket(); }, [user.id]);

  const fetchHistory = async () => { try { const res = await api.get('/history'); setHistory(res.data); } catch (err) { console.error(err); } };
  const fetchAppointments = async () => { try { const res = await api.get('/appointments'); setAppointments(res.data); } catch (err) { console.error(err); } };

  const setupWebSocket = () => {
    const ws = new WebSocket(`ws://localhost:8000/ws/${user.id}`);
    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'APPOINTMENT_UPDATE') {
        const newNotification = { ...data, read: false };
        setNotifications(prev => [newNotification, ...prev]);
        setActiveToast(newNotification);
        fetchAppointments();
        setTimeout(() => setActiveToast(null), 5000);
      }
    };
    ws.onclose = () => setTimeout(setupWebSocket, 3000);
    return () => ws.close();
  };

  const handleLogout = () => { localStorage.removeItem('token'); window.location.href = '/login'; };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <div className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6">
          <div className="flex items-center space-x-2 text-primary-600 mb-8"><Activity className="w-8 h-8" /><span className="text-xl font-bold text-slate-900">HealthAI</span></div>
          <nav className="space-y-1">
            <Link to="/patient" className="flex items-center space-x-3 p-3 rounded-xl hover:bg-slate-50 text-slate-600 transition-colors"><LayoutDashboard className="w-5 h-5" /><span>Overview</span></Link>
            <Link to="/patient/predict" className="flex items-center space-x-3 p-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"><TrendingUp className="w-5 h-5" /><span>Diagnostic</span></Link>
            <Link to="/patient/appointments" className="flex items-center space-x-3 p-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"><Calendar className="w-5 h-5" /><span>Appointments</span></Link>
            <Link to="/patient/chat" className="flex items-center space-x-3 p-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"><MessageSquare className="w-5 h-5" /><span>Assistant</span></Link>
            <Link to="/patient/diet" className="flex items-center space-x-3 p-3 rounded-xl text-slate-600 hover:bg-slate-50 transition-colors"><ClipboardList className="w-5 h-5" /><span>My Protocol</span></Link>
          </nav>
        </div>
        <div className="mt-auto p-6 border-t border-slate-100"><button onClick={handleLogout} className="flex items-center space-x-3 p-3 text-red-600 hover:bg-red-50 rounded-xl w-full transition-colors"><LogOut className="w-5 h-5" /><span>Logout</span></button></div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 relative">
          <h2 className="text-lg font-semibold text-slate-800">Welcome, {user.name}</h2>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="p-2 hover:bg-slate-50 rounded-full transition-colors relative"><Bell className="w-6 h-6 text-slate-500" />
                {notifications.filter(n => !n.read).length > 0 && <span className="absolute top-1 right-1 bg-rose-500 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">{notifications.filter(n => !n.read).length}</span>}
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 py-4 z-50">
                  <div className="px-4 pb-3 border-b flex justify-between items-center"><h3 className="font-bold text-slate-900">Notifications</h3></div>
                  <div className="max-h-64 overflow-y-auto">{notifications.length === 0 ? <p className="p-8 text-center text-xs text-slate-400">No alerts</p> : notifications.map((n, i) => (<div key={i} className="p-4 hover:bg-slate-50 border-b text-xs font-semibold text-slate-800">{n.message}</div>))}</div>
                </div>
              )}
            </div>
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold uppercase">{user.name?.[0] || 'P'}</div>
          </div>
        </header>

        {activeToast && (
          <div className="fixed top-20 right-8 z-[100] animate-in slide-in-from-right duration-300">
            <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center space-x-4 border border-slate-700">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center"><Bell className="w-5 h-5" /></div>
              <p className="text-sm font-medium">{activeToast.message}</p>
            </div>
          </div>
        )}

        <main className="flex-1 overflow-y-auto p-8">
          <Routes>
            <Route path="/" element={<Overview history={history} user={user} appointments={appointments} />} />
            <Route path="/predict" element={<RiskAnalysis user={user} fetchHistory={fetchHistory} />} />
            <Route path="/appointments" element={<AppointmentBooking user={user} appointments={appointments} fetchAppointments={fetchAppointments} />} />
            <Route path="/chat" element={<HealthAssistant />} />
            <Route path="/diet" element={<HealthProtocol recentPrediction={history[0]} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default PatientDashboard;
