"use client";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-8 px-4" data-design-id="footer">
      <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4" data-design-id="footer-content">
        <div className="flex items-center gap-2" data-design-id="footer-logo">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-purple-500 to-cyan-400 flex items-center justify-center text-white font-bold text-[10px]" data-design-id="footer-logo-icon">
            A
          </div>
          <span className="text-sm text-white/40" data-design-id="footer-logo-text">
            Model A80
          </span>
        </div>
        <p className="text-xs text-white/20" data-design-id="footer-copyright">
          © {new Date().getFullYear()} Model A80. All rights reserved.
        </p>
        <div className="flex items-center gap-6" data-design-id="footer-links">
          <a href="mailto:lehaiduongbmt2@gmail.com" className="text-xs text-white/25 hover:text-white/50 transition-colors" data-design-id="footer-link-email">Email</a>
          <a href="https://discord.gg/MUsjAuEd" target="_blank" rel="noopener noreferrer" className="text-xs text-white/25 hover:text-white/50 transition-colors" data-design-id="footer-link-zalo">Discord</a>
        </div>
      </div>
    </footer>
  );
}