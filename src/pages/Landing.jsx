import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, Briefcase, Mail, Lock, User, X, CheckCircle, 
  Users, CalendarDays, DollarSign, BarChart3, ShieldCheck, Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import LogoImage from '../assets/logo.png';
import HeroImage from '../assets/hero_workspace.png';

export default function Landing() {
  const navigate = useNavigate();
  const { register } = useAuth();
  
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('Employee');
  const [loading, setLoading] = useState(false);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    
    const emailRegex = /^[^\s@]+@[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      alert("Password must be strictly at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setLoading(true);
    const result = await register(email, password, role);
    setLoading(false);
    
    if (result.success) {
      if (role === 'Employee') {
        navigate('/emp/dashboard');
      } else {
        navigate('/dashboard');
      }
    } else {
      alert(result.message || result.error || "Registration failed");
    }
  };

  const features = [
    { title: 'Employee Profiles', desc: 'Manage basic personal details, roles, salaries, and employment history dynamically.', icon: Users, color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/50' },
    { title: 'Leave Management', desc: 'Apply, track, approve, or reject employee leave requests with real-time status updates.', icon: CalendarDays, color: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/50' },
    { title: 'Tactile Attendance', desc: 'One-click web check-in/out locks daily logs, calculating total hours and flags late status.', icon: CheckCircle, color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50' },
    { title: 'Interactive Payroll', desc: 'Securely compute net salaries, review monthly payouts, and instantly download payslips.', icon: DollarSign, color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50' },
    { title: 'Analytics & Reports', desc: 'Visualize workforce trends, weekly attendance metrics, and department distributions.', icon: BarChart3, color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50' },
    { title: 'Security & Control', desc: 'Role-based access permissions restricting administrative views to Admin and HR users.', icon: ShieldCheck, color: 'text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 flex flex-col font-sans transition-colors duration-300 relative">
      
      {/* Background Looping Tech Video */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-[0.06] dark:opacity-[0.03] filter blur-[1px]"
          src="https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-digital-connections-40722-large.mp4"
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-gray-50/20 via-transparent to-gray-50/20 dark:from-gray-950/20 dark:via-transparent dark:to-gray-950/20" />
      </div>

      {/* ── Navbar ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full bg-white/75 dark:bg-gray-950/75 backdrop-blur-md border-b border-gray-200 dark:border-gray-900 transition-colors">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={LogoImage} className="w-9 h-9 rounded-xl object-cover shadow-lg" alt="Logo" />
            <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400">HRMS Suite</span>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/login')} 
              className="px-5 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer"
            >
              Log In
            </button>
            <button 
              onClick={() => setIsRegistering(true)} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer"
            >
              Get Started
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero Section ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-24 border-b border-gray-100 dark:border-gray-900">
        <div className="absolute -left-16 -top-16 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute right-10 bottom-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 px-4 py-1.5 rounded-full text-xs font-semibold border border-indigo-100 dark:border-indigo-900/50">
                <Zap className="w-3.5 h-3.5 fill-current" /> Next-Generation HR Management
              </div>
              
              <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight leading-tight text-gray-900 dark:text-white">
                We value your <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-500 dark:from-indigo-400 dark:to-violet-300">skills</span> <br className="hidden sm:block" /> rather than resume.
              </h1>
              
              <p className="text-base md:text-lg text-gray-500 dark:text-gray-400 leading-relaxed max-w-xl">
                Empowering forward-thinking companies to manage teams, capture attendance, compute payroll, and approve leaves through an elegant dashboard.
              </p>

              <div className="flex gap-4 pt-2">
                <button 
                  onClick={() => setIsRegistering(true)} 
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all flex items-center gap-2 cursor-pointer"
                >
                  Create Account <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Right Video / Graphic */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative group rounded-3xl p-1.5 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 dark:from-indigo-400/10 dark:to-violet-400/10 border border-white/20 shadow-2xl overflow-hidden aspect-[4/3] sm:aspect-video lg:aspect-square xl:aspect-[4/3]">
                <img
                  className="w-full h-full object-cover rounded-[1.25rem] shadow-inner"
                  src={HeroImage}
                  alt="Professional office workspace collaboration"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none rounded-[1.25rem]" />
              </div>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* ── Features Section ────────────────────────────────────────────────── */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <div className="text-center space-y-3 mb-16">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white">Core Platform Features</h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Everything you need to streamline daily workforce management and analytics.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ 
                  y: -6,
                  scale: 1.02,
                  boxShadow: "0 12px 24px -10px rgba(99, 102, 241, 0.25), inset 1px 1px 0 rgba(255,255,255,0.15), inset -1px -1px 0 rgba(0,0,0,0.15)"
                }}
                whileTap={{ scale: 0.985, y: -2 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800 shadow-sm hover:border-indigo-500/50 dark:hover:border-indigo-500/40 hover:bg-gradient-to-br hover:from-white hover:to-indigo-50/10 dark:hover:from-gray-900 dark:hover:to-indigo-950/5 cursor-pointer"
              >
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${feat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── Statistics / Trust Section ───────────────────────────────────────── */}
      <section className="py-16 bg-white dark:bg-gray-900/50 border-y border-gray-200/60 dark:border-gray-900">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl md:text-5xl font-black text-indigo-600 dark:text-indigo-400">12+</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-2 font-bold">Active Staff</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-black text-violet-600 dark:text-violet-400">99.9%</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-2 font-bold">System Uptime</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-black text-emerald-600 dark:text-emerald-400">100%</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-2 font-bold">Secured Sessions</p>
          </div>
          <div>
            <p className="text-4xl md:text-5xl font-black text-amber-600 dark:text-amber-400">SQLite</p>
            <p className="text-xs uppercase tracking-wider text-gray-400 mt-2 font-bold">Local Storage</p>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ──────────────────────────────────────────────────────── */}
      <section className="py-20 text-center max-w-4xl mx-auto px-6">
        <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-10 md:p-16 text-white shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.08),transparent)]" />
          
          {/* Botanical Leaf Left */}
          <div className="absolute -left-10 -bottom-10 w-48 h-48 opacity-15 text-white pointer-events-none select-none">
            <svg viewBox="0 0 200 200" fill="currentColor" className="w-full h-full transform rotate-45">
              <path d="M100 10C100 10 140 60 140 100C140 140 100 190 100 190C100 190 60 140 60 100C60 60 100 10 100 10ZM100 30C80 70 80 120 100 170C120 120 120 70 100 30Z" />
              <path d="M100 190 Q120 100 170 80 M100 160 Q130 90 160 50" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M100 190 Q80 100 30 80 M100 160 Q70 90 40 50" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>
          
          {/* Botanical Leaf Right */}
          <div className="absolute -right-8 -top-8 w-44 h-44 opacity-15 text-white pointer-events-none select-none">
            <svg viewBox="0 0 200 200" fill="currentColor" className="w-full h-full transform -rotate-12">
              <path d="M100 10C100 10 140 60 140 100C140 140 100 190 100 190C100 190 60 140 60 100C60 60 100 10 100 10ZM100 30C80 70 80 120 100 170C120 120 120 70 100 30Z" />
              <path d="M100 190 Q120 100 170 80" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M100 190 Q80 100 30 80" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
          </div>

          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Ready to streamline your HR workspace?</h2>
            <p className="text-indigo-100 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
              Create an administrative HR account or an Employee profile to begin tracking attendance, leaves, and payroll records instantly.
            </p>
            <button 
              onClick={() => setIsRegistering(true)} 
              className="bg-black hover:bg-gray-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-xl hover:shadow-black/35 hover:scale-105 transition-all inline-flex items-center gap-2 cursor-pointer border border-white/10"
            >
              Get Started Free <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────────────── */}
      <footer className="mt-auto py-8 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-900 transition-colors">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">&copy; {new Date().getFullYear()} HRMS Suite. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-gray-500 dark:text-gray-400">
            <span className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </footer>

      {/* ── Registration / Modal Overlay ────────────────────────────────────── */}
      <AnimatePresence>
        {isRegistering && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsRegistering(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative w-full max-w-md bg-white dark:bg-gray-900 border border-gray-150 dark:border-gray-800 rounded-3xl shadow-2xl p-8 flex flex-col overflow-hidden"
            >
              <button 
                onClick={() => setIsRegistering(false)} 
                className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 dark:text-gray-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              
              <div className="mb-6 text-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Create Account</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 font-medium">Join us to manage and monitor talent.</p>
              </div>
              
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="Email ID / Username" 
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none transition-all"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="password" 
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="Password" 
                      minLength={8}
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none transition-all"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="password" 
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      placeholder="Confirm Password" 
                      minLength={8}
                      className="w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none transition-all"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setRole('HR')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      role === 'HR' 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <Briefcase className="w-4 h-4" />
                    <span className="font-semibold text-sm">HR / Admin</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('Employee')}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      role === 'Employee' 
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-md' 
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span className="font-semibold text-sm">Employee</span>
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? 'Processing...' : 'Register Account'} 
                  {!loading && <ArrowRight className="w-4 h-4" />}
                </button>

                <div className="text-center mt-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Already have an account?{' '}
                    <button 
                      type="button" 
                      onClick={() => { setIsRegistering(false); navigate('/login'); }} 
                      className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline cursor-pointer"
                    >
                      Log In
                    </button>
                  </p>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
