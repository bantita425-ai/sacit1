"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, CheckCircle2, Circle } from "lucide-react";

const heroImages = ["/images/sacit2.jpg"];

export default function Register() {
  const [firstName, setFirstName] = useState("");
  const [surname, setSurname] = useState("");
  const [emailUser, setEmailUser] = useState(""); // เก็บเฉพาะชื่อหน้า @
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);

  // เงื่อนไข Validation
  const validations = {
    length: password.length >= 8,
    hasUpper: /[A-Z]/.test(password),
    hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    phoneIsNumber: /^\d+$/.test(phone) && phone.length > 0, // เช็คว่าเป็นตัวเลขเท่านั้น
  };

  // ตรวจสอบความสมบูรณ์ของฟอร์ม
  const isFormValid = 
    firstName.trim() !== "" &&
    surname.trim() !== "" &&
    emailUser.trim() !== "" &&
    validations.phoneIsNumber &&
    validations.length &&
    validations.hasUpper &&
    validations.hasSpecial;

  const handleRegister = async () => {
    if (!isFormValid) {
      setError("กรุณากรอกข้อมูลให้ถูกต้องตามเงื่อนไข");
      return;
    }

    const fullEmail = `${emailUser}@gmail.com`;

    setError("");
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ 
        firstName, 
        surname, 
        email: fullEmail, 
        phone, 
        password 
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "เกิดข้อผิดพลาดในการลงทะเบียน");
      return;
    }

    window.location.href = "/login"; 
  };

  return (
    <div className="relative h-screen flex justify-center items-center overflow-hidden font-sans">
      
      {/* Background Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImages[index]})` }}
        />
      </AnimatePresence>

      <div className="absolute inset-0 bg-black/40" />

      {/* Back Button */}
      <Link
        href="/"
        className="absolute top-10 left-10 z-20 bg-yellow-500 text-black px-5 py-2 rounded-full font-bold hover:bg-yellow-400 transition shadow-lg text-sm"
      >
        ← กลับไปหน้าหลัก
      </Link>

      {/* Register Card */}
      <div className="relative z-20 bg-white/95 backdrop-blur-xl p-8 rounded-2xl w-[400px] shadow-2xl border border-white/20">
        <div className="text-center mb-6">
          <h2 className="font-black text-3xl text-slate-800 tracking-tighter">
            สร้างบัญชีใหม่
          </h2>
          <p className="text-slate-500 text-xs mt-1">กรอกข้อมูลให้ครบถ้วนเพื่อเริ่มต้นใช้งาน</p>
        </div>

        {error && (
          <p className="text-red-500 text-[11px] text-center mb-4 bg-red-50 py-2 rounded-lg border border-red-100 font-medium">
            {error}
          </p>
        )}

        {/* Name Section */}
        <div className="flex gap-3 mb-3">
          <input
            type="text"
            placeholder="ชื่อ"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-1/2 p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition bg-white/50 text-sm"
          />
          <input
            type="text"
            placeholder="นามสกุล"
            value={surname}
            onChange={(e) => setSurname(e.target.value)}
            className="w-1/2 p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition bg-white/50 text-sm"
          />
        </div>

        {/* Mobile Number Section */}
        <div className="mb-3">
          <input
            type="text"
            placeholder="เบอร์โทรศัพท์มือถือ"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={`w-full p-3 rounded-xl border outline-none transition bg-white/50 text-sm ${
                phone && !/^\d+$/.test(phone) ? "border-red-500 focus:ring-red-200" : "border-slate-200 focus:ring-yellow-500"
            }`}
          />
          {phone && !/^\d+$/.test(phone) && (
            <p className="text-red-500 text-[10px] mt-1 ml-1 font-medium">
              * กรุณาใส่เฉพาะตัวเลขเท่านั้น
            </p>
          )}
        </div>

        {/* Email Section (@gmail.com forced) */}
        <div className="mb-3">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="ชื่อผู้ใช้อีเมล"
              value={emailUser}
              onChange={(e) => setEmailUser(e.target.value.replace(/@.*/, ""))}
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition bg-white/50 text-sm pr-[90px]"
            />
            <span className="absolute right-4 text-slate-400 text-sm pointer-events-none font-medium">
              @gmail.com
            </span>
          </div>
        </div>

        {/* Password Group */}
        <div className="relative mb-4">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="รหัสผ่านใหม่"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-yellow-500 outline-none transition bg-white/50 text-sm"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* Security Checklist */}
        <div className="mb-6 bg-slate-50/80 p-4 rounded-xl space-y-2 border border-slate-100">
          <p className="text-[10px] uppercase font-bold text-slate-400 mb-1 tracking-widest text-center">Security Check</p>
          <div className="grid grid-cols-1 gap-1">
            <ValidationItem isMet={validations.phoneIsNumber} label="เบอร์โทรศัพท์ต้องเป็นตัวเลขเท่านั้น" />
            <ValidationItem isMet={validations.length} label="รหัสผ่านอย่างน้อย 8 ตัวอักษร" />
            <ValidationItem isMet={validations.hasUpper} label="มีตัวพิมพ์ใหญ่ (A-Z)" />
            <ValidationItem isMet={validations.hasSpecial} label="มีตัวอักษรพิเศษ (@#$!)" />
          </div>
        </div>

        {/* Register Button */}
        <button
          onClick={handleRegister}
          disabled={!isFormValid}
          className={`w-full p-4 rounded-xl font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 text-sm ${
            isFormValid
              ? "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          }`}
        >
          สมัครใช้งาน
        </button>

        {/* Footer Link */}
        <div className="mt-6 text-center text-sm border-t border-slate-100 pt-6">
          <Link href="/login" className="text-yellow-600 font-bold hover:text-yellow-700 transition-colors">
            มีบัญชีอยู่แล้วใช่หรือไม่? เข้าสู่ระบบ
          </Link>
        </div>
      </div>
    </div>
  );
}

function ValidationItem({ isMet, label }) {
  return (
    <div className={`flex items-center gap-2 text-[10px] transition-all duration-300 ${isMet ? "text-green-600" : "text-slate-400"}`}>
      {isMet ? <CheckCircle2 size={12} className="shrink-0" /> : <Circle size={12} className="shrink-0" />}
      <span className={isMet ? "font-semibold" : ""}>{label}</span>
    </div>
  );
}