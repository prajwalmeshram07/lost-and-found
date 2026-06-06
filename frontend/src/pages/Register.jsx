import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { register, reset } from '../store/slices/authSlice';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const { name, email, password, confirmPassword } = formData;
  
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isError) {
      alert(message);
    }
    if (isSuccess || user) {
      navigate('/dashboard');
    }
    dispatch(reset());
  }, [user, isError, isSuccess, message, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert('Passwords do not match');
    } else {
      const userData = { name, email, password };
      dispatch(register(userData));
    }
  };

  const inputClass = "w-full h-12 px-4 rounded-xl border border-outline-variant/30 bg-surface-container-lowest/50 dark:bg-slate-800 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all duration-200 dark:text-white";

  return (
    <div className="min-h-[85vh] flex items-center justify-center font-body-md text-on-surface dark:text-white p-4 md:p-8 animate-fade-in">
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 glass-card rounded-[2rem] overflow-hidden shadow-[0px_20px_50px_rgba(0,0,0,0.1)] dark:shadow-[0px_20px_50px_rgba(0,0,0,0.5)]">
        
        {/* Illustration Side */}
        <section className="hidden lg:flex flex-col justify-between p-16 bg-primary relative overflow-hidden text-on-primary-container">
          {/* Background Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-container/30 rounded-full blur-3xl -ml-48 -mb-48"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-12">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>search_spark</span>
              <span className="font-headline-md text-headline-md font-bold tracking-tight">FoundAI</span>
            </div>
            <h1 className="font-display-lg text-display-lg mb-6 leading-tight">
              Recovering what matters, <span className="text-secondary-fixed-dim">intelligently.</span>
            </h1>
            <p className="font-body-lg text-body-lg text-primary-fixed opacity-90 max-w-md">
              Our AI-powered network connects lost items with their owners in seconds. Join thousands of users worldwide.
            </p>
          </div>
          
          <div className="relative z-10 bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/10 mt-auto">
            <p className="font-body-md text-body-md italic mb-4 text-white">
              "FoundAI helped me recover my wedding ring at O'Hare airport within 4 hours. The AI matching is simply magic."
            </p>
            <div className="flex items-center gap-3">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4NR076bKwfNCesJsomuYlER7y9DFYJ-Fthxn-Zganvtt-tWvHVEQLhGoDE3HvnjIECrPfbSmXs4kiEANSTFI2i_eWo3dcyPMiuACghaT5seMl0Vd1oxyq0XsPW3OazGY_YsbtRII4KcRnf8kNP0gpXNBADX3L-NpksRYMbRo6s1v8CjZKNIIWWWhhWDxsAG8F7lXeo_2dDyHmSvSjfXF5S_s7jZQ6359_Zx9LOX3ZqYHAhwrNV2RUoU22LAX4KI5Aie7hDtf_ouc" alt="Sarah Jenkins" className="w-10 h-10 rounded-full border-2 border-primary-fixed/30 object-cover" />
              <div>
                <p className="font-label-md text-label-md font-bold text-white">Sarah Jenkins</p>
                <p className="font-label-sm text-label-sm text-white/70">Verified Traveler</p>
              </div>
            </div>
          </div>
        </section>

        {/* Form Side */}
        <section className="p-8 md:p-16 flex flex-col justify-center bg-surface-container-lowest/40 dark:bg-slate-900/40 backdrop-blur-md">
          <div className="max-w-md mx-auto w-full">
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>search_spark</span>
              <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed">FoundAI</span>
            </div>
            
            <div className="mb-10 text-center lg:text-left">
              <h2 className="font-headline-lg text-headline-lg mb-2 dark:text-white">Join FoundAI</h2>
              <p className="font-body-md text-on-surface-variant dark:text-slate-400">The fastest way to find what you have lost.</p>
            </div>

            {/* Main Form */}
            <form onSubmit={onSubmit} className="space-y-6">
              <div>
                <label className="block font-label-md text-label-md mb-2 ml-1 text-on-surface-variant dark:text-slate-300">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={name}
                  onChange={onChange}
                  className={inputClass}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="block font-label-md text-label-md mb-2 ml-1 text-on-surface-variant dark:text-slate-300">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={onChange}
                  className={inputClass}
                  placeholder="name@company.com"
                  required
                />
              </div>
              
              <div>
                <label className="block font-label-md text-label-md mb-2 ml-1 text-on-surface-variant dark:text-slate-300">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={password}
                    onChange={onChange}
                    className={inputClass}
                    placeholder="••••••••"
                    required
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant dark:text-slate-400 hover:text-primary transition-colors"
                  >
                    <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block font-label-md text-label-md mb-2 ml-1 text-on-surface-variant dark:text-slate-300">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={confirmPassword}
                    onChange={onChange}
                    className={inputClass}
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
              
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-primary to-secondary text-white rounded-xl font-label-md text-label-md font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center mt-2 disabled:opacity-70"
              >
                {isLoading ? <span className="material-symbols-outlined animate-spin">progress_activity</span> : <span>Get Started</span>}
              </button>
            </form>
            
            <p className="mt-8 text-center font-body-md text-body-md text-on-surface-variant dark:text-slate-400">
              <span>Already have an account?</span>
              <Link to="/login" className="text-primary dark:text-primary-fixed font-bold hover:underline ml-1">Sign in instead</Link>
            </p>
            
            {/* Footer Links */}
            <div className="mt-12 flex justify-center gap-6 text-on-surface-variant dark:text-slate-500 font-label-sm text-label-sm">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Register;
