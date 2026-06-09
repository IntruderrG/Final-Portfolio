import { Link } from 'react-router-dom';
import { 
  FaEnvelope, 
  FaPhone, 
  FaWhatsapp, 
  FaInstagram, 
  FaLinkedin, 
  FaJava, 
  FaReact, 
  FaHtml5, 
  FaCss3Alt,
  FaAws // <-- Added AWS Icon here
} from 'react-icons/fa';
import { 
  SiLeetcode, 
  SiJavascript, 
  SiCplusplus, 
  SiPostman, 
  SiMongodb 
} from 'react-icons/si';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 font-sans border-t-[8px] border-[#800000]">
      
      {/* ========================================
          TOP SECTION: 3 Columns (Connect, Projects, About)
          ======================================== */}
      <div className="w-[90%] mx-auto py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 border-b border-stone-700">
        
        {/* Column 1: Connect with me */}
        <div className="space-y-6">
          <h3 className="text-2xl font-serif text-white border-b border-stone-700 pb-2 inline-block">
            Connect with me
          </h3>
          <ul className="space-y-4 text-stone-400">
            <li>
              <a href="mailto:gdevtripathi@gmail.com" className="flex items-center gap-3 hover:text-[#800000] transition-colors group">
                <FaEnvelope className="text-xl group-hover:-translate-y-1 transition-transform" />
                gdevtripathi@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+918882601925" className="flex items-center gap-3 hover:text-[#800000] transition-colors group">
                <FaPhone className="text-xl group-hover:-translate-y-1 transition-transform" />
                (+91)-8882601925
              </a>
            </li>
            <li>
              <a href="https://wa.me/919958414665" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#800000] transition-colors group">
                <FaWhatsapp className="text-xl group-hover:-translate-y-1 transition-transform" />
                (+91)-9958414665
              </a>
            </li>
          </ul>

          {/* Social Links */}
          <div className="flex gap-5 pt-4">
            <a href="#" className="text-stone-400 hover:text-[#800000] transition-colors transform hover:scale-110">
              <FaInstagram size={32} />
            </a>
            <a href="https://www.linkedin.com/in/gauravendra-dev-tripathi-35b086242/" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-[#800000] transition-colors transform hover:scale-110">
              <FaLinkedin size={32} />
            </a>
            <a href="https://leetcode.com/u/intruderr_g/" target="_blank" rel="noreferrer" className="text-stone-400 hover:text-[#800000] transition-colors transform hover:scale-110">
              <SiLeetcode size={32} />
            </a>
          </div>
        </div>

        {/* Column 2: Projects */}
        <div className="space-y-6">
          <h3 className="text-2xl font-serif text-white border-b border-stone-700 pb-2 inline-block">
            Featured Works
          </h3>
          <ul className="space-y-3 text-stone-400">
            <li>
              <Link to="/project/hackathon" className="hover:text-[#800000] hover:underline underline-offset-4 transition-all">
                E A S Y (OS Hackathon)
              </Link>
            </li>
            <li>
              <Link to="/project/cyberwarden" className="hover:text-[#800000] hover:underline underline-offset-4 transition-all">
                CYBERWARDEN
              </Link>
            </li>
            <li>
              <Link to="/project/happy" className="hover:text-[#800000] hover:underline underline-offset-4 transition-all">
                H A P P Y
              </Link>
            </li>
            <li>
              <Link to="/project/dhuan" className="hover:text-[#800000] hover:underline underline-offset-4 transition-all">
                D H U A N
              </Link>
            </li>
            <li>
              <Link to="/handbook" className="hover:text-[#800000] hover:underline underline-offset-4 transition-all">
                Engineering Handbook
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: About */}
        <div className="space-y-6">
          <h3 className="text-2xl font-serif text-white border-b border-stone-700 pb-2 inline-block">
            About
          </h3>
          <p className="text-stone-400 leading-relaxed text-[15px] text-justify">
            I'm <strong className="text-white">Gauravendra</strong>, an AI/ML engineering student at <strong className="text-white">Vellore Institute of Technology</strong> and a passionate <strong className="text-[#800000]">Cloud-Native Full Stack Developer</strong>. I specialize in building highly scalable web applications leveraging AWS, FastAPI, and the MERN stack. With a strong foundation in <strong className="text-white">DSA, AWS, and Java</strong>, I thrive on architecting resilient solutions and tackling complex engineering challenges.
          </p>
        </div>

      </div>

      {/* ========================================
          MIDDLE SECTION: Tech Stack Icons
          ======================================== */}
      <div className="w-[90%] mx-auto py-8 border-b border-stone-800">
        <ul className="flex flex-wrap justify-center items-center gap-6 md:gap-10 text-stone-500">
          <li className="hover:text-[#F7DF1E] transition-colors" title="JavaScript"><SiJavascript size={45} /></li>
          <li className="hover:text-[#00599C] transition-colors" title="C++"><SiCplusplus size={45} /></li>
          <li className="hover:text-[#5382a1] transition-colors" title="Java"><FaJava size={45} /></li>
          {/* Added AWS Icon */}
          <li className="hover:text-[#FF9900] transition-colors" title="AWS"><FaAws size={45} /></li>
          <li className="hover:text-[#FF6C37] transition-colors" title="Postman"><SiPostman size={45} /></li>
          <li className="hover:text-[#61DAFB] transition-colors" title="React"><FaReact size={45} /></li>
          <li className="hover:text-[#47A248] transition-colors" title="MongoDB"><SiMongodb size={45} /></li>
          <li className="hover:text-[#E34F26] transition-colors" title="HTML5"><FaHtml5 size={45} /></li>
          <li className="hover:text-[#1572B6] transition-colors" title="CSS3"><FaCss3Alt size={45} /></li>
        </ul>
      </div>

      {/* ========================================
          BOTTOM SECTION: Developed By
          ======================================== */}
      <div className="w-[90%] mx-auto py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
        <div className="font-serif italic">
          Designed & Developed by: <strong className="text-white not-italic font-sans tracking-wide"> Gauravendra Dev Tripathi</strong>
        </div>
        <div>
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </div>
      </div>

    </footer>
  );
};

export default Footer;