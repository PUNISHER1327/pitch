import React from 'react';
import { ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative w-full bg-background pt-20">
      
      <div className="relative w-full bg-black rounded-t-[3rem] overflow-hidden">
        
        {/* The background image that defines the height */}
        <img 
          src="/footer.png" 
          alt="Footer design" 
          className="w-full h-[90vh] block relative z-0"
        />
        {/* Gradient transition just in case to blend text area into the bottom black portion */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-transparent to-transparent pointer-events-none z-10" />
        
        {/* Content overlaid on the bottom portion */}
        <div className="absolute bottom-0 left-0 w-full  md:pb-4 z-20">
          <div className="container mx-auto px-6 relative">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2">
                <h3 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2 text-white">
                  <span className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
                    <div className="w-3 h-3 bg-black rounded-sm" />
                  </span>
                  FinishIt
                </h3>
                <p className="text-white/60 max-w-sm ">
                  The ultimate AI workspace for developers to track growth, master interviews, and stay accountable.
                </p>
                <div className="flex items-center gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:bg-primary/20 hover:text-primary transition-colors backdrop-blur-md">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:bg-primary/20 hover:text-primary transition-colors backdrop-blur-md">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/50 hover:bg-primary/20 hover:text-primary transition-colors backdrop-blur-md">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-white ">Product</h4>
                <ul className="flex flex-col gap-3 text-white/60 text-sm">
                  <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Interviews</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Leaderboard</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Changelog</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-white">Legal</h4>
                <ul className="flex flex-col gap-3 text-white/60 text-sm">
                  <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                </ul>
              </div>
            </div>
            
            <div className=" border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
              <p>© 2026 FinishIt. All rights reserved.</p>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                All systems operational
              </div>
            </div>
          </div>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes sweep {
          0% { transform: translateX(-100%) skewX(12deg); }
          100% { transform: translateX(200%) skewX(12deg); }
        }
      `}} />
    </footer>
  );
};

export default Footer;
