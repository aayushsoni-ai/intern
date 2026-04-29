"use client";

import Link from "next/link";

const Facebook = ({ className }) => <svg className={className} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>;
const Linkedin = ({ className }) => <svg className={className} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>;
const Twitter = ({ className }) => <svg className={className} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>;
const Instagram = ({ className }) => <svg className={className} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
const Youtube = ({ className }) => <svg className={className} viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>;

export default function SiteFooter() {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="section-shell">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between py-10 gap-8">
          <div className="flex flex-col items-center md:items-start gap-6">
            <Link href="/" className="flex flex-col gap-0">
              <p className="text-[28px] font-bold text-primary tracking-tight leading-none">accredian</p>
              <p className="text-[11px] text-muted tracking-widest uppercase mt-1">credentials that matter</p>
            </Link>

            <div className="flex items-center gap-4 text-gray-600">
              <Link href="#" className="hover:text-primary transition-colors"><Facebook className="w-5 h-5 fill-current" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Linkedin className="w-5 h-5 fill-current" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5 fill-current" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></Link>
              <Link href="#" className="hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></Link>
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <button 
              onClick={() => window.dispatchEvent(new Event('open-contact-modal'))}
              className="bg-primary text-white px-8 py-3 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition-colors"
            >
              Enquire Now
            </button>
            <p className="text-sm text-gray-500 font-medium">Speak with our Advisor</p>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-[1px] bg-gray-200"></div>

        {/* Middle Section */}
        <div className="grid md:grid-cols-2 gap-10 py-10">
          <div className="flex flex-col gap-4 text-center md:text-left">
            <h4 className="font-bold text-foreground text-lg">Accredian</h4>
            <div className="flex flex-col gap-3">
              <Link href="#" className="text-[15px] font-medium text-[#4b5563] hover:text-primary transition-colors">About</Link>
              <Link href="#" className="text-[15px] font-medium text-[#4b5563] hover:text-primary transition-colors">Blog</Link>
              <Link href="#" className="text-[15px] font-medium text-[#4b5563] hover:text-primary transition-colors">Why Accredian</Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-center md:text-left">
            <h4 className="font-bold text-foreground text-lg">Contact Us</h4>
            <div className="flex flex-col gap-3">
              <p className="text-[15px] font-medium text-[#4b5563]">
                Email us: <Link href="mailto:enterprise@accredian.com" className="text-primary hover:underline">enterprise@accredian.com</Link>
              </p>
              <p className="text-[15px] font-medium text-[#4b5563] max-w-sm mx-auto md:mx-0 leading-relaxed">
                Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>

        {/* Separator */}
        <div className="w-full h-[1px] bg-gray-200"></div>

        {/* Bottom Section */}
        <div className="py-6 text-center">
          <p className="text-sm font-medium text-gray-600">
            © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
          </p>
        </div>

      </div>
    </footer>
  );
}
