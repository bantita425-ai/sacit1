"use client";

import { useEffect, useState, useCallback } from "react";
import { 
  LogOut, Store, Plus, X, Save, Loader2, 
  Image as ImageIcon, Trash2, Edit3 as EditIcon, AlertCircle, 
  CheckCircle2, Package, Search, LayoutDashboard, UploadCloud
} from "lucide-react";

export default function MyShop() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]); 
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [item, setItem] = useState({
    shopZone: "",
    shopImage: "", 
    productName: "",
    price: "",
    description: ""
  });

  const showToast = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 3000);
  };

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/products"); 
      if (response.ok) {
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []); 
      }
    } catch (error) {
      showToast("เชื่อมต่อฐานข้อมูลไม่ได้", "error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      if (parsedUser.email !== "admin0000@gmail.com") {
        window.location.href = "/";
      } else {
        setUser(parsedUser);
        fetchProducts(); 
      }
    } else {
      window.location.href = "/login";
    }
  }, [fetchProducts]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("⚠️ ยืนยันการลบรายการนี้?")) return;
    try {
      const response = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id })
      });
      if (response.ok) {
        showToast("ลบเรียบร้อย");
        fetchProducts();
      }
    } catch (error) {
      showToast("ลบไม่สำเร็จ", "error");
    }
  };

  const startEdit = (p) => {
    setEditId(p.id);
    setSelectedFile(null);
    setPreviewUrl("");
    setItem({
      shopZone: p.zone || "",
      shopImage: p.image || "",
      productName: p.name || "",
      price: p.price || "",
      description: p.detail || ""
    });
    setIsModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    // เช็คข้อมูลพื้นฐาน
    if(!item.productName || !item.price || !item.shopZone) {
        return showToast("กรุณากรอกชื่อ ราคา และเลือกโซน", "error");
    }

    const formData = new FormData();
    if (editId) formData.append("id", editId);
    formData.append("zone", item.shopZone);
    formData.append("name", item.productName);
    formData.append("price", item.price);
    formData.append("detail", item.description);
    
    if (selectedFile) {
      formData.append("image", selectedFile);
    } else {
      formData.append("oldImage", item.shopImage);
    }

    try {
      const response = await fetch("/api/products", {
        method: editId ? "PUT" : "POST",
        body: formData,
      });

      if (response.ok) {
        showToast(editId ? "แก้ไขสำเร็จ" : "เพิ่มสินค้าสำเร็จ");
        fetchProducts(); 
        closeModal();
      } else {
        showToast("บันทึกไม่สำเร็จ ตรวจสอบ Server", "error");
      }
    } catch (error) {
      showToast("เกิดข้อผิดพลาดในการส่งข้อมูล", "error");
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditId(null);
    setSelectedFile(null);
    setPreviewUrl("");
    setItem({ shopZone: "", shopImage: "", productName: "", price: "", description: "" });
  };

  const filteredProducts = products.filter(p => 
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.zone?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!user) return <div className="h-screen flex items-center justify-center bg-white"><Loader2 className="animate-spin h-10 w-10 text-blue-600" /></div>;

  return (
    <div className="min-h-screen bg-[#F1F5F9] pt-24 pb-20 px-4 md:px-8 font-sans text-slate-900">
      
      {/* Toast Alert */}
      {message.text && (
        <div className={`fixed top-10 left-1/2 -translate-x-1/2 z-[200] flex items-center gap-3 px-6 py-3 rounded-2xl shadow-2xl border transition-all ${
          message.type === "error" ? "bg-red-50 border-red-200 text-red-600" : "bg-emerald-50 border-emerald-200 text-emerald-600"
        }`}>
          {message.type === "error" ? <AlertCircle size={20} /> : <CheckCircle2 size={20} />}
          <span className="font-bold">{message.text}</span>
        </div>
      )}

      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-slate-200 mb-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-200">
                <LayoutDashboard size={48} className="text-white" />
            </div>
            <div className="text-center md:text-left flex-1">
                <h2 className="text-3xl font-black tracking-tight text-slate-800">จัดการหลังร้าน</h2>
                <p className="text-slate-500 font-medium mt-1">อัปโหลดรูปและแก้ไขข้อมูลสินค้า</p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
                    <div className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-600 flex items-center gap-2">
                        <Store size={14} /> สถานะ: พร้อมใช้งาน
                    </div>
                    <div className="px-4 py-2 bg-slate-100 rounded-xl text-xs font-bold text-slate-600 flex items-center gap-2">
                        <Package size={14} /> สต็อก: {products.length} รายการ
                    </div>
                </div>
            </div>
            <button onClick={() => { localStorage.removeItem("user"); window.location.href = "/"; }} className="px-6 py-3 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-all flex items-center gap-2">
                <LogOut size={18} /> ออกจากระบบ
            </button>
        </div>

        {/* Search & Add Button */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                    type="text" 
                    placeholder="ค้นหาสินค้า..." 
                    className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[2rem] outline-none focus:ring-4 ring-blue-50 font-bold transition-all shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <button onClick={() => setIsModalOpen(true)} className="px-10 py-5 bg-blue-600 text-white rounded-[2rem] font-black shadow-lg shadow-blue-100 hover:bg-blue-700 hover:-translate-y-1 transition-all flex items-center justify-center gap-3">
                <Plus size={24} strokeWidth={3} /> เพิ่มสินค้าใหม่
            </button>
        </div>

        {/* Product List Table */}
        <div className="grid grid-cols-1 gap-4">
          {loading ? (
             <div className="py-20 text-center text-slate-400 font-bold animate-pulse italic">กำลังโหลดรายการ...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="bg-white border-2 border-dashed border-slate-200 rounded-[3rem] py-24 text-center">
                <ImageIcon size={48} className="mx-auto text-slate-200 mb-4" />
                <p className="text-slate-400 font-bold italic">ไม่พบข้อมูลในระบบ</p>
            </div>
          ) : (
            filteredProducts.map((p) => (
              <div key={p.id} className="bg-white p-5 rounded-[2.5rem] shadow-sm border border-slate-200 flex flex-col md:flex-row gap-6 items-center hover:border-blue-300 transition-all group">
                <div className="w-32 h-32 bg-slate-50 rounded-[1.8rem] overflow-hidden flex-shrink-0 border border-slate-100">
                  {p.image ? (
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-200"><ImageIcon size={40} /></div>
                  )}
                </div>
                
                <div className="flex-1 w-full text-left">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full uppercase font-black tracking-widest border border-blue-100 italic">
                      {p.zone === "siam" ? "โซนสยามสโตนสตอรี่" : p.zone === "rakthai" ? "โซนรักษ์ไทย" : p.zone}
                    </span>
                    <div className="text-2xl font-black text-blue-600">฿{Number(p.price).toLocaleString()}</div>
                  </div>
                  <h4 className="text-xl font-black text-slate-800">{p.name}</h4>
                  <p className="text-slate-400 text-sm font-medium mt-1 line-clamp-1">{p.detail || "ไม่มีรายละเอียด"}</p>
                </div>

                <div className="flex md:flex-col gap-2 w-full md:w-auto">
                  <button onClick={() => startEdit(p)} className="flex-1 p-4 bg-amber-50 text-amber-600 rounded-2xl hover:bg-amber-100 transition-all flex items-center justify-center">
                    <EditIcon size={20} />
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="flex-1 p-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-all flex items-center justify-center">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Modal for Add/Edit */}
        {isModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-2xl rounded-[3.5rem] shadow-2xl overflow-hidden border border-white max-h-[90vh] overflow-y-auto">
              <div className="p-10 border-b flex justify-between items-center bg-slate-50 sticky top-0 z-10">
                <h3 className="text-2xl font-black text-slate-800">{editId ? "แก้ไขสินค้า" : "เพิ่มสินค้าใหม่"}</h3>
                <button onClick={closeModal} className="p-3 hover:bg-white rounded-2xl transition-all text-slate-400 hover:text-red-500"><X size={24} /></button>
              </div>
              <form onSubmit={handleSave} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Image Upload Area */}
                <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">รูปภาพสินค้า</label>
                    <div 
                      onClick={() => document.getElementById('fileInput').click()}
                      className="w-full h-44 bg-slate-100 rounded-[2rem] border-2 border-dashed border-slate-300 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-200 transition-all overflow-hidden relative group"
                    >
                      {previewUrl || item.shopImage ? (
                        <>
                          <img src={previewUrl || item.shopImage} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                             <UploadCloud className="text-white" size={32} />
                          </div>
                        </>
                      ) : (
                        <div className="flex flex-col items-center text-slate-400">
                          <Plus size={32} />
                          <span className="font-bold text-sm mt-1">กดเพื่อเลือกรูปภาพ</span>
                        </div>
                      )}
                      <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">โซน (Zone)</label>
                    <select 
                      className="w-full p-4 bg-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold border-none text-slate-700"
                      value={item.shopZone} 
                      onChange={(e) => setItem({...item, shopZone: e.target.value})}
                      required
                    >
                      <option value="" disabled>-- เลือกโซน --</option>
                      <option value="siam">โซนสยามสโตนสตอรี่</option>
                      <option value="rakthai">โซนรักษ์ไทย</option>
                    </select>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">ชื่อสินค้า</label>
                    <input placeholder="ระบุชื่อสินค้า" className="w-full p-4 bg-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500 font-bold border-none text-slate-700" value={item.productName} onChange={(e) => setItem({...item, productName: e.target.value})} />
                </div>
                
                <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">ราคาจำหน่าย (บาท)</label>
                    <input type="number" placeholder="0" className="w-full p-4 bg-slate-100 rounded-2xl outline-none focus:ring-2 ring-blue-500 text-2xl font-black border-none text-slate-700" value={item.price} onChange={(e) => setItem({...item, price: e.target.value})} />
                </div>
                <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-black text-slate-400 ml-2 uppercase tracking-widest">รายละเอียดสินค้า</label>
                    <textarea placeholder="คำอธิบายสินค้า..." className="w-full p-4 bg-slate-100 rounded-2xl h-20 outline-none focus:ring-2 ring-blue-500 font-medium border-none resize-none text-slate-700" value={item.description} onChange={(e) => setItem({...item, description: e.target.value})} />
                </div>
                <button type="submit" className="md:col-span-2 py-5 bg-blue-600 text-white rounded-[2rem] font-black shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3">
                  <Save size={22} /> {editId ? "บันทึกการแก้ไข" : "เพิ่มสินค้าและอัปโหลด"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}