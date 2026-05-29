import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const ImageClipBox = ({ src, clipClass }) => (
  <div className={`${clipClass} relative overflow-hidden rounded-2xl group`}>
    <img
      src={src}
      className="h-full w-full object-cover scale-105 transition-transform duration-700 group-hover:scale-110"
      alt=""
    />

    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/5 pointer-events-none" />
    <div className="absolute inset-0 shadow-[inset_0_0_80px_rgba(0,0,0,0.65)] pointer-events-none" />
    <div className="absolute inset-0 bg-[#E10600]/5 mix-blend-overlay pointer-events-none" />
  </div>
);

const Contact = () => {
  return (
    <div
      id="contact"
      className="py-16 sm:py-20 min-h-dvh w-screen px-4 sm:px-10 bg-[#0B0F14]"
    >
      {/* FRAME */}
      <div className="relative mx-auto max-w-6xl rounded-3xl p-[1px] bg-gradient-to-r from-[#E10600]/60 via-[#1a1a1a] to-[#E10600]/60">
        <div className="relative rounded-3xl bg-[#0B0F14] py-16 sm:py-24 text-[#D9D9D9] overflow-hidden">
          {/* BACKGROUND GLOW */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#E1060012,transparent_60%)] pointer-events-none" />

          {/* LEFT IMAGE → HIDDEN ON MOBILE */}
          <div className="absolute hidden md:block -left-10 lg:left-16 top-0 h-full w-48 lg:w-80 opacity-95">
            <ImageClipBox src="/img/contact-2.jpg" clipClass="h-full" />
          </div>

          {/* RIGHT IMAGE → HIDDEN ON MOBILE */}
          <div className="absolute hidden md:block right-0 lg:right-10 top-10 w-40 sm:w-56 lg:w-72 opacity-95">
            <ImageClipBox src="/img/swordman.jpg" clipClass="h-full" />
          </div>

          {/* CONTENT */}
          <div className="relative z-10 flex flex-col items-center text-center px-4">
            <p className="mb-6 sm:mb-8 font-general text-[9px] sm:text-[10px] uppercase tracking-widest text-[#9CA3AF]">
              Pit Lane Communication
            </p>

            <AnimatedTitle
              title="let&#39;s b<b>u</b>ild the <br /> n<b>e</b>w era of <br /> m<b>o</b>torsport p<b>e</b>rform<b>a</b>nce"
              className="special-font w-full font-zentry font-black leading-[.95]
                         text-[32px] sm:text-5xl md:text-[6.2rem]"
              containerClass="mix-blend-difference"
            />

            <p className="mt-6 max-w-sm text-xs sm:text-sm text-[#D9D9D9]/70 leading-relaxed">
              Enter the paddock communication system. Build performance-driven
              racing strategy with engineering precision.
            </p>

            <Button
              title="enter paddock"
              containerClass="mt-8 sm:mt-10 px-5 py-3 bg-[#E10600] text-black hover:bg-[#B30500] transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
