import React from 'react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const links = ['Features', 'Testimonials', 'Pricing', 'FAQs'];

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-fit">
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-2 rounded-full flex items-center space-x-8">
        {/* Logo */}
        <div
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => setActiveTab('Features')}
        >
          <div className="w-5 h-5 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-sm"></div>
          <span className="font-bold tracking-tight">Cabana</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex space-x-6">
          {links.map((link) => (
            <button
              key={link}
              onClick={() => setActiveTab(link)}
              className={`text-sm transition-colors ${
                activeTab === link ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              {link}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <button className="bg-[#7c3aed] hover:bg-[#6d28d9] px-4 py-1.5 rounded-full text-sm font-medium transition-all">
          Get Cabana
        </button>
      </div>
    </nav>
  );
};

export default Navbar;