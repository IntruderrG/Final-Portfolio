import { 
  FaCubes,
  FaServer,
  FaCode,
  FaTrophy
} from 'react-icons/fa';
// import myimg from "/Gauravimg.jpeg";
import { useNavigate } from 'react-router-dom';
import Contact from './Contact';

const InfoPage = () => {
  const navigate=useNavigate();

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-stone-800 font-sans selection:bg-[#800000] selection:text-white border-t-[12px] border-[#800000]">
      
      {/* ========================================
          MAIN CONTENT AREA (Left-aligned, 90% Width)
          ======================================== */}
      <div className="w-[90%] mx-auto py-10 md:py-16 lg:py-20">
        
        {/* Article Title */}
        <h1 className="text-5xl md:text-6xl font-serif text-stone-900 pb-4 mb-8 relative border-b border-stone-200">
          Gauravendra Dev Tripathi
          {/* Maroon Accent Line */}
          <span className="absolute bottom-[-1px] left-0 w-24 h-[3px] bg-[#800000]"></span>
        </h1>

        {/* ========================================
            FRAMED IMAGE (Far Right Float)
            ======================================== */}
        <aside className="w-full sm:w-[350px] sm:float-right sm:ml-12 mb-8 bg-white p-3 border border-stone-200 shadow-[8px_8px_0px_rgba(128,0,0,0.12)] clear-right transition-transform hover:-translate-y-1 hover:shadow-[10px_10px_0px_rgba(128,0,0,0.2)] duration-300">
          <img 
            src="/Gauravimg.jpeg" 
            alt="Gauravendra" 
            className="w-full h-[380px] object-cover object-top border border-stone-100 grayscale-[10%]"
            style={{ objectPosition: '50% 15%' }} 
          />
          <div className="text-right text-xs font-serif italic text-[#800000]/70 mt-3 pr-1">
          </div>
        </aside>

        {/* ========================================
            LEAD PARAGRAPHS (Expanded Editorial Style)
            ======================================== */}
        <div className="text-[17px] leading-[1.8] space-y-5 text-stone-700">
          <p>
            <span className="font-serif font-bold text-2xl text-[#800000] mr-[2px]">I</span>
            am <b className="text-stone-900 tracking-wide">Gauravendra Dev Tripathi</b>, an AI/ML engineering student and a <span className="font-medium text-[#800000] decoration-[#800000]/40 hover:underline underline-offset-4 cursor-pointer" title="Full Stack Developer">Cloud-Native Full Stack Engineer</span>. I am driven by a relentless focus on building scalable, resilient applications that bridge the gap between robust <span className="font-medium text-[#800000] decoration-[#800000]/40 hover:underline underline-offset-4 cursor-pointer">system administration</span> and fluid web interfaces. My engineering philosophy centers on creating solutions that are not just functional, but architecturally sound from the ground up, heavily utilizing cloud infrastructure and machine learning endpoints to solve complex, real-world problems.
          </p>
          <p>
            My technical foundation is built on a deep understanding of core infrastructure. Backed by rigorous training, including advanced coursework in System Administration and IT Infrastructure Services, I approach the cloud not as a black box, but as a fully customizable engine. I dive deep into AWS—configuring high-availability EC2 environments, managing intricate S3 workflows, and writing precise, condition-based IAM policies that enforce absolute security protocols at the architectural level.
          </p>
          <p>
            Beyond infrastructure, I am deeply passionate about the intersection of artificial intelligence and modern web development. Whether I am architecting a low-latency WebRTC video conferencing tool, deploying a FastAPI-powered RandomForest backend for predictive safety alerts, or crafting highly responsive, fluid user interfaces with <span className="font-medium text-[#800000] decoration-[#800000]/40 hover:underline underline-offset-4 cursor-pointer">React and Vite</span>, my focus remains constant. I aim to write clean, maintainable code that performs seamlessly under pressure and scales effortlessly with user demand.
          </p>
          <p>
            I approach software engineering with the same discipline and consistency I apply to every aspect of my life. I don't just build to meet the standard; I engineer systems designed to stand out from the crowd. I am constantly experimenting with new system designs, optimizing backend endpoints, and pushing the boundaries of what modern cloud-native architecture can achieve.
          </p>
        </div>

        {/* ========================================
            SECTION 1: Core Competencies
            ======================================== */}
        <h2 className="text-3xl font-serif text-stone-900 pb-2 mt-16 mb-6 relative border-b border-stone-200 clear-both">
          Core Competencies
          <span className="absolute bottom-[-1px] left-0 w-16 h-[2px] bg-[#800000]"></span>
        </h2>
        
        <div className="text-[16px] leading-[1.8] space-y-8 text-stone-700">
          <div>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-stone-900">
              <FaCubes className="text-[#800000]/80 text-lg" /> AWS & Cloud Infrastructure
            </h3>
            <p>
              I have extensive hands-on experience in cloud environments. I am proficient in deploying and troubleshooting <span className="font-medium text-[#800000] decoration-[#800000]/40 hover:underline underline-offset-4 cursor-pointer">Node.js</span> instances on <span className="font-medium text-[#800000] decoration-[#800000]/40 hover:underline underline-offset-4 cursor-pointer">Amazon EC2</span>, managing S3 buckets, and configuring Simple Notification Service (SNS). Furthermore, I am highly skilled in crafting precise IAM security policies, including complex IP-based conditions to ensure strict architectural safety.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-stone-900">
              <FaServer className="text-[#800000]/80 text-lg" /> Systems Architecture
            </h3>
            <p>
              Backed by a strong foundation in System Administration and IT Infrastructure Services, I design high-level backend architectures built for high availability. I map out comprehensive system flows and integrate APIs securely to support complex deployments.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-stone-900">
              <FaCode className="text-[#800000]/80 text-lg" /> MERN Stack Mastery
            </h3>
            <p>
              I specialize in building dynamic, fluid user experiences using <span className="font-medium text-[#800000] decoration-[#800000]/40 hover:underline underline-offset-4 cursor-pointer">React</span> and Vite, paired with robust Express/Node.js backends. My expertise includes state management, component lifecycle, and integrating frontend interfaces seamlessly with diverse cloud and database endpoints.
            </p>
          </div>
        </div>

        {/* ========================================
            SECTION 2: Works & Achievements
            ======================================== */}
        <h2 className="text-3xl font-serif text-stone-900 pb-2 mt-16 mb-6 relative border-b border-stone-200 clear-both">
          Featured Works & Achievements
          <span className="absolute bottom-[-1px] left-0 w-16 h-[2px] bg-[#800000]"></span>
        </h2>

        <div className="text-[16px] leading-[1.8] space-y-8 text-stone-700">
          <div>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-3 text-stone-900">
              <FaTrophy className="text-[#800000]/80 text-lg" /> OS Hackathon 2025
            </h3>
            <p>
              I won the Champion Award at the OS Hackathon 2025 by engineering an innovative health and safety platform dedicated to elderly care. The system allows users to remotely track and monitor their aging parents' health vitals, featuring real-time AI-driven <b className="text-stone-900">Fall Detection</b> and automated emergency notification tools.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 mt-10 text-stone-900">Software Projects</h3>
            <ul className="space-y-5">
              
              {/* UPDATED: Practical Handbook & Documentation Entry */}
              <li className="pl-4 border-l-2 border-[#800000]/30 hover:border-[#800000] transition-colors duration-300">
                <b className="text-stone-900">Practical Engineering Handbook & Documentation:</b> Because resilient architecture requires robust explanation, I am actively authoring a comprehensive <span className='text-[#800000] cursor-pointer text-lg  hover:text-xl transition-all duration-300' onClick={() => navigate('/handbook')}>technical handbook </span>. This ongoing project goes beyond standard system flow diagrams; it explicitly details critical architectural problems I have encountered and breaks down their fixes into simple, easily understandable steps to ensure seamless maintainability.
              </li>

              <li className="pl-4 border-l-2 border-[#800000]/30 hover:border-[#800000] transition-colors duration-300">
                <b className="text-stone-900">Cyberwarden:</b> A fully cloud-native application I engineered specifically for Crowd Analysis and Management. Utilizing advanced cloud processing, this tool monitors density, predicts bottlenecks, and ensures safety protocols are maintained in high-traffic environments.
              </li>
              
              <li className="pl-4 border-l-2 border-[#800000]/30 hover:border-[#800000] transition-colors duration-300">
                <b className="text-stone-900">Happy:</b> A streamlined, low-latency one-to-one video conferencing tool. I built this to provide reliable and secure direct communication, focusing on UI fluidity and optimized data transfer across the web utilizing <span className="font-medium text-[#800000] decoration-[#800000]/40 hover:underline underline-offset-4 cursor-pointer">WebRTC</span> and WebSockets.
              </li>

              <li className="pl-4 border-l-2 border-[#800000]/30 hover:border-[#800000] transition-colors duration-300">
                <b className="text-stone-900">Dhuan:</b> The foundational project of my engineering journey. Dhuan utilizes basic machine learning models, specifically Linear Regression, to analyze and predict CO<sub className="text-xs">2</sub> emissions from various vehicles based on engine specifications.
              </li>
            </ul>
          </div>
        </div>

      </div>
      <Contact/>
    </div>
  );
};

export default InfoPage;