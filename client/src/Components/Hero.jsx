import { useState, useEffect } from 'react';
import { HiInformationCircle } from 'react-icons/hi';
import { Link } from 'react-router-dom'; // 1. Import Link from React Router

const Hero = () => {
  const slides = ["<हैलो वर्ल्ड>", "<Hello World>", "<Hola Mundo>", "<Bonjour le monde>"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className=" min-h-[90vh] w-full flex flex-col items-center justify-center bg-white px-4 overflow-hidden">
      
      {/* Slider: Responsive heights and text sizes */}
      <div className="w-full max-w-6xl overflow-hidden relative mb-6">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((text, i) => (
            <p 
              key={i} 
              className="text-4xl sm:text-6xl lg:text-8xl font-bold h-40 sm:h-32 lg:h-40 w-full flex-shrink-0 flex items-center justify-center text-black truncate"
            >
              {text}
            </p>
          ))}
        </div>
      </div>

      {/* Main Content: Responsive text scaling and line break for mobile */}
      <div className="top text-center mb-6 px-2">
        <p className="text-2xl sm:text-3xl lg:text-5xl text-gray-800 font-bold [text-shadow:_0_4px_8px_rgb(0_0_0_/_30%)] leading-snug">
          I am <span className="text-[#800000] font-semibold">Gauravendra</span>. 
          <br className="block sm:hidden" /> I'm a <span className="text-[#800000] font-semibold">Cloud Native</span> full stack developer.
        </p>
      </div>

      {/* Bottom Text: Responsive spacing and text wrapping */}
      <div className="bottom text-center space-y-1 text-gray-700 text-base sm:text-xl lg:text-2xl max-w-8xl px-2">
        <p>
          I'm passionate about creating fluid digital experiences and I want to use technology to make people's life more fulfilling.
        </p>
        <p className="text-sm sm:text-lg flex flex-wrap items-center justify-center gap-1">
          <span>
            Currently I am a student at <strong>Vellore Institute of Technology, India</strong> pursuing a <strong>BTech degree, in Artificial Intelligence and Machine Learning</strong>.
          </span>
          
          {/* 2. Wrap the icon in a Link component pointing to your Info route */}
          <Link 
            to="/info" 
            className="inline-block cursor-pointer text-[#800000] hover:text-black transition-colors flex-shrink-0 ml-1"
            title="Read more about me"
          >
            <HiInformationCircle size={28} />
          </Link>

        </p>
      </div>
    </section>
  );
};

export default Hero;