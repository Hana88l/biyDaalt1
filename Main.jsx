import React from 'react';

const Main = () => {
  const brands = ['BOARDRIDERS', 'Buffer', 'spreadshirt', 'Dolby', 'logitech', 'CISCO'];
  const cards = [
    { title: "Powerful Components", desc: "An endless choice of Components to help speed through your projects."},
    { title: "Variables Support", desc: "This latest Figma feature is implemented throughout to help you customise rapidly." },
    { title: "Tokens Studio Support", desc: "Optimised for Tokens Studio enabling you much more efficiency on your projects." },
    { title: "Auto-Layout ready", desc: "Don't waste time messing around with Auto-Layout. Everything's done for you." },
    { title: "Variants to the max", desc: "Components powered by Variants to improve your workflow even more." },
    { title: "Design Blocks", desc: "Assemble full page sections fast on either Desktop, Tablet or Mobile screen sizes." },
    { title: "Dark Mode ready", desc: "Every Component is Dark Mode ready saving you so much valuable time." },
    { title: "Color System", desc: "A massively versatile colour system based on the popular TailwindUI palette." },
    { title: "Typography System", desc: "Rock-solid type system perfectly suited for any screen size you choose." }
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-24 border-t border-white/5 text-center">
      <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[1.05]">
        Design <span className="italic font-serif font-light text-purple-400">faster</span> <br />
        Launch <span className="italic font-serif font-light text-purple-300">sooner</span>
      </h1>
      <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-xl mx-auto">
        Ship pixel-perfect designs without starting from scratch 🚀
      </p>

      <div className="flex flex-col sm:flex-row justify-center gap-4 mb-32">
        <button className="flex items-center space-x-3 bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-2xl transition-all">
          <span className="text-purple-500 text-xl font-bold">f</span>
          <span className="font-semibold">Watch Figma Trailer</span>
        </button>
        <button className="flex items-center space-x-3 bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-2xl transition-all shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)]">
          <span className="font-bold">F</span>
          <span className="font-semibold">Watch Framer Trailer</span>
        </button>
      </div>

      <div className="opacity-40 grayscale brightness-200">
        <p className="text-[10px] uppercase tracking-[0.4em] mb-10 text-gray-500 font-bold">Trusted by leading brands</p>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-8">
          {brands.map(b => <span key={b} className="text-xl font-black tracking-tighter">{b}</span>)}
        </div>
      </div>
      <div className="text-center mb-20">
        <h2 className="text-5xl md:text-7xl font-bold mb-6">Designing in Figma? We've <br/> got you covered.</h2>
        <p className="text-gray-500 text-lg max-w-3xl mx-auto">
          With Figma's most powerful features optimized for Cabana, say goodbye to the old way of working, and hello to a new and improved workflow
        </p>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-3 lg:grid-cols-3 gap-10">
        {cards.map((card, i) => (
          <div key={i} className="bg-[#0A0A0A] p-8">
            <h3 className="text-xl font-bold mb-3">{card.title}</h3>
            <p className="text-gray-500 text-sm ">{card.desc}</p>
          </div>
        ))}
      </div>
      <button className="mt-16 block mx-auto text-gray-400 hover:text-white underline text-sm">Preview in Figma </button>
    </section>
  );
};
export default Main