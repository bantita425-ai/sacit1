"use client";

import Navbar from "@/component/Navbar";
import { motion } from "framer-motion";

export default function SacitLocation() {
  return (
    <div className="bg-slate-100 min-h-screen font-sans text-black overflow-hidden">
      <Navbar />

      {/* 🔽 ลดระยะห่างด้านบน */}
      <main className="relative pt-30 pb-200 px-60">
        {/* Background Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-yellow-300/40 rounded-full blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-200/40 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 300 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-black leading-tight">
              สถาบันส่งเสริม
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-orange-500">
                ศิลปหัตถกรรมไทย (SACIT)
              </span>
            </h1>
          </motion.div>

          {/* Detail */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white border border-black/10 rounded-[3rem] p-10 md:p-14 mb-16"
          >
            <h3 className="text-3xl font-black text-yellow-600 mb-6 text-center">
              รายละเอียดสถานที่
            </h3>

            <p className="text-slate-700 leading-relaxed text-lg">
              <span className="font-bold text-black">
                สถาบันส่งเสริมศิลปหัตถกรรมไทย (องค์การมหาชน)
              </span>
              <br /><br />
              เป็นหน่วยงานที่มีบทบาทสำคัญในการส่งเสริม อนุรักษ์
              และพัฒนางานศิลปหัตถกรรมไทย
              ให้สอดคล้องกับวิถีชีวิตร่วมสมัย
              และยกระดับผลงานช่างฝีมือไทยสู่ระดับสากล
            </p>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white border border-black/10 rounded-[3rem] p-10 md:p-14"
          >

            {/* Map */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="rounded-[2.5rem] overflow-hidden border border-black/10 mb-16 bg-white"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3874.159926454818!2d100.537199!3d14.149948!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30e2848d7a7fd8cf%3A0xf0c5e1b4a0f6d3b!2z4Liq4LiW4Liy4Lia4Lix4LiZ4Liq4LmI4LiH4LmA4Liq4Lij4Li04Lih4Lio4Li04Lil4Lib4Lir4Lix4LiV4LiW4LiB4Lij4Lij4Lih4LmE4LiX4Lii!5e0!3m2!1sth!2sth!4v1740321000000"
              className="w-full h-[420px] border-0"
              loading="lazy"
            />
          </motion.div>
          
            <h3 className="text-3xl font-black text-orange-600 mb-10 text-center">
              ข้อมูลติดต่อ
            </h3>

            <div className="grid md:grid-cols-3 gap-10 text-center">
              <div>
                <div className="text-4xl mb-4">📍</div>
                <h4 className="font-bold text-xl mb-2">ที่อยู่</h4>
                <p className="text-slate-700">
                  59 หมู่ 1 ถนนบางบัวทอง–สุพรรณบุรี<br />
                  ตำบลบางขนุน อำเภอบางกรวย<br />
                  จังหวัดนนทบุรี 11130
                </p>
              </div>

              <div>
                <div className="text-4xl mb-4">📞</div>
                <h4 className="font-bold text-xl mb-2">โทรศัพท์</h4>
                <p className="text-slate-700">
                  0-2896-9000
                </p>
              </div>

              <div>
                <div className="text-4xl mb-4">🌐</div>
                <h4 className="font-bold text-xl mb-2">เว็บไซต์</h4>
                <a
                  href="https://www.sacit.or.th"
                  target="_blank"
                  className="text-orange-600 hover:underline"
                >
                  www.sacit.or.th
                </a>
              </div>
            </div>
          </motion.div>
          
        </div>
      </main>
    </div>
  );
}
