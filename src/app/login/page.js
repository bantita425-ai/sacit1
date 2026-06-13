"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    if (!email || !password) {
      setError("กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }

    if (email === "admin0000@gmail.com" && password === "Admin_0") {
      const adminData = { firstName: "Admin", surname: "System", email: email };
      localStorage.setItem("user", JSON.stringify(adminData));
      window.location.href = "/myshop";
      return;
    }

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error);
        return;
      }

      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "/"; 
    } catch (err) {
      setError("การเชื่อมต่อล้มเหลว");
    }
  };

  return (
    <div className="relative h-screen flex justify-center items-center font-sans overflow-hidden">
      {/* Background Image - แก้ไขให้แสดงผลเต็มจอ */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center" 
        style={{ backgroundImage: 'url(/images/sacit2.jpg)' }} 
      />
      {/* Overlay สำหรับทำให้พื้นหลังมืดลงเล็กน้อยเพื่อให้กล่อง Login เด่นขึ้น */}
      <div className="absolute inset-0 bg-slate-900/40 z-0" />

      <div className="relative z-10 bg-white/95 p-8 rounded-[2rem] w-[380px] shadow-2xl backdrop-blur-sm">
        <h2 className="text-center font-black text-3xl mb-8 text-slate-800">เข้าสู่ระบบ</h2>
        
        {error && (
          <p className="text-red-500 text-sm text-center bg-red-50 py-2 mb-4 rounded-xl border border-red-100">
            {error}
          </p>
        )}

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 ml-2 mb-1 block">อีเมล</label>
            <input 
              type="email" 
              placeholder="example@mail.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              // เพิ่ม text-slate-900 เพื่อให้มองเห็นตัวหนังสือชัดเจน
              className="w-full p-4 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-500 bg-white text-slate-900 placeholder:text-slate-400 transition-all"
            />
          </div>

          <div className="relative">
            <label className="text-xs font-bold text-slate-500 ml-2 mb-1 block">รหัสผ่าน</label>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              // เพิ่ม text-slate-900 ตรงนี้ด้วยครับ
              className="w-full p-4 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-yellow-500 bg-white text-slate-900 placeholder:text-slate-400 transition-all"
            />
            <button 
              onClick={() => setShowPassword(!showPassword)} 
              className="absolute right-4 top-[38px] text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        <button 
          onClick={handleLogin} 
          className="w-full p-4 bg-yellow-500 text-white font-black text-lg rounded-2xl hover:bg-yellow-400 hover:shadow-lg hover:shadow-yellow-200 transition-all mt-8"
        >
          เข้าสู่ระบบ
        </button>

        <p className="text-center mt-8 text-slate-600 font-medium">
          ยังไม่มีบัญชี? <Link href="/register" className="text-yellow-600 font-bold hover:underline">สมัครสมาชิก</Link>
        </p>
      </div>
    </div>
  );
}