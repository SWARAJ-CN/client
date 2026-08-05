const Hero = () => {
  return (
    <div className="w-full max-w-[333px] min-h-[88px] mx-auto flex flex-col items-center justify-center text-center mt-6 ">
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-2">
        Welcome!
      </h1>
      <p className="text-xs md:text-sm text-teal-50 font-light leading-relaxed">
        Use these awesome forms to login or create new account in your project for free.
      </p>
    </div>
  );
};

export default Hero;