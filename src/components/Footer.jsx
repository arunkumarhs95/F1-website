import { FaDiscord, FaTwitter, FaYoutube, FaMedium } from "react-icons/fa";

const socialLinks = [
  { href: "https://discord.com", icon: <FaDiscord />, label: "Discord" },
  { href: "https://twitter.com", icon: <FaTwitter />, label: "Twitter" },
  { href: "https://youtube.com", icon: <FaYoutube />, label: "YouTube" },
  { href: "https://medium.com", icon: <FaMedium />, label: "Medium" },
];

const Footer = () => {
  return (
    <footer className="relative w-screen bg-[#0B0F14] text-[#D9D9D9] border-t border-[#E10600]/20 overflow-hidden">
      {/* subtle animated glow line */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#E10600] to-transparent animate-pulse" />

      <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-6 py-6 md:flex-row">
        {/* Left - Team identity */}
        <p className="text-xs tracking-[0.2em] uppercase text-[#9CA3AF]">
          AKHS — FORMULA 1 PERFORMANCE WORLD © 2026
        </p>

        {/* Center - Social grid */}
        <div className="flex items-center gap-6">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative text-[#D9D9D9] transition-all duration-300 hover:text-[#E10600] hover:-translate-y-1"
            >
              {/* icon */}
              <span className="text-lg">{link.icon}</span>

              {/* hover underline animation */}
              <span className="absolute left-1/2 -bottom-2 h-[2px] w-0 bg-[#E10600] transition-all duration-300 group-hover:w-full group-hover:left-0" />
            </a>
          ))}
        </div>

        {/* Right - policy */}
        <a
          href="#privacy-policy"
          className="text-xs uppercase tracking-[0.2em] text-[#9CA3AF] hover:text-[#E10600] transition-all duration-300 relative group"
        >
          regulatory & data policy
          {/* underline sweep */}
          <span className="absolute left-0 -bottom-1 h-[1px] w-0 bg-[#E10600] transition-all duration-300 group-hover:w-full" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
