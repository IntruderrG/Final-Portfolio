import React from 'react';
import name from '/Logo1.png'
import { useLottie } from "lottie-react";
import helpCenterAnimation from '../assets/questionmark.json';
// import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  // const navigate = useNavigate();

  const options = {
    animationData: helpCenterAnimation,
    loop: true,
    autoplay: true
  }

  const { View } = useLottie(options);

  return (
    // THE 3D NAVBAR TRICK: 
    // 1. bg-gradient-to-b (Simulates overhead lighting)
    // 2. The massive shadow array creates the highlight, the physical thickness, and the shadow cast on the page.
    <nav className="w-full h-[10vh] min-h-[70px] flex items-center justify-between px-8 bg-gradient-to-b from-white via-white to-stone-100 shadow-[0_15px_30px_-5px_rgba(128,0,0,0.08),inset_0_-4px_0_rgba(128,0,0,0.06),inset_0_2px_0_rgba(255,255,255,1)] sticky top-0 z-50 border-b border-[#800000]/10">
      
      {/* Logo Section */}
      <div className="flex items-center text-2xl font-bold text-gray-800">
        <a href='/'>
          <img 
            src={name} 
            alt="Logo" 
            // Added a subtle drop shadow to the logo so it also pops off the 3D bar
            className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain transition-transform duration-300 hover:scale-105 drop-shadow-sm" 
          />
        </a>
      </div>

      {/* Navigation Links */}
      <ul className="hidden md:flex gap-8 items-center list-none">
        {['Home', 'About', 'Projects', 'Blogs', 'Skills'].map((item) => (
          <li key={item}>
            <a 
              href={`#${item.toLowerCase()}`} 
              className="text-gray-600 font-medium hover:text-[#800000] transition-colors duration-300 text-lg relative group py-1 "
            >
              {item}
              {/* Added a tiny shadow to the underline to match the 3D theme */}
              <span className="absolute left-0 right-0 bottom-[-4px] h-[2px] bg-[#800000] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left shadow-[0_2px_4px_rgba(128,0,0,0.4)]"></span>
            </a>
          </li>
        ))}
      </ul>

      {/* Lottie Animation Button (Keeping your 3D button effect) */}
      <div className="hidden md:block pl-6 border-l border-gray-200/60">
        <a href="/info" className="block outline-none">
          <div className="w-12 h-12 flex items-center justify-center rounded-full   shadow-[0_2px_5px_rgba(0,0,0,0.05),inset_0_-2px_0_rgba(128,0,0,0.15)] hover:shadow-[0_4px_8px_rgba(128,0,0,0.1),inset_0_-2px_0_rgba(128,0,0,0.2)] hover:-translate-y-[1px] active:shadow-[inset_0_2px_4px_rgba(128,0,0,0.1)] active:translate-y-[1px] transition-all duration-300">
            {View}
          </div>
        </a>
      </div>
      
    </nav>
  );
};

export default Navbar;