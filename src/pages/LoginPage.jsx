import { useState } from 'react';
import { motion } from 'framer-motion'; 
import logo from '../assets/logo.png'; 

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#0a0f1a] overflow-hidden">
      
      {/* BACKGROUND ANIMATION : Des orbes qui bougent lentement */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px]"
      />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-md p-6"
      >
        <div className="bg-[#111827]/80 backdrop-blur-2xl rounded-[2.5rem] p-10 border border-white/10 shadow-2xl">
          
          {/* LOGO ANIMÉ */}
          <div className="flex flex-col items-center mb-10">
            <motion.div 
              whileHover={{ scale: 1.1 }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <div className="absolute inset-0 bg-blue-500/30 blur-2xl rounded-full"></div>
              <img src={logo} alt="RD Logo" className="relative w-28 h-28 object-contain" />
            </motion.div>
            
            <h1 className="mt-6 text-3xl font-black bg-gradient-to-r from-white via-blue-200 to-slate-500 bg-clip-text text-transparent">
              RD ENGINE
            </h1>
            <div className="h-[2px] w-12 bg-blue-500 mt-2 rounded-full shadow-[0_0_10px_#3b82f6]"></div>
          </div>

          <form className="space-y-6">
            <div className="group">
              <input 
                type="email" 
                placeholder="Identity Email" 
                className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-600"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="group">
              <input 
                type="password" 
                placeholder="Security Key" 
                className="w-full bg-black/40 border border-white/5 rounded-2xl p-4 text-white outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-600"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {/* BOUTON INITIALIZE AVEC EFFET DE GLISSEMENT */}
            <motion.button 
              whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-lg shadow-blue-900/20 transition-all uppercase tracking-widest text-sm"
            >
              Initialize Access
            </motion.button>
          </form>

          {/* LIENS ADDITIONNELS */}
          <div className="mt-10 space-y-4 text-center">
            <p className="text-slate-500 text-xs font-medium uppercase tracking-tight">
              Don't have access? <span className="text-blue-400 cursor-pointer hover:text-white transition">Request Account</span>
            </p>
            <div className="flex justify-center items-center space-x-6">
              <button className="text-[10px] text-slate-600 hover:text-blue-300 transition uppercase tracking-tighter">Encrypted Reset</button>
              <div className="w-1 h-1 bg-slate-800 rounded-full"></div>
              <button className="text-[10px] text-slate-600 hover:text-blue-300 transition uppercase tracking-tighter">System Status</button>
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}