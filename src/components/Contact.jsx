import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const ImageClipBox = ({ src, clipClass }) => (
  <div className={clipClass}>
    <img src={src} />
  </div>
);

const Contact = () => {
  return (
    <div id="contact" className="py-20 min-h-96 w-screen px-10 bg-[#0B0F14]">
      <div className="relative ring-1 ring-[#E10600]/40 rounded-3xl bg-[#0B0F14] py-24 text-[#D9D9D9] sm:overflow-hidden">
        {/* Left visual stack */}
        <div className="absolute -left-20 top-0 hidden h-full w-72 overflow-hidden sm:block lg:left-20 lg:w-96">
          <ImageClipBox
            src="/img/contact-2.jpg"
            clipClass="contact-clip-path-1 opacity-90"
          />
        </div>

        <div className="absolute -top-40 left-20 w-60 sm:top-1/2 md:left-auto md:right-10 lg:top-20 lg:w-80">
          <ImageClipBox
            src="/img/swordman.jpg"
            clipClass="sword-man-clip-path md:scale-125"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center text-center">
          <p className="mb-10 font-general text-[10px] uppercase tracking-widest text-[#9CA3AF]">
            Pit Lane Communication
          </p>

          <AnimatedTitle
            title="let&#39;s b<b>u</b>ild the <br /> n<b>e</b>w era of <br /> m<b>o</b>torsport p<b>e</b>rform<b>a</b>nce"
            className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
          />

          <Button
            title="enter paddock"
            containerClass="mt-10 cursor-pointer bg-[#E10600] text-black hover:bg-[#B30500]"
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
