import React, { useState, useEffect, useRef } from 'react';
import cambridgeLogo from '../../assets/cam.png';
import federalLogo from '../../assets/fedral.jpg';

// ============================================================
// BACKEND CONFIGURATION - Update this URL for production
// ============================================================
//const BACKEND_URI = 'http://localhost:5000'; // Change this to your production URL when deploying
const BACKEND_URI = '';

const LandingPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    grade: '',
    program: 'Cambridge',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [counters, setCounters] = useState({
    students: 0,
    passRate: 0,
    nationalities: 0,
    satisfaction: 0,
  });
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  // Video reel data - YOUR ORIGINAL WORKING VIDEOS
  const videos = [
    { id: '-nVVfSHfoxM', title: 'Academic Counselor Explains Learning Approach' },
    { id: 'IZCBguoGZJA', title: 'Parent Testimonial' },
    { id: 'jTqBh_oRSZo', title: 'Student Success Story' },
  ];

  // Counter animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCounters();
        }
      },
      { threshold: 0.2 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const animateCounters = () => {
    const targets = {
      students: 2500,
      passRate: 98,
      nationalities: 15,
      satisfaction: 95,
    };
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounters({
        students: Math.round(progress * targets.students),
        passRate: Math.round(progress * targets.passRate),
        nationalities: Math.round(progress * targets.nationalities),
        satisfaction: Math.round(progress * targets.satisfaction),
      });

      if (step >= steps) {
        setCounters(targets);
        clearInterval(timer);
      }
    }, interval);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // UPDATED: Send email using backend and redirect to /thankyou without alert
// UPDATED: Send email using backend and redirect to /thankyou without alert
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch(`${BACKEND_URI}/api/send-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (data.success) {
      // Close modal and redirect to thankyou page without alert
      setIsModalOpen(false);
      window.location.href = '/thankyou';
    } else {
      // Only show error alert if there's an actual error
      throw new Error(data.message || 'Failed to send email');
    }
  } catch (error) {
    console.error('Error:', error);
    // Show error alert only for failures
    alert('⚠️ There was an error sending your request. Please try again or contact us directly at support@thelearninghubedu.com');
  } finally {
    setIsSubmitting(false);
  }
};

  // WhatsApp click handler
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      "Hi, I'd like to know more about admissions at The Learning Hub for my child."
    );
    window.open(`https://wa.me/971552920583?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#f0f4ff] font-sans antialiased">
      {/* ============================================================ */}
      {/* WHATSAPP BUTTON - Floating with subtle pulse */}
      {/* ============================================================ */}
      <button
        onClick={handleWhatsApp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 bg-[#25D366] hover:bg-[#1ebe5c] text-white py-3 px-4 rounded-full shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        <div className="relative">
          <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-300 rounded-full"></span>
        </div>
        <span className={`text-sm font-semibold whitespace-nowrap transition-all duration-300 ${isHovered ? 'max-w-[200px] opacity-100' : 'max-w-0 opacity-0'} overflow-hidden`}>
          Chat on WhatsApp
        </span>
        <span className="text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:hidden">
          WhatsApp
        </span>
      </button>

      {/* ============================================================ */}
      {/* MODAL FORM - Fully Responsive */}
      {/* ============================================================ */}
      {isModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsModalOpen(false);
          }}
        >
          <div className="bg-white rounded-2xl max-w-sm sm:max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-scaleIn my-8 max-h-[95vh] overflow-y-auto">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-gray-400 hover:text-gray-600 transition z-10"
            >
              <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0a1628] mb-1">Get a free admissions consultation</h3>
            <p className="text-gray-500 text-xs sm:text-sm mb-4 sm:mb-5">Fill in the form and our team will reach out within 24h.</p>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition"
                  placeholder="e.g. Ahmed Khan"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition"
                  placeholder="+971 50 123 4567"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition"
                  placeholder="Dubai, Abu Dhabi, etc."
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Child's Grade / Age *</label>
                <select
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  required
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition bg-white"
                >
                  <option value="">Select Grade</option>
                  <option value="Pre-Nursery (3-4)">Pre-Nursery (3-4)</option>
                  <option value="Early Years (4-6)">Early Years (4-6)</option>
                  <option value="Primary (1-5)">Primary (Grades 1-5)</option>
                  <option value="Lower Secondary (6-8)">Lower Secondary (Grades 6-8)</option>
                  <option value="Upper Secondary (9-12)">Upper Secondary (Grades 9-12)</option>
                  <option value="A Levels">A Levels</option>
                </select>
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">Program Interest</label>
                <select
                  name="program"
                  value={formData.program}
                  onChange={handleChange}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base border border-gray-200 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition bg-white"
                >
                  <option value="Cambridge">Cambridge (O/A Levels)</option>
                  <option value="Edexcel">Edexcel</option>
                  <option value="STEM">STEM Academy</option>
                  <option value="Coding">Coding & AI</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#0a1628] font-bold py-3 sm:py-3.5 rounded-xl shadow-lg shadow-yellow-500/30 transition-all duration-300 hover:shadow-xl disabled:opacity-70 text-sm sm:text-base"
              >
                {isSubmitting ? 'Sending...' : 'Book Your Child\'s Free Demo Class'}
              </button>
              <p className="text-center text-[10px] sm:text-xs text-gray-400 mt-2">
                Plans starting from AED 100/month — full fee breakdown shared on your consultation call.
              </p>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 1. HERO SECTION */}
      {/* ============================================================ */}
      <header className="relative bg-gradient-to-br from-[#0a1628] via-[#132044] to-[#1a2d5c] overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-400/5 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent"></div>

        <div className="container mx-auto px-4 py-12 md:py-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left - Hero Content */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <span className="text-white font-bold text-base sm:text-xl">TLH</span>
                </div>
                <div>
                  <span className="text-white font-bold text-base sm:text-xl tracking-tight">The Learning Hub</span>
                  <span className="block text-yellow-400 text-[10px] sm:text-xs font-semibold tracking-wider">ACCREDITED ONLINE SCHOOL</span>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-6 border border-white/10 shadow-lg">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-400 rounded-full shadow-lg shadow-emerald-400/50"></span>
                Admission Open 2026 - 2027 Limited Seats - Early enrollment closes soon
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                Accredited Online School <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500">
                  for Students in UAE
                </span>
              </h1>

              <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-[#0a1628] text-xs sm:text-sm font-bold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full shadow-lg shadow-yellow-500/30">
                  Cambridge
                </span>
                <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs sm:text-sm font-bold px-3 sm:px-4 py-1 sm:py-1.5 rounded-full shadow-lg shadow-blue-500/30">
                  Edexcel
                </span>
                <span className="text-white/40 text-xs sm:text-sm font-medium">|</span>
                <span className="text-white/90 text-xs sm:text-sm font-semibold">From Pre-Nursery to A Levels</span>
              </div>

              <p className="text-base sm:text-lg md:text-xl text-white/80 mt-3 sm:mt-4 max-w-lg leading-relaxed">
                Cambridge-aligned international education with live classes, STEM, AI, coding, and personalized academic support.
              </p>

              {/* UAE Trust Gap Fix */}
              <p className="text-xs sm:text-sm text-yellow-400/80 mt-2 max-w-lg leading-relaxed border-l-2 border-yellow-400/30 pl-3 sm:pl-4">
                Fully online school with a dedicated UAE admissions team — serving students across Dubai, Abu Dhabi, Sharjah & the wider Emirates.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap gap-3 sm:gap-4">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#0a1628] font-bold py-2.5 sm:py-3.5 px-5 sm:px-8 rounded-xl shadow-xl shadow-yellow-500/30 hover:shadow-2xl hover:shadow-yellow-500/40 transition-all duration-300 transform hover:scale-105 text-sm sm:text-base"
                >
                  Free Demo Classes
                </button>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-2.5 sm:py-3.5 px-5 sm:px-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 hover:border-white/30 text-sm sm:text-base"
                >
                  Book a Free Consultation
                </button>
              </div>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm text-white/70">
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                  Accredited International Curriculum
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Cambridge Standards
                </span>
                <span className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                  Globally Accepted Qualifications
                </span>
              </div>
            </div>

            {/* Right - Lead Capture Form with Urgency */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl shadow-2xl p-5 sm:p-6 md:p-8 border border-white/10">
              <div className="mb-3 sm:mb-4 bg-yellow-400/10 border border-yellow-400/20 rounded-lg px-3 sm:px-4 py-1.5 sm:py-2 text-center">
                <span className="text-yellow-400 text-[10px] sm:text-xs font-bold">🔶 Limited Seats — Early enrollment closes soon</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">Get a free admissions consultation</h3>
              <p className="text-white/60 text-xs sm:text-sm mb-4 sm:mb-5">Fill in the form and our team will reach out within 24h.</p>
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-white/80 mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition text-white placeholder-white/30"
                    placeholder="e.g. Ahmed Khan"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-white/80 mb-1">Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition text-white placeholder-white/30"
                    placeholder="+971 50 123 4567"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-white/80 mb-1">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition text-white placeholder-white/30"
                    placeholder="Dubai, Abu Dhabi, etc."
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-white/80 mb-1">Child's Grade / Age *</label>
                  <select
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    required
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition text-white"
                  >
                    <option value="" className="text-[#0a1628]">Select Grade</option>
                    <option value="Pre-Nursery (3-4)" className="text-[#0a1628]">Pre-Nursery (3-4)</option>
                    <option value="Early Years (4-6)" className="text-[#0a1628]">Early Years (4-6)</option>
                    <option value="Primary (1-5)" className="text-[#0a1628]">Primary (Grades 1-5)</option>
                    <option value="Lower Secondary (6-8)" className="text-[#0a1628]">Lower Secondary (Grades 6-8)</option>
                    <option value="Upper Secondary (9-12)" className="text-[#0a1628]">Upper Secondary (Grades 9-12)</option>
                    <option value="A Levels" className="text-[#0a1628]">A Levels</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-white/80 mb-1">Program Interest</label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-white/5 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-400/40 focus:border-yellow-400 outline-none transition text-white"
                  >
                    <option value="Cambridge" className="text-[#0a1628]">Cambridge (O/A Levels)</option>
                    <option value="Edexcel" className="text-[#0a1628]">Edexcel</option>
                    <option value="STEM" className="text-[#0a1628]">STEM Academy</option>
                    <option value="Coding" className="text-[#0a1628]">Coding & AI</option>
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#0a1628] font-bold py-2.5 sm:py-3.5 rounded-xl shadow-lg shadow-yellow-500/30 transition-all duration-300 hover:shadow-xl disabled:opacity-70 text-sm sm:text-base"
                >
                  {isSubmitting ? 'Sending...' : 'Book Your Child\'s Free Demo Class'}
                </button>
                <p className="text-center text-[10px] sm:text-xs text-white/40 mt-2">
                  Plans starting from AED 100/month — full fee breakdown shared on your consultation call.
                </p>
              </form>
            </div>
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* 2. SCHOOL CREDIBILITY & ACCREDITATION Section - With Logos */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8 sm:mb-10">
              <span className="inline-block bg-yellow-100 text-yellow-800 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full mb-3">Credibility</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0a1628]">Accreditation & Recognition</h2>
              <p className="text-gray-600 text-sm sm:text-base mt-2">Internationally recognized curriculum • Globally accepted qualifications</p>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-2xl mx-auto">
              <div className="bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-200 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center">
                <img src={cambridgeLogo} alt="Cambridge International" className="max-h-12 sm:max-h-16 object-contain mb-2" />
                <span className="text-xs font-semibold text-gray-700">Cambridge International</span>
              </div>
              <div className="bg-gray-50 p-6 sm:p-8 rounded-xl border border-gray-200 text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-center">
                <img src={federalLogo} alt="Federal Board of Education" className="max-h-12 sm:max-h-16 object-contain mb-2" />
                <span className="text-xs font-semibold text-gray-700">Federal Board of Education</span>
              </div>
            </div>

            <div className="mt-8 sm:mt-10 text-center">
              <p className="text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">University Pathways & Support</p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-6 items-center">
                <span className="bg-gray-50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-sm border border-gray-100 font-semibold text-[#0a1628] text-xs sm:text-sm">Pathway Support: UAE</span>
                <span className="bg-gray-50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-sm border border-gray-100 font-semibold text-[#0a1628] text-xs sm:text-sm">USA</span>
                <span className="bg-gray-50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-sm border border-gray-100 font-semibold text-[#0a1628] text-xs sm:text-sm">UK</span>
                <span className="bg-gray-50 px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-sm border border-gray-100 font-semibold text-[#0a1628] text-xs sm:text-sm">Canada</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. WHY PARENTS CHOOSE - With Animated Stats Strip */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 bg-[#f8faff]">
        <div className="container mx-auto px-4">
          {/* Stats Strip - Animated Counters */}
          <div ref={statsRef} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-6 mb-8 sm:mb-12 max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-center">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0a1628]">{counters.students}+</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Students Enrolled</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0a1628]">{counters.passRate}%</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Pass Rate</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0a1628]">{counters.nationalities}+</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Nationalities</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-[#0a1628]">{counters.satisfaction}%</p>
                <p className="text-[10px] sm:text-xs text-gray-500">Parent Satisfaction</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0a1628] mb-3 sm:mb-4">Why Parents Choose The Learning Hub</h2>
          <p className="text-center text-gray-500 text-sm sm:text-base mb-8 sm:mb-12 max-w-2xl mx-auto">Built on trust, credibility, academic outcomes, safety, and future opportunities</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { icon: '👨‍🏫', title: 'Qualified Teachers', desc: 'Certified international educators with Master\'s degrees' },
              { icon: '📚', title: 'Small Class Sizes', desc: 'Maximum 10-15 students per class' },
              { icon: '🎯', title: 'Live Classes', desc: 'Real-time interaction with teachers' },
              { icon: '🧪', title: 'STEM Integration', desc: 'Science, Technology, Engineering, Mathematics' },
              { icon: '🤖', title: 'AI & Coding', desc: 'Future-ready skills for careers' },
              { icon: '🛡️', title: 'Safe Environment', desc: 'Protected learning platform' },
              { icon: '📊', title: 'Personalized Support', desc: 'Individual attention & counselling' },
              { icon: '🎓', title: 'University Pathway', desc: 'Globally accepted qualifications' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-5 sm:p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
                <div className="text-3xl sm:text-4xl mb-2 sm:mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h4 className="font-bold text-[#0a1628] text-xs sm:text-sm">{item.title}</h4>
                <p className="text-gray-500 text-[10px] sm:text-xs mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. ACADEMIC PROGRAMS with Mid-page CTA */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0a1628] mb-3 sm:mb-4">Academic Programs</h2>
          <p className="text-center text-gray-500 text-sm sm:text-base mb-8 sm:mb-12">Comprehensive curriculum from Pre-Nursery to A Levels</p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-3 sm:p-4 rounded-xl border border-blue-200 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl mb-1">🧸</div>
              <h4 className="font-bold text-[#0a1628] text-[10px] sm:text-xs">Pre-Nursery</h4>
              <p className="text-gray-500 text-[8px] sm:text-[10px]">Ages 3-4</p>
            </div>
            <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-3 sm:p-4 rounded-xl border border-cyan-200 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl mb-1">🌱</div>
              <h4 className="font-bold text-[#0a1628] text-[10px] sm:text-xs">Early Years</h4>
              <p className="text-gray-500 text-[8px] sm:text-[10px]">Ages 4-6</p>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-3 sm:p-4 rounded-xl border border-indigo-200 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl mb-1">📖</div>
              <h4 className="font-bold text-[#0a1628] text-[10px] sm:text-xs">Primary</h4>
              <p className="text-gray-500 text-[8px] sm:text-[10px]">Grades 1-5</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-3 sm:p-4 rounded-xl border border-purple-200 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl mb-1">📐</div>
              <h4 className="font-bold text-[#0a1628] text-[10px] sm:text-xs">Lower Secondary</h4>
              <p className="text-gray-500 text-[8px] sm:text-[10px]">Grades 6-8</p>
            </div>
            <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-3 sm:p-4 rounded-xl border border-emerald-200 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl mb-1">🎓</div>
              <h4 className="font-bold text-[#0a1628] text-[10px] sm:text-xs">Upper Secondary</h4>
              <p className="text-gray-500 text-[8px] sm:text-[10px]">Grades 9-12</p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-3 sm:p-4 rounded-xl border border-amber-200 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              <div className="text-xl sm:text-2xl mb-1">🏆</div>
              <h4 className="font-bold text-[#0a1628] text-[10px] sm:text-xs">A Levels</h4>
              <p className="text-gray-500 text-[8px] sm:text-[10px]">Advanced</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto mt-3 sm:mt-4">
            <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-3 sm:p-5 rounded-xl border border-yellow-200 text-center font-bold text-yellow-800 text-[10px] sm:text-sm">STEM Academy</div>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-3 sm:p-5 rounded-xl border border-blue-200 text-center font-bold text-blue-800 text-[10px] sm:text-sm">Coding Academy</div>
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-3 sm:p-5 rounded-xl border border-purple-200 text-center font-bold text-purple-800 text-[10px] sm:text-sm">Robotics Program</div>
            <div className="bg-gradient-to-r from-emerald-50 to-emerald-100 p-3 sm:p-5 rounded-xl border border-emerald-200 text-center font-bold text-emerald-800 text-[10px] sm:text-sm">AI Program</div>
          </div>

          {/* Mid-page CTA #1 */}
          <div className="mt-8 sm:mt-12 max-w-3xl mx-auto bg-gradient-to-r from-yellow-50 to-yellow-100/50 rounded-2xl p-5 sm:p-8 border border-yellow-200 text-center">
            <p className="text-[#0a1628] font-medium text-sm sm:text-lg">
              Found the right program for your child? Book a free 15-minute consultation — we'll walk you through curriculum fit, fees, and enrollment steps.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-3 sm:mt-4 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#0a1628] font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-xl shadow-lg shadow-yellow-500/30 hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
            >
              Book a Free Consultation →
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. VIDEO TESTIMONIALS - Reel/Grid Design - YOUR ORIGINAL WORKING VIDEOS */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 bg-[#f8faff]">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0a1628] mb-3 sm:mb-4">Student & Parent Video Testimonials</h2>
          <p className="text-center text-gray-500 text-sm sm:text-base mb-8 sm:mb-12">Hear from our students and parents about their experience at The Learning Hub</p>

          {/* Video Reel Grid - YOUR ORIGINAL WORKING VIDEOS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
            {videos.map((video) => (
              <div key={video.id} className="group relative bg-black rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="aspect-[9/16] relative">
                  <iframe
                    className="w-full h-full absolute inset-0"
                    src={`https://www.youtube.com/embed/${video.id}?autoplay=0&rel=0&modestbranding=1`}
                    title={video.title}
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    sandbox="allow-same-origin allow-scripts allow-popups allow-forms allow-presentation"
                  ></iframe>
                  {/* Gradient overlay for title text readability */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4 pointer-events-none">
                    <p className="text-white text-xs sm:text-sm font-semibold">{video.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mid-page CTA #2 - After Videos */}
          <div className="mt-8 sm:mt-12 max-w-3xl mx-auto bg-gradient-to-r from-blue-50 to-indigo-50/50 rounded-2xl p-5 sm:p-8 border border-blue-200 text-center">
            <p className="text-[#0a1628] font-medium text-sm sm:text-lg">
              Join families across the UAE who chose The Learning Hub.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="mt-3 sm:mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-2.5 sm:py-3 px-6 sm:px-8 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
            >
              Enroll for a Free Demo Today
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. TECHNOLOGY & STEM ADVANTAGE */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-[#0a1628] to-[#1a2d5c] text-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-white mb-3 sm:mb-4">Technology & STEM Advantage</h2>
          <p className="text-center text-white/70 text-sm sm:text-base mb-8 sm:mb-12">Future-ready learning with cutting-edge tools</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
            {['Google Workspace', 'LMS', 'Virtual Labs', 'AI Tools', 'Augmented Reality', 'Virtual Reality', 'Digital Portfolios', 'Coding Platforms'].map((tech) => (
              <div key={tech} className="bg-white/5 backdrop-blur-sm p-3 sm:p-4 rounded-xl border border-white/10 text-center hover:bg-white/10 hover:border-yellow-400/30 transition-all duration-300">
                <p className="font-semibold text-white/90 text-xs sm:text-sm">{tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. ADMISSION PROCESS with CTA */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0a1628] mb-3 sm:mb-4">Admission Process</h2>
          <p className="text-center text-gray-500 text-sm sm:text-base mb-8 sm:mb-12">Simple 5-step enrollment journey</p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
            {['Submit Application', 'Consultation', 'Assessment', 'Enrollment', 'Start Learning'].map((step, i) => (
              <div key={i} className="relative">
                <div className="bg-gray-50 p-3 sm:p-4 rounded-xl border border-gray-100 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-yellow-400 to-yellow-500 text-[#0a1628] rounded-full flex items-center justify-center mx-auto mb-1 sm:mb-2 font-bold text-xs sm:text-sm shadow-lg shadow-yellow-500/30">
                    {i + 1}
                  </div>
                  <p className="font-semibold text-[#0a1628] text-[10px] sm:text-xs">{step}</p>
                </div>
                {i < 4 && <div className="hidden md:block absolute top-1/2 -right-2 w-3 sm:w-4 h-0.5 bg-yellow-400"></div>}
              </div>
            ))}
          </div>

          {/* CTA after Admission Process */}
          <div className="mt-8 sm:mt-10 text-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#0a1628] font-bold py-3 sm:py-4 px-8 sm:px-12 rounded-xl shadow-lg shadow-yellow-500/30 hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
            >
              Secure Your Free Trial Session
            </button>
            <p className="text-gray-500 text-xs sm:text-sm mt-3">
              Takes just 2 minutes. Our team will contact you within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. FAQ SECTION */}
      {/* ============================================================ */}
      <section className="py-12 sm:py-16 bg-[#f8faff]">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-center text-[#0a1628] mb-8 sm:mb-10">Frequently Asked Questions</h2>

          <div className="space-y-3 sm:space-y-4">
            {[
              { q: "Is this school recognised in UAE for university entry?", a: "Yes, we follow Cambridge and Edexcel curricula which are internationally recognized and accepted by all UAE universities and most global institutions. Our qualifications are fully accredited." },
              { q: "What happens if my child misses a live class?", a: "All sessions are recorded and available on our learning portal. Students can catch up at their convenience and also schedule 1-on-1 support sessions with teachers." },
              { q: "Can we switch from another curriculum mid-year?", a: "Absolutely. We have a dedicated transition program to help students adapt smoothly to Cambridge or Edexcel standards. Our academic team provides personalized guidance." },
              { q: "Do you provide transcripts / report cards?", a: "Yes, we issue official transcripts, detailed report cards, and progress reports regularly. These are recognized for university applications and transfers." },
              { q: "Are teachers qualified? Which country are they based in?", a: "All teachers are certified with Master's degrees or PhDs, with extensive international experience. They are based in the UK, UAE, Pakistan, and other countries, bringing global perspective." },
              { q: "How much does tuition cost?", a: "Fees vary by grade level and program (STEM Academy, Coding Academy, etc.). Plans start from AED 100/month. We'll share a full breakdown tailored to your child's grade during your free consultation." },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300">
                <h4 className="font-bold text-[#0a1628] text-sm sm:text-lg flex items-start gap-2 sm:gap-3">
                  <span className="text-yellow-500 mt-0.5 text-sm sm:text-base">Q:</span>
                  <span className="text-sm sm:text-base">{faq.q}</span>
                </h4>
                <p className="text-gray-600 mt-1 sm:mt-2 text-xs sm:text-sm leading-relaxed pl-6 sm:pl-8">
                  <span className="font-semibold text-yellow-600">A:</span> {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. URGENCY & FINAL CTA */}
      {/* ============================================================ */}
      <section id="apply" className="py-12 sm:py-16 bg-gradient-to-r from-[#0a1628] via-[#1a2d5c] to-[#0a1628] text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <span className="inline-block bg-yellow-400/20 text-yellow-400 text-[10px] sm:text-xs font-bold px-3 py-1 rounded-full mb-3 sm:mb-4 border border-yellow-400/30">Limited Seats — Early enrollment closes soon</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Admission Open 2026-2027</h2>
          <p className="text-white/80 text-sm sm:text-base max-w-2xl mx-auto mb-6 sm:mb-8">Early enrollment benefits available. Secure your child's future today at The Learning Hub.</p>
          <div className="flex flex-wrap gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#0a1628] font-bold py-2.5 sm:py-3.5 px-6 sm:px-8 rounded-xl shadow-xl shadow-yellow-500/30 hover:shadow-2xl hover:shadow-yellow-500/40 transition-all duration-300 hover:scale-105 text-sm sm:text-base"
            >
              Claim Your Free Demo Class
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-2.5 sm:py-3.5 px-6 sm:px-8 rounded-xl transition-all duration-300 border border-white/20 hover:border-white/30 text-sm sm:text-base"
            >
              Avail Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 10. FOOTER */}
      {/* ============================================================ */}
      <footer className="bg-[#0a1628] text-gray-400 py-8 sm:py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-lg shadow-yellow-500/30">
                  <span className="text-[#0a1628] font-bold text-xs sm:text-sm">TLH</span>
                </div>
                <span className="text-white font-bold text-base sm:text-lg">The Learning Hub</span>
              </div>
              <p className="text-xs sm:text-sm text-gray-400">Accredited Online School</p>
              <p className="text-xs sm:text-sm text-gray-400">From Pre-Nursery to A Levels</p>
              <p className="text-[10px] sm:text-xs text-gray-500 mt-2">Est. 2020 • Registered International School</p>
            </div>

            <div>
              <h5 className="text-white font-semibold text-sm sm:text-base mb-2">Contact</h5>
              <p className="text-xs sm:text-sm">📞 <a href="tel:+971552920583" className="hover:text-yellow-400 transition">+971 55 292 0583</a></p>
              <p className="text-xs sm:text-sm">✉️ <a href="mailto:support@thelearninghubedu.com" className="hover:text-yellow-400 transition">support@thelearninghubedu.com</a></p>
              <p className="text-xs sm:text-sm mt-1">📍 C-56D phase 5 DHA Karachi</p>
              <p className="text-[10px] sm:text-xs text-yellow-400/70 mt-2">UAE Admissions: +971 55 292 0583 | Global Ops: Karachi, Pakistan</p>
            </div>

            <div>
              <h5 className="text-white font-semibold text-sm sm:text-base mb-2">Quick Links</h5>
              <ul className="text-xs sm:text-sm space-y-1">
                <li><a href="https://thelearninghubedu.com/" className="hover:text-yellow-400 transition" target="_blank" rel="noopener">Main Website</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition">Terms & Conditions</a></li>
                <li><a href="#" className="hover:text-yellow-400 transition">Refund Policy</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-white font-semibold text-sm sm:text-base mb-2">Follow Us</h5>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <a href="https://www.facebook.com/share/19yGzABBd5/" target="_blank" rel="noopener" className="bg-white/5 hover:bg-white/10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-sm hover:text-yellow-400 transition border border-white/5">Facebook</a>
                <a href="https://www.linkedin.com/company/thelearninghubpk/" target="_blank" rel="noopener" className="bg-white/5 hover:bg-white/10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-sm hover:text-yellow-400 transition border border-white/5">LinkedIn</a>
                <a href="https://www.instagram.com/tlh_school?igsh=YzNwM3Nybjc3NGg0" target="_blank" rel="noopener" className="bg-white/5 hover:bg-white/10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-sm hover:text-yellow-400 transition border border-white/5">Instagram</a>
                <a href="https://youtube.com/@thelearninghub_tlh.?si=HTuOvOPLsPBva8Yu" target="_blank" rel="noopener" className="bg-white/5 hover:bg-white/10 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-sm hover:text-yellow-400 transition border border-white/5">YouTube</a>
              </div>
              <p className="text-[10px] sm:text-xs mt-3 sm:mt-4 text-gray-500">© {new Date().getFullYear()} The Learning Hub</p>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-gray-800 text-center text-[10px] sm:text-xs text-gray-500">
            <p>Accredited International Online School • Cambridge & Edexcel Curriculum • Serving Students in UAE & Globally</p>
          </div>
        </div>
      </footer>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default LandingPage;