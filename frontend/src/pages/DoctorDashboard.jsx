import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { 
  Users, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Video, 
  Activity, 
  LogOut,
  Clock,
  User as UserIcon,
  TrendingUp,
  Scale,
  ClipboardList
} from 'lucide-react';

const DoctorDashboard = ({ user }) => {
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('appointments');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (appId, newStatus) => {
    try {
      await api.patch(`/appointments/${appId}`, { status: newStatus });
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 flex flex-col">
        <div className="p-6">
          <div className="flex items-center space-x-2 text-primary-400 mb-8">
            <Activity className="w-8 h-8" />
            <span className="text-xl font-bold text-white">HealthAI Pro</span>
          </div>
          
          <nav className="space-y-1">
            <button 
              onClick={() => setActiveTab('appointments')}
              className={`flex items-center space-x-3 p-3 rounded-xl w-full transition-colors ${activeTab === 'appointments' ? 'bg-primary-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
            >
              <Calendar className="w-5 h-5" />
              <span>Consultations</span>
            </button>
            <button 
              onClick={() => setActiveTab('tools')}
              className={`flex items-center space-x-3 p-3 rounded-xl w-full transition-colors ${activeTab === 'tools' ? 'bg-primary-600 text-white' : 'hover:bg-slate-800 text-slate-400'}`}
            >
              <Activity className="w-5 h-5" />
              <span>Clinical Tools</span>
            </button>
          </nav>
        </div>
        
        <div className="mt-auto p-6">
          <button onClick={handleLogout} className="flex items-center space-x-3 p-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl w-full transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <h2 className="text-lg font-semibold text-slate-800">Doctor Portal | {user.name}</h2>
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 bg-slate-800 rounded-full flex items-center justify-center text-white text-sm font-bold">
              Dr
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto space-y-8">
            {activeTab === 'tools' ? (
              <ClinicalTools />
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Pending Requests</p>
                    <h3 className="text-3xl font-bold text-slate-900">{appointments.filter(a => a.status === 'Pending').length}</h3>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Today's Appointments</p>
                    <h3 className="text-3xl font-bold text-slate-900">{appointments.filter(a => a.status === 'Accepted').length}</h3>
                  </div>
                  <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm text-primary-600">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Consultation Limit</p>
                    <h3 className="text-3xl font-bold">{appointments.filter(a => a.status === 'Pending').length} / 10</h3>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="p-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold text-slate-900">Appointment Queue</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                          <th className="p-4">Patient ID</th>
                          <th className="p-4">Type</th>
                          <th className="p-4">Date & Time</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {appointments.map(app => (
                          <tr key={app.id} className="hover:bg-slate-50 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center space-x-3">
                                <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold">
                                  {app.patient_id}
                                </div>
                                <span className="font-semibold text-slate-700">Patient #{app.patient_id}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center space-x-2 text-slate-600">
                                {app.type === 'Video Call' ? <Video className="w-4 h-4" /> : <UserIcon className="w-4 h-4" />}
                                <span>{app.type}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center space-x-2 text-slate-600">
                                <Clock className="w-4 h-4" />
                                <span>{new Date(app.date).toLocaleString()}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                app.status === 'Accepted' ? 'bg-emerald-100 text-emerald-700' : 
                                app.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 
                                'bg-amber-100 text-amber-700'
                              }`}>
                                {app.status}
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-2">
                              {app.status === 'Pending' && (
                                <>
                                  <button 
                                    onClick={() => handleStatusUpdate(app.id, 'Accepted')}
                                    className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                                  >
                                    <CheckCircle className="w-6 h-6" />
                                  </button>
                                  <button 
                                    onClick={() => handleStatusUpdate(app.id, 'Rejected')}
                                    className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"
                                  >
                                    <XCircle className="w-6 h-6" />
                                  </button>
                                </>
                              )}
                              {app.status === 'Accepted' && app.type === 'Video Call' && (
                                <Link 
                                  to={`/video/meeting-${app.id}`}
                                  className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-bold hover:bg-primary-700 transition-colors inline-block"
                                >
                                  Start Call
                                </Link>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

const ClinicalTools = () => {
  const [bmiData, setBmiData] = useState({ weight: '', height: '' });
  const [bmiResult, setBmiResult] = useState(null);
  const [dietRisk, setDietRisk] = useState('medium');

  const calculateBMI = () => {
    const w = parseFloat(bmiData.weight);
    const h = parseFloat(bmiData.height) / 100;
    if (w && h) {
      const bmi = (w / (h * h)).toFixed(1);
      let cat = "Normal";
      if (bmi < 18.5) cat = "Underweight";
      else if (bmi >= 25 && bmi < 30) cat = "Overweight";
      else if (bmi >= 30) cat = "Obese";
      setBmiResult({ bmi, cat });
    }
  };

  const dietPlans = {
    medium: {
      title: "Hormonal Balance Protocol (Medium Risk)",
      focus: "Stabilizing Insulin & Cycle Regularity",
      steps: [
        "Focus on Low-GI carbs (Oats, Quinoa, Sweet Potato)",
        "Minimum 25g fiber daily to clear excess estrogen",
        "Include Zinc & Magnesium rich foods (Seeds, Nuts)",
        "Consistent 7-8 hour sleep window for cortisol management"
      ]
    },
    high: {
      title: "Metabolic Intervention Protocol (High Risk)",
      focus: "Aggressive Insulin Management & Weight Focus",
      steps: [
        "Strict Gluten-free & Dairy-limiting approach",
        "Intermittent Fasting (14:10 window) suggested",
        "High lean protein to prevent muscle loss while in deficit",
        "Anti-inflammatory focus: Turmeric, Ginger, Omega-3s daily"
      ]
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start animate-in fade-in duration-500">
      <div className="glass-card p-8 bg-white">
        <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
          <Activity className="w-6 h-6 mr-2 text-primary-600" />
          Clinical BMI Calculator
        </h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Weight (kg)</label>
              <input type="number" className="w-full p-3 border rounded-xl" value={bmiData.weight} onChange={e => setBmiData({...bmiData, weight: e.target.value})} placeholder="e.g. 70" />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase block mb-2">Height (cm)</label>
              <input type="number" className="w-full p-3 border rounded-xl" value={bmiData.height} onChange={e => setBmiData({...bmiData, height: e.target.value})} placeholder="e.g. 170" />
            </div>
          </div>
          <button onClick={calculateBMI} className="w-full btn-primary h-12 shadow-lg shadow-primary-200">Calculate Clinical BMI</button>
          
          {bmiResult && (
            <div className="mt-6 p-6 rounded-2xl bg-slate-50 text-center border border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 uppercase font-bold">Result</p>
                <p className="text-3xl font-bold text-slate-900">{bmiResult.bmi}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 uppercase font-bold">Category</p>
                <p className={`text-lg font-bold ${bmiResult.cat === 'Normal' ? 'text-emerald-600' : 'text-amber-600'}`}>{bmiResult.cat}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="glass-card p-8 bg-white h-full flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-900 flex items-center">
            <ClipboardList className="w-6 h-6 mr-2 text-rose-500" />
            Dietary Protocols
          </h3>
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button onClick={() => setDietRisk('medium')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${dietRisk === 'medium' ? 'bg-white shadow-sm text-primary-600' : 'text-slate-500'}`}>Medium</button>
            <button onClick={() => setDietRisk('high')} className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${dietRisk === 'high' ? 'bg-white shadow-sm text-primary-600' : 'text-slate-500'}`}>High</button>
          </div>
        </div>

        <div className="bg-primary-50 p-6 rounded-2xl border border-primary-100 flex-1">
          <p className="text-[10px] font-bold text-primary-600 uppercase tracking-widest mb-2">{dietPlans[dietRisk].focus}</p>
          <h4 className="font-bold text-slate-800 text-lg mb-4">{dietPlans[dietRisk].title}</h4>
          <ul className="space-y-3">
            {dietPlans[dietRisk].steps.map((s, i) => (
              <li key={i} className="flex items-start space-x-3 text-sm text-slate-600">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 shrink-0"></div>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
