import React from 'react';
import { 
  Sparkles, 
  User, 
  Mail, 
  Lock, 
  ArrowRight, 
  LogIn
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';

export const Signup = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate signup
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-surface font-body text-on-surface antialiased overflow-hidden">
      {/* Primary Layout: Asymmetric Split Screen */}
      <main className="min-h-screen flex flex-col md:flex-row">
        {/* Left Column: Branding and Aesthetic Canvas */}
        <motion.section 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="hidden md:flex md:w-5/12 executive-gradient p-12 flex-col justify-between relative overflow-hidden"
        >
          <div className="z-10">
            <h1 className="text-3xl font-headline font-black tracking-tight text-white mb-2">Executive Atelier</h1>
            <p className="text-on-primary-container font-medium max-w-xs opacity-80">Curating high-performance workflows for the modern leader.</p>
          </div>
          
          <div className="z-10">
            <div className="mb-8">
              <Sparkles className="text-tertiary-fixed w-10 h-10 mb-4" />
              <h2 className="text-white font-headline text-2xl font-bold mb-4">Precision productivity starts here.</h2>
              <p className="text-on-primary-container text-sm leading-relaxed opacity-80">
                Join an exclusive network of professionals who treat their time as their most valuable asset. Experience the Atelier difference.
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <img 
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-primary-container object-cover" 
                    src={`https://picsum.photos/seed/signup${i}/100/100`}
                    alt={`Industry leader ${i}`}
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <span className="text-xs text-on-primary-container font-medium opacity-80">Joined by 12k+ industry leaders</span>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-tertiary-container/20 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[-5%] left-[-5%] w-64 h-64 bg-primary-fixed-dim/10 rounded-full blur-[80px]"></div>
        </motion.section>

        {/* Right Column: Registration Logic */}
        <section className="flex-1 flex items-center justify-center p-6 md:p-12 lg:p-24 bg-surface relative">
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full max-w-md space-y-10"
          >
            {/* Mobile Header */}
            <div className="md:hidden mb-8">
              <h1 className="text-2xl font-headline font-black tracking-tight text-primary">Executive Atelier</h1>
            </div>

            <div className="space-y-2">
              <h2 className="text-4xl font-headline font-bold tracking-tight text-primary">Create Account</h2>
              <p className="text-on-surface-variant font-medium">Begin your curated experience today.</p>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              {/* Full Name Field */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1" htmlFor="full_name">Full Name</label>
                <div className="relative group">
                  <input 
                    className="w-full bg-surface-container-highest border-none rounded-2xl px-4 py-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                    id="full_name" 
                    name="full_name" 
                    placeholder="Alexander Hamilton" 
                    type="text"
                    required
                  />
                  <User className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/40 group-focus-within:text-primary transition-colors w-5 h-5" />
                </div>
              </div>

              {/* Business Email Field */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1" htmlFor="email">Business Email</label>
                <div className="relative group">
                  <input 
                    className="w-full bg-surface-container-highest border-none rounded-2xl px-4 py-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                    id="email" 
                    name="email" 
                    placeholder="alex@atelier.com" 
                    type="email"
                    required
                  />
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/40 group-focus-within:text-primary transition-colors w-5 h-5" />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1" htmlFor="password">Password</label>
                <div className="relative group">
                  <input 
                    className="w-full bg-surface-container-highest border-none rounded-2xl px-4 py-4 text-on-surface placeholder:text-outline/50 focus:ring-2 focus:ring-primary/20 transition-all outline-none" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••••••" 
                    type="password"
                    required
                  />
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-outline/40 group-focus-within:text-primary transition-colors w-5 h-5" />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start space-x-3">
                <div className="flex items-center h-5">
                  <input 
                    className="h-5 w-5 rounded border-none bg-surface-container-highest text-primary focus:ring-primary/20 cursor-pointer" 
                    id="terms" 
                    name="terms" 
                    type="checkbox"
                    required
                  />
                </div>
                <div className="text-xs leading-tight">
                  <label className="text-on-surface-variant font-medium cursor-pointer select-none" htmlFor="terms">
                    I agree to the <a className="text-primary font-bold hover:underline" href="#">Terms of Service</a> and <a className="text-primary font-bold hover:underline" href="#">Privacy Policy</a>.
                  </label>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button 
                  className="executive-gradient w-full py-4 rounded-full text-white font-headline font-bold text-lg shadow-xl shadow-primary/20 hover:opacity-90 transition-all active:scale-[0.98] flex items-center justify-center space-x-2 group" 
                  type="submit"
                >
                  <span>Create Account</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </form>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant/30"></div>
              </div>
              <div className="relative flex justify-center text-[10px]">
                <span className="bg-surface px-4 text-on-surface-variant font-bold uppercase tracking-widest">Already a Member?</span>
              </div>
            </div>

            <div className="text-center">
              <Link 
                to="/login"
                className="inline-flex items-center space-x-2 text-primary font-headline font-bold hover:opacity-70 transition-opacity group"
              >
                <span>Login to Existing Account</span>
                <LogIn className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Footer Metadata */}
            <footer className="pt-8 text-center">
              <p className="text-[10px] text-on-surface-variant/60 font-bold uppercase tracking-[0.2em]">
                © 2026 Executive Atelier. Secure & Encrypted.
              </p>
            </footer>
          </motion.div>
        </section>
      </main>

      {/* Floating Background Textures (Canvas Level) */}
      <div className="fixed top-20 right-20 w-64 h-64 bg-secondary-container/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
      <div className="fixed bottom-20 left-1/2 w-96 h-96 bg-tertiary-fixed-dim/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
    </div>
  );
};
