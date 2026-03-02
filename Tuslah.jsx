import React from 'react';

const Tuslah = () => {
   return (
    <section className="pt-32 pb-20 text-center px-4">
      {/* Headline */}
      <h1 className="
        font-extrabold leading-tight
        text-4xl sm:text-5xl md:text-6xl
      ">
        Building in Framer? We're <br />
        there too.
      </h1>

      {/* Subtitle */}
      <p className="
        mt-6 text-lg text-zinc-400
        max-w-3xl mx-auto
      ">
        Build and launch your brand using our Design System & UI Kit for Framer, the most powerful tool for creating jaw-dropping websites (including this one 😉)
      </p>

      
      <video
            src="https://framerusercontent.com/assets/3SnwTzJzIlfDrZM2tzOkh3cW78.mp4"
            autoPlay
            loop
            muted
            className="w-6/12 h-1/2 justify-self-center mt-16"
      />
    </section>
  );
};
export default Tuslah
