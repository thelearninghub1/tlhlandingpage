import { Link } from 'react-router-dom';

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a1628] via-[#132044] to-[#1a2d5c] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8 md:p-12 shadow-2xl text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl"></div>
        
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 relative">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
          <div className="absolute inset-0 bg-green-400/20 rounded-full animate-ping"></div>
        </div>

        {/* Main Content */}
        <h1 className="text-3xl md:text-4xl font-bold text-[#0a1628] mb-3">
          Thank You for Your Interest! 🎉
        </h1>
        
        <p className="text-gray-600 text-base md:text-lg mb-2">
          Your consultation request has been received successfully.
        </p>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 my-6 text-left">
          <p className="text-sm text-gray-700">
            <span className="font-semibold text-yellow-700">📋 What happens next?</span>
          </p>
          <ul className="mt-2 space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-0.5">✅</span>
              <span>Our admissions team will review your request</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-0.5">📞</span>
              <span>You'll receive a call/WhatsApp within <strong>24 hours</strong></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 mt-0.5">📅</span>
              <span>We'll schedule your free consultation and demo class</span>
            </li>
          </ul>
        </div>

        <p className="text-sm text-gray-500 mb-6">
          In the meantime, feel free to explore more about our programs.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/"
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-[#0a1628] font-bold py-3 px-6 rounded-xl shadow-lg shadow-yellow-500/30 hover:shadow-xl transition-all duration-300"
          >
            Return to Homepage
          </Link>
          <a
            href="https://wa.me/971552920583"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#1ebe5c] text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-green-500/30 hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Contact on WhatsApp
          </a>
        </div>

        {/* Additional Info */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            Need immediate assistance? Call us at{' '}
            <a href="tel:+971552920583" className="text-yellow-600 hover:text-yellow-700 font-semibold">
              +971 55 292 0583
            </a>
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Or email us at{' '}
            <a href="mailto:support@thelearninghubedu.com" className="text-yellow-600 hover:text-yellow-700 font-semibold">
              support@thelearninghubedu.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;