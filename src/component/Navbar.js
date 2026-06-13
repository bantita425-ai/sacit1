"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Store, LogOut, User as UserIcon, ChevronDown } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [lang, setLang] = useState("th"); // th | en
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  // ตรวจสอบสถานะการเข้าสู่ระบบจาก localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setShowDropdown(false);
    window.location.href = "/"; // กลับหน้าแรกหลังจากออกจากระบบ
  };

  const translations = {
    th: {
      home: "หน้าแรก",
      project: "แผนก",
      blog: "ร้านค้า",
      contact: "ติดต่อเรา",
      join: "เข้าสู่ระบบ",
      logout: "ออกจากระบบ",
    },
    en: {
      home: "Home",
      project: "department",
      blog: "shop",
      contact: "Contact us",
      join: "Log in",
      logout: "Log out",
    },
  };

  const t = translations[lang];

  const navLinks = [
    { name: t.home, href: "/" },
    { name: t.project, href: "/project" },
    { name: t.blog, href: "/blog" },
    { name: t.contact, href: "/contact" },
  ];

  return (
    <nav className="fixed w-full top-0 bg-white/70 backdrop-blur-xl z-[100] border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/">
          <span className="text-2xl font-black text-slate-950 tracking-tighter">
            RMUTP.<span className="text-yellow-500">SCI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-[13px] font-black uppercase tracking-[0.1em] transition-colors hover:text-yellow-600 ${
                  isActive ? "text-yellow-600" : "text-slate-950"
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 bg-yellow-50 rounded-xl -z-0"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-3">
          
          {/* Language Switch */}
          <button
            onClick={() => setLang(lang === "th" ? "en" : "th")}
            className="px-3 py-1.5 rounded-full text-[12px] font-black uppercase tracking-widest border border-slate-300 hover:bg-slate-100 transition"
          >
            {lang === "th" ? "EN" : "TH"}
          </button>

          {/* Shop Icon */}
          <Link
            href="/myshop"
            className="p-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-700 transition shadow-lg"
          >
            <Store className="w-4 h-4" />
          </Link>

          {/* User Section / Login Button */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full transition-all border border-slate-200 shadow-sm"
              >
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center text-slate-900">
                  <UserIcon className="w-3.5 h-3.5" />
                </div>
                <span className="text-sm font-black text-slate-800 tracking-tight">
                  {user.firstName} {user.surname}
                </span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              <AnimatePresence>
                {showDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-2xl border border-slate-100 p-2 overflow-hidden"
                  >
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors text-sm font-bold"
                    >
                      <LogOut className="w-4 h-4" />
                      {t.logout}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-yellow-500 text-slate-950 px-6 py-2.5 rounded-full text-sm font-black uppercase tracking-widest hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-200 active:scale-95"
            >
              {t.join}
            </Link>
          )}

        </div>

        {/* Mobile */}
        <div className="md:hidden font-bold">MENU</div>
      </div>
    </nav>
  );
}