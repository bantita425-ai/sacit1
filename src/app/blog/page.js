"use client";

import { useState, useEffect } from "react";
import Navbar from "@/component/Navbar";
import Image from "next/image";
import { useRouter } from "next/navigation"; // 1. เพิ่มตัวนี้เพื่อใช้เปลี่ยนหน้า

export default function ProductZonePage() {
  const router = useRouter(); // 2. ประกาศใช้งาน router
  const [productsSiamStone, setProductsSiamStone] = useState([]);
  const [productsRakThai, setProductsRakThai] = useState([]);
  const [showPopup, setShowPopup] = useState(false);

  // 3. ปรับปรุงฟังก์ชันการซื้อ
  const handleBuy = () => {
    // เช็คสถานะการเข้าสู่ระบบ (ปรับตามระบบของพี่ เช่นเช็ค token หรือ user ใน localStorage)
    const userSession = localStorage.getItem("user"); 

    if (!userSession) {
      // ถ้ายังไม่ได้เข้าสู่ระบบ ให้เด้งไปหน้า login
      alert("กรุณาเข้าสู่ระบบก่อนสั่งซื้อสินค้า");
      router.push("/login"); // เปลี่ยนเป็น path หน้า login ของพี่
      return;
    }

    // ถ้าเข้าสู่ระบบแล้ว ให้โชว์ popup สำเร็จ
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };

  // --- ส่วนที่เหลือเหมือนเดิม ---
  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          const siam = data.filter(p => p.zone === "siam");
          const rakthai = data.filter(p => p.zone === "rakthai");
          setProductsSiamStone(siam);
          setProductsRakThai(rakthai);
        }
      })
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  const renderProducts = (products, theme) => (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {products.map((item) => (
        <div key={item.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col">
          <div className="relative w-full h-[200px] bg-slate-100">
            {item.image && item.image !== "" ? (
              <Image src={item.image} alt={item.name || "Product Image"} fill className="object-cover" unoptimized />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs italic">ไม่มีรูปภาพ</div>
            )}
          </div>
          <div className="p-4 flex flex-col flex-grow">
            <h3 className="font-bold text-lg text-slate-800 line-clamp-1">{item.name}</h3>
            <p className={`font-black mt-1 ${theme === "yellow" ? "text-yellow-600" : "text-emerald-600"}`}>
              ฿{Number(item.price).toLocaleString()}
            </p>
            <p className="text-slate-500 text-sm mt-1 flex-grow line-clamp-2">{item.detail}</p>
            <button
              onClick={handleBuy}
              className={`mt-4 font-bold py-2 rounded-xl text-white transition ${
                theme === "yellow" ? "bg-yellow-500 hover:bg-yellow-600" : "bg-emerald-500 hover:bg-emerald-600"
              }`}
            >
              สั่งซื้อสินค้า
            </button>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-slate-100 min-h-screen">
      <Navbar />
      <section className="max-w-6xl mx-auto py-16 px-4 space-y-20">
        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-3xl p-8 shadow-sm">
          <div className="mb-8">
            <div className="inline-block bg-yellow-500 text-white font-bold px-5 py-2 rounded-full mb-3">โซนสยามสโตนสโตรี่</div>
            <h2 className="text-3xl font-black text-slate-800">สินค้าแนะนำ</h2>
            <p className="text-slate-600">งานหัตถศิลป์จากหินและวัสดุธรรมชาติ</p>
          </div>
          {renderProducts(productsSiamStone, "yellow")}
        </div>
        <div className="bg-emerald-50 border-2 border-emerald-400 rounded-3xl p-8 shadow-sm">
          <div className="mb-8">
            <div className="inline-block bg-emerald-500 text-white font-bold px-5 py-2 rounded-full mb-3">โซนรักษ์ไทย</div>
            <h2 className="text-3xl font-black text-slate-800">สินค้าแนะนำ</h2>
            <p className="text-slate-600">งานศิลปะและวัฒนธรรมไทย</p>
          </div>
          {renderProducts(productsRakThai, "emerald")}
        </div>
      </section>

      {showPopup && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
            <div className="text-green-500 text-5xl mb-2">✔</div>
            <h2 className="text-xl font-bold">สั่งซื้อสำเร็จ</h2>
          </div>
        </div>
      )}
    </div>
  );
}