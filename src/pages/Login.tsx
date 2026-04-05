import React from 'react';
import { 
  LayoutGrid, 
  Sparkles, 
  Gauge, 
  Mail, 
  Lock, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';

export const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col font-body text-on-surface">
      <main className="flex-grow flex items-center justify-center p-6 bg-geometric">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-surface-container-lowest rounded-[2.5rem] overflow-hidden shadow-2xl border border-outline-variant/10"
        >
          {/* Branding/Marketing Side */}
          <div className="hidden md:flex flex-col justify-between p-12 bg-primary text-on-primary relative overflow-hidden">
            <div className="z-10">
              <div className="flex items-center gap-3 mb-12">
                <div className="w-10 h-10 rounded-xl bg-tertiary-fixed flex items-center justify-center">
                  <LayoutGrid className="text-on-tertiary-fixed w-6 h-6" />
                </div>
                <span className="font-headline font-black text-2xl tracking-tight">Executive Atelier</span>
              </div>
              <h1 className="font-headline text-4xl font-extrabold leading-tight tracking-tight mb-6">
                Curate your <span className="text-tertiary-fixed">productivity</span> with architectural precision.
              </h1>
              <p className="text-on-primary-container text-lg max-w-xs leading-relaxed opacity-80">
                The professional workspace designed for high-impact decision makers.
              </p>
            </div>

            <div className="z-10 grid grid-cols-2 gap-4 mt-12">
              <div className="p-4 bg-primary-container rounded-2xl border border-white/5">
                <Sparkles className="text-tertiary-fixed w-6 h-6 mb-3" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-primary-container mb-1 opacity-60">Status</div>
                <div className="font-bold text-sm">Editorial Focus</div>
              </div>
              <div className="p-4 bg-primary-container rounded-2xl border border-white/5">
                <Gauge className="text-tertiary-fixed w-6 h-6 mb-3" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-on-primary-container mb-1 opacity-60">Metrics</div>
                <div className="font-bold text-sm">Peak Velocity</div>
              </div>
            </div>

            {/* Abstract background texture */}
            <div className="absolute -bottom-20 -right-20 w-96 h-96 rounded-full bg-primary-container opacity-50 blur-3xl"></div>
            <div 
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10 pointer-events-none mix-blend-overlay"
              style={{ 
                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuALDxu3cKSqMtBFFwi-yUMzcADiE7jPpprEzbh15ndL3hIY3MQiwughHEKLXC0_bLEbWLfdnA7Ts-GImhuOhsO41R36TDtcW0asX0B_fV3oen43hzxbrSN4e8nqUlq6ooways73Tw8SpKo8sEC0wkIMSdkvP3iGzxhQU5-y2MF2UtQKlfdyImxaKd9nCzsApad0EFNsKY3easKXgkbenzMJe-vRnwZrDKgVlUY0yVHwF6WA6XvErwfRPU3OYKhWXMr4uUyhrxDCOvw')",
                backgroundSize: 'cover'
              }}
            ></div>
          </div>

          {/* Login Form Side */}
          <div className="p-8 md:p-16 flex flex-col justify-center bg-surface-container-lowest">
            <div className="max-w-sm mx-auto w-full">
              <div className="mb-10">
                <h2 className="font-headline text-3xl font-extrabold text-primary mb-2">Welcome Back</h2>
                <p className="text-on-surface-variant font-medium">Please enter your credentials to access your atelier.</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Email Field */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant ml-1" htmlFor="email">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 group-focus-within:text-primary transition-colors" />
                    <input 
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-outline/50 outline-none" 
                      id="email" 
                      name="email" 
                      placeholder="executive@atelier.com" 
                      type="email"
                      required
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant" htmlFor="password">Password</label>
                    <a className="text-[10px] font-bold text-primary hover:underline uppercase tracking-widest" href="#">Forgot Password?</a>
                  </div>
                  <div className="relative group">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-outline w-5 h-5 group-focus-within:text-primary transition-colors" />
                    <input 
                      className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:ring-2 focus:ring-primary/20 transition-all text-on-surface placeholder:text-outline/50 outline-none" 
                      id="password" 
                      name="password" 
                      placeholder="••••••••" 
                      type="password"
                      required
                    />
                  </div>
                </div>

                {/* Remember Me */}
                <div className="flex items-center gap-3 px-1">
                  <input 
                    className="w-5 h-5 rounded border-outline-variant text-primary focus:ring-primary/20 cursor-pointer" 
                    id="remember" 
                    name="remember" 
                    type="checkbox"
                  />
                  <label className="text-sm font-medium text-on-surface-variant cursor-pointer select-none" htmlFor="remember">
                    Stay signed in for 30 days
                  </label>
                </div>

                {/* Submit */}
                <button 
                  className="w-full py-4 bg-primary text-on-primary font-headline font-bold rounded-full shadow-xl hover:shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-200 flex items-center justify-center gap-2 group" 
                  type="submit"
                >
                  <span>Login</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>

              {/* Social Logins */}
              <div className="mt-10">
                <div className="relative flex items-center mb-8">
                  <div className="flex-grow border-t border-outline-variant opacity-30"></div>
                  <span className="flex-shrink mx-4 text-[10px] font-bold text-outline uppercase tracking-widest">Or continue with</span>
                  <div className="flex-grow border-t border-outline-variant opacity-30"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-surface-container-low rounded-full hover:bg-surface-container-high transition-all border border-outline-variant/10 group active:scale-95">
                    <img 
                      alt="Google" 
                      className="w-5 h-5" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZia3jXRZbQ1r4vi_x8g5Wv1ugmriC_BkxI0avbzb0ZcxipGmwKkiM5lVUIqYLHwIPA_nNiBj54KfgiEdq52IHM9lS1gmf8CVenyaAuUTiSTi6Gc05oZZkE7LLEvv9FiN4kSGWVcrK2bKlcfxLnsqDloF-4qVliMVYCPAmLnaqkFol-Z7UAjHxAhnMFuogdoqUTzxfRTe8xpU_5TQe3YA-UUQKvPx73fk4eBfr2GroKtKEv3UFQ2ZegoHUNS1kd_NG9T5AZD-tTsE"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">Google</span>
                  </button>
                  <button className="flex items-center justify-center gap-3 py-3.5 px-4 bg-surface-container-low rounded-full hover:bg-surface-container-high transition-all border border-outline-variant/10 group active:scale-95">
                    <img 
                      alt="Microsoft" 
                      className="w-5 h-5" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuADOVESnc4sL4-edvwV7EOmWVaXf1Fn8ctwaHZ6-lnboyIhP8x1iW0ykjz4DJANAgZRcvf1T_uCExRkJNMfXO1IcQSEZcihFwRFgsSz63b7rLlJ-Gr8eTB9TqpSWVUHAT5VuYSTMtn6cP778-hsMB1f5c1fm1hJwUEFZoBzPDuTwzdSFmSLYIIg79bN0CHq4N7RAuMKGhbkG4tLT6OlhovwvulI4p0t5fHPV1oFpUfC14YXyxLqyWDuWlFvHdt8d9n8yHV1jUKsm80"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-xs font-bold text-primary uppercase tracking-widest">Microsoft</span>
                  </button>
                </div>
              </div>

              <div className="mt-12 text-center">
                <p className="text-sm text-on-surface-variant">
                  New to the Atelier? <Link className="text-primary font-bold hover:underline inline-flex items-center gap-1" to="/signup">Request Access <ChevronRight className="w-3 h-3" /></Link>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low flex flex-col md:flex-row justify-between items-center px-8 py-12 w-full text-sm border-t border-outline-variant/10">
        <div className="flex flex-col md:flex-row items-center gap-6 mb-4 md:mb-0">
          <span className="text-lg font-bold text-primary">Executive Atelier</span>
          <span className="text-on-surface-variant opacity-60">© 2026 Executive Atelier. All rights reserved.</span>
        </div>
        <div className="flex gap-8">
          <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100 font-medium" href="#">Privacy Policy</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100 font-medium" href="#">Terms of Service</a>
          <a className="text-on-surface-variant hover:text-primary transition-colors opacity-80 hover:opacity-100 font-medium" href="#">Help Center</a>
        </div>
      </footer>
    </div>
  );
};
