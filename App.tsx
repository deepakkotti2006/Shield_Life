
import React, { useState } from 'react';
import { UserDetails, AddictionType, RoutineItem, TaskCategory, Mood, TaskInstruction } from './types';
import { HELPLINES, PREVENTION_TIPS, RAW_ROUTINES, TASK_INSTRUCTIONS, ALCOHOL_ALTERNATIVES } from './constants';
import { getRecoveryAdvice } from './services/geminiService';

const App: React.FC = () => {
  const [step, setStep] = useState(0);
  const [userDetails, setUserDetails] = useState<UserDetails>({ name: '', age: 0 });
  const [selectedAddiction, setSelectedAddiction] = useState<AddictionType | ''>('');
  const [routine, setRoutine] = useState<RoutineItem[]>([]);
  const [aiAdvice, setAiAdvice] = useState<string>('');
  const [isAdviceLoading, setIsAdviceLoading] = useState(false);
  const [mood, setMood] = useState<Mood | null>(null);
  const [reflection, setReflection] = useState('');
  const [streak, setStreak] = useState(1);
  const [activeInstruction, setActiveInstruction] = useState<TaskInstruction | null>(null);
  const [showFoodModal, setShowFoodModal] = useState(false);
  
  // Addiction-specific tracking values
  const [specificMetric, setSpecificMetric] = useState<number>(0);

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);
  const goToStep = (s: number) => setStep(s);

  const startProgram = () => {
    if (!userDetails.name.trim() || userDetails.age <= 0) {
      alert("Please enter valid patient details (Name and Age)");
      return;
    }
    // Fixed: Progress to Step 2 (Addiction Selection)
    goToStep(2);
  };

  const saveAddiction = () => {
    if (!selectedAddiction) {
      alert("Please select an addiction type");
      return;
    }
    const initialRoutine = RAW_ROUTINES[selectedAddiction as AddictionType].map((item, index) => ({
      id: `task-${index}`,
      task: item.task,
      category: item.cat,
      completed: false
    }));
    setRoutine(initialRoutine);
    fetchAdvice();
    goToStep(3);
  };

  const fetchAdvice = async () => {
    if (!selectedAddiction) return;
    setIsAdviceLoading(true);
    const advice = await getRecoveryAdvice(userDetails, selectedAddiction as AddictionType);
    setAiAdvice(advice);
    setIsAdviceLoading(false);
  };

  const toggleTask = (id: string) => {
    setRoutine(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const getCategoryProgress = (cat: TaskCategory) => {
    const catTasks = routine.filter(t => t.category === cat);
    if (catTasks.length === 0) return 0;
    return Math.round((catTasks.filter(t => t.completed).length / catTasks.length) * 100);
  };

  const getAddictionMetricLabel = () => {
    switch(selectedAddiction) {
      case 'Tobacco': return 'Cravings Overcome';
      case 'Alcohol': return 'Hydration Goals Met';
      case 'Cannabis': return 'Focus Minutes (x10)';
      case 'Opioids': return 'Physical Comfort Score';
      case 'Prescription Drugs': return 'Safety Protocol Checks';
      case 'Inhalants': return 'Outdoor Fresh Air Hours';
      default: return 'Daily Milestone';
    }
  };

  const showInstructions = (taskName: string) => {
    if (TASK_INSTRUCTIONS[taskName]) {
      setActiveInstruction(TASK_INSTRUCTIONS[taskName]);
    } else {
      // Create a generic instruction if none exists
      setActiveInstruction({
        title: taskName,
        steps: [`Begin your ${taskName} with a clear mind.`, `Focus on your recovery goal during this activity.`, `Complete at least 15-30 minutes of focused effort.`],
        tips: ["Consistency is more important than intensity.", "Breathe deeply throughout the activity."]
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 flex items-start justify-center relative">
      {/* Food Alternatives Modal */}
      {showFoodModal && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-md z-[110] flex items-center justify-center p-4 animate-in fade-in duration-200">
           <div className="bg-white max-w-2xl w-full rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] flex flex-col">
              <div className="bg-indigo-700 p-8 text-white relative">
                <button 
                  onClick={() => setShowFoodModal(false)}
                  className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
                >
                  <span className="text-3xl font-light">×</span>
                </button>
                <h3 className="text-2xl font-black">Alternative Foods for Alcohol Recovery</h3>
                <p className="text-indigo-200 text-sm mt-1 uppercase tracking-widest font-bold">Nutritional Curing Guide</p>
              </div>
              <div className="p-8 space-y-6 overflow-y-auto">
                <p className="text-slate-600 font-medium italic">Eating the right foods helps stabilize your brain chemistry and reduces the physiological urge for alcohol.</p>
                <div className="space-y-4">
                  {ALCOHOL_ALTERNATIVES.map((item, i) => (
                    <div key={i} className="bg-slate-50 border border-slate-100 p-5 rounded-3xl group hover:border-indigo-200 transition-all">
                      <h4 className="font-black text-indigo-700 uppercase tracking-widest text-xs mb-2">{item.name}</h4>
                      <p className="text-slate-800 font-bold mb-1">{item.benefit}</p>
                      <p className="text-slate-500 text-sm italic">Include: {item.example}</p>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => setShowFoodModal(false)}
                  className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-black py-4 rounded-2xl transition-all shadow-lg active:scale-95 mt-4"
                >
                  Close Nutrition Guide
                </button>
              </div>
           </div>
        </div>
      )}

      {/* Instruction Modal */}
      {activeInstruction && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white max-w-lg w-full rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="bg-indigo-700 p-8 text-white relative">
              <button 
                onClick={() => setActiveInstruction(null)}
                className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
              >
                <span className="text-3xl font-light">×</span>
              </button>
              <h3 className="text-2xl font-black">{activeInstruction.title}</h3>
              <p className="text-indigo-200 text-sm mt-1 uppercase tracking-widest font-bold">Step-by-Step Guide</p>
            </div>
            <div className="p-8 space-y-8">
              <div className="space-y-4">
                {activeInstruction.steps.map((step, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-700 flex-shrink-0 flex items-center justify-center font-black text-sm">
                      {i + 1}
                    </div>
                    <p className="text-slate-700 leading-relaxed font-medium">{step}</p>
                  </div>
                ))}
              </div>
              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Clinical Tips</h4>
                <ul className="space-y-2">
                  {activeInstruction.tips.map((tip, i) => (
                    <li key={i} className="text-sm text-slate-600 flex gap-2">
                      <span className="text-indigo-500">•</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                onClick={() => setActiveInstruction(null)}
                className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-black py-4 rounded-2xl transition-all shadow-lg active:scale-95"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-6xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col min-h-[85vh]">
        {/* Header */}
        <header className="bg-indigo-700 p-6 text-center shadow-lg sticky top-0 z-50">
          <div className="flex justify-between items-center max-w-5xl mx-auto">
             <h1 className="text-xl md:text-2xl font-black tracking-tight text-white flex items-center gap-2 cursor-pointer" onClick={() => goToStep(0)}>
              <span className="bg-white text-indigo-700 px-2 py-0.5 rounded-lg">DP</span>
              <span className="hidden sm:inline uppercase">Prevention & Curing of Drug Addiction</span>
              <span className="sm:hidden">Drug Prevention Hub</span>
            </h1>
            {step === 4 && (
              <div className="flex items-center gap-2 md:gap-4">
                <div className="text-white text-xs bg-indigo-800 px-3 py-1 rounded-full border border-indigo-600 hidden md:block">
                  Day <span className="font-black">1</span>
                </div>
                <div className="text-white text-xs bg-orange-500 px-3 py-1 rounded-full font-black animate-pulse">
                   🔥 {streak} Day Streak
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="p-6 md:p-10 flex-grow">
          {/* Welcome Step */}
          {step === 0 && (
            <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
              <section className="text-center space-y-4">
                <h2 className="text-4xl font-black text-slate-900 leading-tight">Empowering a Drug-Free Future.</h2>
                <p className="text-slate-600 text-xl max-w-2xl mx-auto leading-relaxed font-medium">
                  Professional drug prevention and addiction curing starts with a structured, science-based daily routine. 
                  Take the first step toward reclaiming your life.
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                  { icon: '🛡️', title: 'Prevention First', desc: 'Identify triggers and build a lifestyle that naturally resists substance dependency.' },
                  { icon: '🧬', title: 'Biological Reset', desc: 'Our routines are designed to assist your brain in neurochemical stabilization.' },
                  { icon: '🩺', title: 'Clinical Guidance', desc: 'Personalized tracking metrics tailored specifically to the substance you are fighting.' }
                 ].map((feat, i) => (
                  <div key={i} className="bg-slate-50 p-6 rounded-3xl border border-slate-100 text-center hover:shadow-lg transition-all">
                    <div className="text-4xl mb-4">{feat.icon}</div>
                    <h4 className="text-lg font-bold text-slate-800 mb-2">{feat.title}</h4>
                    <p className="text-sm text-slate-500">{feat.desc}</p>
                  </div>
                 ))}
              </div>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
                <button 
                  onClick={() => goToStep(1)}
                  className="w-full sm:w-auto bg-indigo-700 hover:bg-indigo-800 text-white font-black py-5 px-14 rounded-2xl transition-all shadow-2xl active:scale-95"
                >
                  Start Curing Program
                </button>
                <button 
                  onClick={() => goToStep(5)}
                  className="w-full sm:w-auto bg-white text-slate-700 border-2 border-slate-200 font-bold py-5 px-10 rounded-2xl hover:bg-slate-50 transition-all"
                >
                  Prevention Awareness
                </button>
              </div>
            </div>
          )}

          {/* Awareness Page */}
          {step === 5 && (
            <div className="max-w-4xl mx-auto space-y-10 animate-in slide-in-from-bottom-6">
              <div className="flex items-center gap-6 border-b border-slate-100 pb-6">
                <button onClick={() => goToStep(0)} className="bg-slate-100 p-3 rounded-2xl hover:bg-slate-200 transition-colors">
                  <span className="text-slate-600 text-2xl font-black">←</span>
                </button>
                <div>
                  <h2 className="text-4xl font-black text-slate-900 tracking-tight">Addiction Awareness</h2>
                  <p className="text-slate-500 font-medium">Prevention is the most powerful tool in our arsenal.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-7 space-y-8">
                  <section className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
                    <h3 className="text-2xl font-bold text-indigo-900 mb-3">The Science of Addiction</h3>
                    <p className="text-slate-700 leading-relaxed text-lg">
                      Addiction is not a moral failing; it is a clinical medical condition affecting the dopamine receptors of the brain. 
                      Prevention focuses on strengthening the prefrontal cortex—the part of the brain responsible for decision making. 
                      Curing involves consistent behavioral modification to rewire these neural pathways.
                    </p>
                  </section>
                </div>
                <div className="lg:col-span-5 space-y-8">
                   <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl">
                    <h3 className="text-xl font-black mb-4 text-indigo-400 uppercase tracking-widest">Medical Support</h3>
                    <p className="text-slate-300 text-sm mb-6">If you are in immediate distress or experiencing severe withdrawal symptoms, seek medical help.</p>
                    <a href="tel:1800110031" className="block text-center bg-indigo-600 hover:bg-indigo-500 py-4 rounded-2xl font-black text-xl transition-all shadow-lg">
                      1800-11-0031
                    </a>
                   </div>
                </div>
              </div>
            </div>
          )}

          {/* User Details Step (Patient Profile) */}
          {step === 1 && (
            <div className="max-w-md mx-auto space-y-10 py-10 text-center animate-in zoom-in-95">
              <h2 className="text-4xl font-black text-slate-900">Patient Profile</h2>
              <div className="text-left space-y-6">
                <div className="group">
                  <label className="block text-sm font-bold text-slate-600 mb-2 uppercase tracking-widest px-1">Full Name</label>
                  <input 
                    type="text" 
                    value={userDetails.name}
                    onChange={(e) => setUserDetails({...userDetails, name: e.target.value})}
                    placeholder="Enter patient name"
                    className="w-full p-5 bg-slate-50 border-2 border-slate-100 text-slate-900 rounded-2xl focus:border-indigo-600 outline-none transition-all text-lg font-medium"
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-bold text-slate-600 mb-2 uppercase tracking-widest px-1">Patient Age</label>
                  <input 
                    type="number" 
                    value={userDetails.age || ''}
                    onChange={(e) => setUserDetails({...userDetails, age: parseInt(e.target.value) || 0})}
                    placeholder="Enter age"
                    className="w-full p-5 bg-slate-50 border-2 border-slate-100 text-slate-900 rounded-2xl focus:border-indigo-600 outline-none transition-all text-lg font-medium"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between pt-4">
                <button onClick={() => goToStep(0)} className="text-slate-400 hover:text-slate-800 font-bold px-4 transition-colors">Back</button>
                <button 
                  onClick={startProgram}
                  className="bg-indigo-700 hover:bg-indigo-800 text-white font-black py-4 px-12 rounded-2xl shadow-xl transition-all active:scale-95"
                >
                  Next Step
                </button>
              </div>
            </div>
          )}

          {/* Addiction Selection Step (Diagnosis) */}
          {step === 2 && (
            <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in duration-500">
              <div className="text-center">
                <h2 className="text-4xl font-black text-slate-900">Diagnosis Selection</h2>
                <p className="text-slate-500 text-lg mt-2">Selecting the addiction type allows us to customize the recovery and curing metrics.</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.keys(RAW_ROUTINES).map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedAddiction(type as AddictionType)}
                    className={`p-8 border-2 rounded-3xl transition-all text-left flex flex-col justify-between h-40 group ${
                      selectedAddiction === type 
                        ? 'border-indigo-700 bg-indigo-50 text-indigo-900 shadow-lg shadow-indigo-100' 
                        : 'border-slate-100 bg-white hover:border-indigo-200 text-slate-500'
                    }`}
                  >
                    <span className="text-xs font-black uppercase tracking-[0.2em] opacity-60">Focus Area</span>
                    <div className="flex items-center justify-between w-full">
                       <span className="font-black text-2xl group-hover:scale-105 transition-transform">{type}</span>
                       <span className={`text-2xl ${selectedAddiction === type ? 'opacity-100' : 'opacity-20'}`}>🔹</span>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between pt-6">
                <button onClick={() => goToStep(1)} className="text-slate-400 hover:text-slate-800 font-bold px-4">Back</button>
                <button 
                  onClick={saveAddiction}
                  className="bg-indigo-700 hover:bg-indigo-800 text-white font-black py-4 px-12 rounded-2xl shadow-xl transition-all"
                >
                  Generate Curing Plan
                </button>
              </div>
            </div>
          )}

          {/* AI Advice Step */}
          {step === 3 && (
            <div className="max-w-3xl mx-auto space-y-12 animate-in slide-in-from-bottom-10 duration-700">
              <div className="bg-slate-900 p-10 rounded-[2.5rem] border-4 border-indigo-600/20 relative shadow-2xl">
                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-sm font-black px-6 py-2 rounded-full uppercase tracking-widest shadow-lg">
                  Clinical AI Support
                </div>
                {isAdviceLoading ? (
                  <div className="flex flex-col items-center justify-center space-y-6 h-48">
                    <div className="flex space-x-3">
                        <div className="w-4 h-4 bg-indigo-500 rounded-full animate-bounce"></div>
                        <div className="w-4 h-4 bg-indigo-500 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                        <div className="w-4 h-4 bg-indigo-500 rounded-full animate-bounce [animation-delay:-.5s]"></div>
                    </div>
                    <p className="text-indigo-400 font-black animate-pulse text-lg uppercase tracking-tighter">Synthesizing clinical advice...</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <p className="text-2xl italic text-indigo-50 leading-relaxed font-medium text-center">"{aiAdvice}"</p>
                    <div className="h-px bg-slate-800 w-full opacity-50"></div>
                    <p className="text-slate-400 text-sm text-center uppercase tracking-widest font-bold">Message for {userDetails.name}</p>
                  </div>
                )}
              </div>

              <div className="flex justify-center pt-4">
                <button 
                  onClick={() => goToStep(4)}
                  className="w-full bg-indigo-700 hover:bg-indigo-800 text-white font-black py-6 rounded-3xl shadow-2xl transition-all text-xl"
                >
                  Open Recovery Dashboard
                </button>
              </div>
            </div>
          )}

          {/* Enhanced Dashboard Step 4 */}
          {step === 4 && (
            <div className="max-w-6xl mx-auto space-y-8 animate-in zoom-in-95 duration-700">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-white p-6 rounded-3xl border-2 border-slate-100 shadow-sm text-center">
                    <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-6 px-1">How are you feeling?</h3>
                    <div className="flex justify-between items-center gap-1">
                       {(['Great', 'Good', 'Neutral', 'Struggling', 'Difficult'] as Mood[]).map((m, i) => {
                          const icons = ['✨', '🙂', '😐', '😔', '🌋'];
                          return (
                            <button 
                              key={m} 
                              onClick={() => setMood(m)}
                              className={`flex flex-col items-center gap-2 transition-all p-2 rounded-2xl flex-1 ${mood === m ? 'bg-indigo-50 scale-110 border border-indigo-200' : 'hover:bg-slate-50'}`}
                            >
                              <span className="text-2xl">{icons[i]}</span>
                              <span className={`text-[9px] font-black uppercase ${mood === m ? 'text-indigo-700' : 'text-slate-400'}`}>{m}</span>
                            </button>
                          );
                       })}
                    </div>
                  </div>

                  {/* Addiction Specific Metric */}
                  <div className="bg-indigo-700 p-6 rounded-3xl text-white shadow-xl">
                    <h3 className="text-xs font-black text-indigo-200 uppercase tracking-widest mb-4">{getAddictionMetricLabel()}</h3>
                    <div className="flex items-center justify-between">
                       <button onClick={() => setSpecificMetric(Math.max(0, specificMetric - 1))} className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all">
                          <span className="text-xl">−</span>
                       </button>
                       <div className="text-4xl font-black">{specificMetric}</div>
                       <button onClick={() => setSpecificMetric(specificMetric + 1)} className="bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all">
                          <span className="text-xl">+</span>
                       </button>
                    </div>
                    <p className="text-[10px] text-indigo-200 mt-4 text-center font-bold uppercase tracking-tighter">Daily Target: 10 units</p>
                  </div>

                  {/* Nutritional Support */}
                  <div className="bg-white p-8 rounded-3xl border-2 border-indigo-100 shadow-lg group hover:shadow-indigo-100/50 transition-all cursor-pointer" onClick={() => setShowFoodModal(true)}>
                    <div className="flex items-center gap-4 mb-4">
                       <span className="text-3xl">🥦</span>
                       <div>
                          <h4 className="font-black text-slate-900 uppercase tracking-tighter text-lg">Nutritional Recovery</h4>
                          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Addiction Curing Guide</p>
                       </div>
                    </div>
                    <p className="text-sm text-slate-600 font-medium mb-6">Learn about biological food alternatives that help suppress alcohol and sugar cravings effectively.</p>
                    <button 
                      className="w-full bg-indigo-50 text-indigo-700 font-black py-3 rounded-2xl group-hover:bg-indigo-700 group-hover:text-white transition-all"
                    >
                      View Alternative Foods
                    </button>
                  </div>
                </div>

                {/* Main Routine Feed */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex justify-between items-center mb-4">
                     <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">Your Daily Curing Routine</h3>
                     <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Recovery Progress: {Math.round((routine.filter(t => t.completed).length / (routine.length || 1)) * 100)}%</p>
                  </div>

                  <div className="space-y-8">
                     {(['Wellness', 'Physical', 'Mental', 'Social', 'Professional'] as TaskCategory[]).map(cat => {
                       const catTasks = routine.filter(t => t.category === cat);
                       if (catTasks.length === 0) return null;
                       return (
                         <div key={cat} className="space-y-4">
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-3">
                              {cat} <div className="h-px bg-slate-100 flex-grow"></div>
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              {catTasks.map(item => (
                                <div 
                                  key={item.id} 
                                  className={`flex items-center p-5 rounded-[1.5rem] transition-all border-2 shadow-sm relative overflow-hidden group ${
                                    item.completed 
                                      ? 'bg-indigo-50 border-indigo-600/50 text-indigo-900' 
                                      : 'bg-white border-slate-100 hover:border-indigo-300'
                                  }`}
                                >
                                  <div 
                                    onClick={() => toggleTask(item.id)}
                                    className={`w-8 h-8 rounded-xl border-2 mr-4 flex items-center justify-center cursor-pointer transition-all ${
                                      item.completed ? 'bg-indigo-700 border-indigo-700 scale-110 shadow-lg' : 'border-slate-200 bg-slate-50 shadow-inner'
                                    }`}
                                  >
                                    {item.completed && <span className="text-white font-black text-sm">✓</span>}
                                  </div>
                                  <div className="flex flex-col flex-grow">
                                    <span className={`font-bold text-base ${item.completed ? 'line-through opacity-50' : 'text-slate-800'}`}>
                                      {item.task}
                                    </span>
                                    <button 
                                      onClick={() => showInstructions(item.task)}
                                      className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-800 text-left mt-1 flex items-center gap-1"
                                    >
                                      <span>ℹ️</span> How to Perform
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                         </div>
                       );
                     })}
                  </div>
                  
                  {/* Helpline Section */}
                  <div className="bg-slate-900 p-10 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl mt-12 border-4 border-indigo-900">
                    <div className="text-center md:text-left">
                       <h4 className="text-2xl font-black mb-1">Confidential Support</h4>
                       <p className="text-indigo-300 font-bold uppercase tracking-widest text-xs">Reach out for professional clinical help</p>
                    </div>
                    <div className="flex flex-col gap-2 w-full md:w-auto">
                       <a href="tel:1800110031" className="bg-indigo-600 hover:bg-indigo-500 text-center py-4 px-10 rounded-2xl font-black transition-all flex items-center justify-center gap-3">
                         📞 1800-11-0031
                       </a>
                       <p className="text-[10px] text-slate-500 text-center uppercase tracking-tighter">24/7 National Addiction Support</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        <footer className="bg-slate-50 p-12 text-center text-slate-500 text-sm border-t border-slate-100 mt-auto">
          <div className="flex flex-wrap justify-center gap-10 mb-8">
             {['Awareness Hub', 'Prevention Policy', 'Patient Privacy', 'Legal Terms', 'Support'].map(link => (
              <span key={link} className="hover:text-indigo-700 cursor-pointer transition-colors font-black uppercase tracking-[0.2em] text-[10px]">{link}</span>
             ))}
          </div>
          <div className="max-w-xl mx-auto space-y-4">
             <p className="font-bold text-slate-600 text-base">© 2024 Drug Prevention and Curing Hub. Science-led recovery for a brighter future.</p>
             <p className="text-[11px] leading-relaxed opacity-60 uppercase font-medium">
               Medical Notice: This platform provides behavioral structure and tracking. It is intended to supplement, not replace, clinical treatment or medical detox. Always consult a professional for nutritional changes during recovery.
             </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;
