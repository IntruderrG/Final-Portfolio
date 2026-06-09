import { useState, useEffect } from 'react';
import { FaPhone, FaRegEnvelope } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'
  const [typedMessage, setTypedMessage] = useState('');
  
  const fullSuccessMessage = "Thanks for your query. We have sent your mail to the developer. He will get in touch with you shortly.";

  // Typewriter Effect Logic
  useEffect(() => {
    if (status === 'success') {
      let currentLength = 0;
      setTypedMessage('');
      
      const typingInterval = setInterval(() => {
        setTypedMessage(fullSuccessMessage.substring(0, currentLength + 1));
        currentLength++;
        
        if (currentLength >= fullSuccessMessage.length) {
          clearInterval(typingInterval);
        }
      }, 40); // Adjust typing speed here (lower is faster)

      return () => clearInterval(typingInterval);
    }
  }, [status]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    // ============================================================
    // 🟢 ACTIVE MOCK LOGIC (For testing the typewriter effect)
    // ============================================================
    setTimeout(() => {
      setStatus('success');
    }, 1500); // Simulates a 1.5 second server response time


    // ============================================================
    // 🔴 REAL BACKEND LOGIC (Uncomment when FastAPI is ready)
    // ============================================================
    /*
    try {
      const response = await fetch('YOUR_BACKEND_API_ENDPOINT/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        // Request was successful
        setStatus('success');
      } else {
        // Handle server errors (e.g., 400, 500)
        console.error("Server responded with an error:", response.status);
        alert("Something went wrong. Please try again.");
        setStatus('idle');
      }
    } catch (error) {
      // Handle network errors (e.g., CORS, server down)
      console.error("Network error while sending message:", error);
      alert("Failed to connect to the server. Please check your internet connection.");
      setStatus('idle');
    }
    */
  };

  return (
    <section className="bg-[#fcfbf9] text-stone-800 font-sans border-t border-stone-200">
      <div className="w-[90%] mx-auto py-16 lg:py-24">
        
        {/* Section Header */}
        <h2 className="text-4xl md:text-5xl font-serif text-stone-900 pb-3 mb-12 relative border-b border-stone-200">
          Get In Touch
          <span className="absolute bottom-[-1px] left-0 w-20 h-[3px] bg-[#800000]"></span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* ========================================
              LEFT COLUMN: Contact Information
              ======================================== */}
          <div className="lg:col-span-2 space-y-8">
            <div className="text-[17px] leading-[1.8] text-stone-700 mb-8">
              <p>
                Whether you have a question about my architecture designs, want to discuss a potential cloud deployment, or just want to connect regarding AI/ML engineering, my inbox is open.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email Block */}
              <div className="flex items-start gap-4 p-5 bg-white border border-stone-200 shadow-[4px_4px_0px_rgba(128,0,0,0.08)] transition-transform hover:-translate-y-1 duration-300">
                <div className="bg-[#800000]/10 p-3 rounded-full text-[#800000]">
                  <FaRegEnvelope size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-1">Email Me</h4>
                  <a href="mailto:gdevtripathi@gmail.com" className="text-lg font-serif font-bold text-stone-900 hover:text-[#800000] transition-colors">
                    gdevtripathi@example.com
                  </a>
                </div>
              </div>

              {/* Phone Block */}
              <div className="flex items-start gap-4 p-5 bg-white border border-stone-200 shadow-[4px_4px_0px_rgba(128,0,0,0.08)] transition-transform hover:-translate-y-1 duration-300">
                <div className="bg-[#800000]/10 p-3 rounded-full text-[#800000]">
                  <FaPhone size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-stone-500 mb-1">Call Me</h4>
                  <a href="tel:+918882601925" className="text-lg font-serif font-bold text-stone-900 hover:text-[#800000] transition-colors">
                    +91 8882601925
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================
              RIGHT COLUMN: Contact Form / Success Msg
              ======================================== */}
          <div className="lg:col-span-3 bg-white p-8 md:p-10 border border-stone-200 shadow-[8px_8px_0px_rgba(128,0,0,0.12)] relative min-h-[400px] flex flex-col justify-center">
            
            {status === 'success' ? (
              // Typewriter Success Message State
              <div className="text-center px-4">
                <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-[#800000]/10 text-[#800000] mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <p className="text-2xl font-serif text-stone-800 leading-relaxed min-h-[100px]">
                  {typedMessage}
                  {/* Blinking cursor */}
                  <span className="animate-pulse border-r-2 border-[#800000] ml-1">&nbsp;</span>
                </p>
                <button 
                  onClick={() => {
                    setStatus('idle');
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="mt-8 text-sm font-bold uppercase tracking-widest text-[#800000] hover:text-stone-900 transition-colors border-b-2 border-transparent hover:border-stone-900 pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              // Form Input State
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest text-stone-500">Name</label>
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={status === 'submitting'}
                      className="w-full bg-[#fcfbf9] border border-stone-300 px-4 py-3 text-stone-900 focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] transition-colors disabled:opacity-50"
                      placeholder="Jane Doe"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-stone-500">Email Address</label>
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={status === 'submitting'}
                      className="w-full bg-[#fcfbf9] border border-stone-300 px-4 py-3 text-stone-900 focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] transition-colors disabled:opacity-50"
                      placeholder="jane@company.com"
                    />
                  </div>
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest text-stone-500">Message</label>
                  <textarea 
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'submitting'}
                    className="w-full bg-[#fcfbf9] border border-stone-300 px-4 py-3 text-stone-900 focus:outline-none focus:border-[#800000] focus:ring-1 focus:ring-[#800000] transition-colors resize-none disabled:opacity-50"
                    placeholder="Discussing cloud architecture..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full md:w-auto px-8 py-4 bg-[#800000] text-white font-bold tracking-widest uppercase text-sm hover:bg-stone-900 transition-colors flex items-center justify-center gap-3 disabled:bg-stone-400 disabled:cursor-not-allowed"
                >
                  {status === 'submitting' ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Transmitting...
                    </>
                  ) : (
                    'Dispatch Message'
                  )}
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;