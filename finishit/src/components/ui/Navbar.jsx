import React from 'react';

const Navbar = () => {
  return (
    <nav className="absolute top-0 inset-x-0 z-50 flex items-center justify-between px-8 py-6">
      <div className="text-white font-semibold text-xl tracking-tight">
        FinishIt
      </div>
      
      <div className="hidden md:flex items-center gap-6 bg-white/5 backdrop-blur-md rounded-full px-6 py-2.5 border border-white/5 text-sm text-white/70">
        <a href="#" className="hover:text-white transition-colors">Services</a>
        <a href="#" className="hover:text-white transition-colors">How it works</a>
        <a href="#" className="hover:text-white transition-colors">AI Security</a>
        <a href="#" className="hover:text-white transition-colors">Integrations</a>
        <a href="#" className="hover:text-white transition-colors">Resources</a>
      </div>
      
      <div>
        <a 
          href="https://finishit-tau.vercel.app/login" 
          className="group relative flex items-center justify-center bg-white text-black px-5 py-2.5 rounded-full text-sm font-medium overflow-hidden transition-colors duration-300 hover:text-white"
        >
          {/* Liquid fill overlay */}
          <div className="absolute left-0 top-[100%] w-full h-[150%] bg-primary rounded-t-[50%] group-hover:top-0 group-hover:rounded-t-none transition-all duration-500 ease-out z-0" />
          
          <span className="relative z-10 flex items-center gap-2">
            Get started
          </span>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
