"use client";

import Navbar from "@/component/Navbar";
import Image from "next/image";

export default function SacitLocation() {
  return (
    <div className="bg-slate-100 min-h-screen font-sans text-black overflow-hidden">
      <Navbar />

      <section className="bg-slate-50 min-h-screen py-32 px-6">
        <div className="max-w-6xl mx-auto space-y-24">
          
          {/* 1. แผนกช่างเป่าแก้ว - ข้อมูลเดิมครบถ้วน */}
          <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-slate-100">
            <div className="p-10 md:p-16">
              <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
                <div className="lg:w-1/2 space-y-6">
                  <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Glass Sculpture Art</span>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                    แผนกช่าง <br/><span className="text-emerald-700">เป่าแก้ว</span>
                  </h2>
                  <div className="h-1.5 w-20 bg-emerald-700 rounded-full"></div>
                  <div className="text-slate-800 leading-relaxed text-lg space-y-4">
                    <p className="indent-10">
                      <span className="font-bold"> แผนกช่างเป่าแก้ว</span> ชื่อแผนก: แผนกช่างเป่าแก้ว (GLASS SCULPTURE) ลักษณะสถานที่: เป็นห้องโถงกว้างขวาง มีการจัดแสดงผลงานอยู่ด้านใน วัตถุประสงค์: คาดว่าเป็นพื้นที่สำหรับจัดแสดงงานศิลปะแก้วเป่าหรือเป็นส่วนหนึ่งของพิพิธภัณฑ์หุ่นขี้ผึ้งไทย ซึ่งมีข้อมูลว่ามีการจัดแสดงงานศิลปะแก้วด้วย
                    </p>
                    <p className="text-sm border-t pt-4 text-slate-600">
                      การเป่าแก้วเป็นเทคนิคการขึ้นรูปแก้วโบราณที่เกี่ยวข้องกับการเป่าแก้วหลอมเหลวให้เป็นฟองโดยใช้ท่อเป่าลม ศิลปะแขนงนี้มีประวัติยาวนานกว่า 4,000 ปี และถูกคิดค้นโดยช่างฝีมือชาวซีเรียในศตวรรษที่ 1 ก่อนคริสต์ศักราช กระบวนการและเทคนิค วัตถุดิบหลัก: องค์ประกอบหลักของแก้วคือซิลิกา (Silica) หรือซิลิกอนไดออกไซด์ ซึ่งพบได้ในทรายและหิน การหลอม: แก้วจะถูกให้ความร้อนจนหลอมเหลวที่อุณหภูมิสูงกว่า 1,000 องศาเซลเซียส การเป่า: ช่างเป่าแก้ว (glassblower) จะใช้ท่อโลหะกลวงยาว (ท่อเป่า) จุ่มลงไปในแก้วหลอมเหลวแล้วเป่าลมเข้าไป ทำให้แก้วพองตัวเป็นรูปทรงต่างๆ การขึ้นรูป: ในขณะที่แก้วยังร้อนและอ่อนตัวอยู่ ช่างจะหมุนท่อและใช้เครื่องมือพิเศษ เช่น คีม หรือแม่พิมพ์ เพื่อขึ้นรูป ดัด ตัด หรือบิดแก้วให้เป็นรูปร่างที่ต้องการ ประเภทของแก้ว: การเป่าแก้วสามารถใช้ได้ทั้งแก้วอ่อน (soft glass) และแก้วบอโรซิลิเกต (borosilicate glass) ซึ่งมีจุดหลอมเหลวและความต้องการอุณหภูมิเชื้อเพลิงที่แตกต่างกัน
                    </p>
                  </div>
                </div>
                <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
                  {[7, 8, 9, 10].map((num) => (
                    <div key={num} className="aspect-square relative overflow-hidden rounded-[2.5rem] shadow-sm bg-slate-200">
                      <Image src={`/images/s0${num}.jpg`} alt={`glass-${num}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2. แผนกช่างประดิษฐ์หัวโขน - ข้อมูลเดิมครบถ้วน */}
          <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-slate-100">
            <div className="p-10 md:p-16">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/2 space-y-6">
                  <span className="text-yellow-600 font-bold tracking-widest uppercase text-sm">Thai Traditional Craft</span>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                    แผนกช่างประดิษฐ์ <br/><span className="text-yellow-700">หัวโขน</span>
                  </h2>
                  <div className="h-1.5 w-20 bg-yellow-700 rounded-full"></div>
                  <p className="text-slate-800 text-lg leading-relaxed indent-10">
                    <span className="font-bold"> แผนกช่างประดิษฐ์หัวโขน</span> หัวโขนเป็นงานศิลปะชั้นสูงของไทยประเภทประณีตศิลป์ที่มีความวิจิตรตระการตา มีรายละเอียดดังนี้: •ลักษณะและวัตถุประสงค์: หัวโขนใช้สำหรับสวมครอบศีรษะ ปิดบังใบหน้าของผู้แสดงโขนอย่างมิดชิด •การสร้างหัวโขนมีมาตั้งแต่โบราณ วัสดุสำคัญคือกระดาษที่ใช้ทำโครง และดินสำหรับปั้นรายละเอียด เพื่อให้มีความทนทานและน้ำหนักเบา นอกจากจะเป็นอุปกรณ์การแสดงแล้ว ยังมักใช้ในสำนวน "สวมหัวโขน" หรือ "ถอดหัวโขน"
                  </p>
                </div>
                <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
                  {[11, 12, 13, 14].map((num) => (
                    <div key={num} className="aspect-square relative overflow-hidden rounded-[2.5rem] shadow-sm bg-slate-200">
                      <Image src={`/images/s0${num}.jpg`} alt={`โขน-${num}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3. แผนกตัดเย็บเสื้อผ้า - ข้อมูลเดิมครบถ้วน */}
          <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-slate-100">
            <div className="p-10 md:p-16">
              <div className="flex flex-col lg:flex-row-reverse gap-12 items-center">
                <div className="lg:w-1/2 space-y-6">
                  <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Professional Dressmaking</span>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                    แผนกตัดเย็บ <br/><span className="text-blue-800">เสื้อผ้า</span>
                  </h2>
                  <div className="h-1.5 w-20 bg-blue-800 rounded-full"></div>
                  <p className="text-slate-800 text-lg leading-relaxed indent-10">
                    <span className="font-bold">แผนกตัดเย็บเสื้อผ้า</span> มีหน้าที่หลักในการสร้างสรรค์และผลิตเสื้อผ้า โดยเริ่มตั้งแต่กระบวนการสร้างแบบแพทเทิร์นและใช้ระบบคอมพิวเตอร์ช่วยออกแบบ (CAD) ไปจนถึงการตัดผ้าตามแบบอย่างแม่นยำและการเย็บประกอบด้วยจักรเย็บผ้าประเภทต่างๆ ช่างตัดเย็บยังมีหน้าที่วัดตัว ปรับแต่ง และแก้ไขเสื้อผ้าให้พอดีกับสัดส่วนลูกค้า รวมถึงการคัดสรรวัสดุ ผ้า และโทนสีที่เหมาะสม เพื่อให้ได้เสื้อผ้าที่มีคุณภาพและตรงตามความต้องการ
                  </p>
                </div>
                <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
                  {[15, 16, 17, 18].map((num) => (
                    <div key={num} className="aspect-square relative overflow-hidden rounded-[2.5rem] shadow-sm bg-slate-200">
                      <Image src={`/images/s0${num}.jpg`} alt={`เย็บ-${num}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4. ศิลปะลายรดน้ำ - ข้อมูลเดิมครบถ้วน */}
          <div className="bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden">
            <div className="p-10 md:p-16 relative">
              <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none text-white text-9xl font-black">ศิลปะ</div>
              <div className="relative z-10 space-y-12">
                <div className="text-center max-w-3xl mx-auto space-y-4">
                  <h2 className="text-4xl md:text-6xl font-black text-yellow-500 uppercase">ศิลปะลายรดน้ำ</h2>
                  <p className="text-slate-400 text-lg">งานประณีตศิลป์ไทยในงานช่างรัก ส่วนหนึ่งของช่างสิบหมู่</p>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[19, 20, 21, 22].map((num) => (
                    <div key={num} className="aspect-square relative border-2 border-yellow-900/50 rounded-[2rem] overflow-hidden bg-slate-800">
                      <Image src={`/images/s0${num}.jpg`} alt={`ลายรดน้ำ-${num}`} fill className="object-cover transition-transform duration-500 hover:scale-105" />
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-slate-300 border-t border-slate-800 pt-10 text-lg leading-relaxed">
                  <p className="indent-10">•ศิลปะลายรดน้ำเป็นงานประณีตศิลป์ไทยที่ใช้ตกแต่งสิ่งของเครื่องใช้ที่ทำด้วยไม้เป็นส่วนใหญ่ และจัดอยู่ในงานช่างรัก ซึ่งเป็นส่วนหนึ่งของช่างสิบหมู่ กระบวนการสร้างสรรค์จิตรกรรมลายรดน้ำมีวัตถุประสงค์หลักเพื่อสร้างความเข้าใจในศิลปะแขนงนี้</p>
                  <p className="indent-10">•ลวดลาย: ลวดลายที่นิยมใช้ตกแต่งมักเป็นรูปภาพเรื่องราวต่างๆ ประกอบลายเครือกระหนกเป็นส่วนใหญ่ หรือลายใบเทศและลายเครือเถาใบเทศที่ได้รับอิทธิพลจากจีน</p>
                </div>
              </div>
            </div>
          </div>

          {/* 5. คาเฟ่ใกล้วังปลา - ข้อมูลเดิม + ปรับรูป s023, s024 ให้พอดีกรอบที่สุด */}
          <div className="bg-emerald-900 rounded-[3rem] shadow-2xl overflow-hidden relative">
            <div className="p-10 md:p-16 relative z-10">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                <div className="lg:w-1/2 space-y-8 text-white">
                  <div className="space-y-4">
                    <span className="text-emerald-400 font-bold tracking-widest uppercase text-sm">VISITOR SERVICE & CAFE</span>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight">
                      พักผ่อนหย่อนใจ <br/><span className="text-emerald-400">ณ คาเฟ่ใกล้วังปลา</span>
                    </h2>
                    <div className="h-1.5 w-20 bg-emerald-500 rounded-full"></div>
                  </div>
                  <p className="text-emerald-100 text-lg leading-relaxed indent-10">
                    คาเฟ่แห่งนี้ตั้งอยู่บริเวณที่ร่มรื่นที่สุด <span className="font-bold underline decoration-emerald-500">ใกล้วังปลา</span> ซึ่งเป็นจุดที่นักท่องเที่ยวนิยมมานั่งพักผ่อนชมฝูงปลาธรรมชาติแหวกว่ายในสระน้ำขนาดใหญ่ บรรยากาศเงียบสงบ เหมาะแก่การนั่งผ่อนคลายหลังจากเดินเยี่ยมชมหัตถศิลป์ไทย
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-emerald-800/40 p-6 rounded-3xl border border-emerald-700/50">
                      <h4 className="text-emerald-300 font-bold mb-2">🍦 เมนูไอศกรีม</h4>
                      <p className="text-sm text-emerald-200/80">ดื่มด่ำกับไอศกรีมหลากหลายรสชาติ ทั้งแบบโคนและถ้วย โดยมีไฮไลท์เป็นรสผลไม้ไทยตามฤดูกาลที่ให้ความสดชื่นได้เป็นอย่างดี</p>
                    </div>
                    <div className="bg-emerald-800/40 p-6 rounded-3xl border border-emerald-700/50">
                      <h4 className="text-emerald-300 font-bold mb-2">☕ เครื่องดื่มจำหน่าย</h4>
                      <p className="text-sm text-emerald-200/80">ให้บริการเครื่องดื่มเย็นและร้อน ทั้งชา กาแฟสดคุณภาพ และน้ำสมุนไพรสูตรพิเศษที่คัดสรรมาเพื่อต้อนรับผู้เข้าชมโดยเฉพาะ</p>
                    </div>
                  </div>
                </div>
                
                {/* ส่วนแสดงรูปภาพ s023, s024 ปรับสัดส่วนให้พอดีกรอบแนวตั้ง */}
                <div className="lg:w-1/2 w-full grid grid-cols-2 gap-4">
                  {[23, 24].map((num) => (
                    <div key={num} className="aspect-[4/5] relative overflow-hidden rounded-[2.5rem] bg-emerald-800 border border-emerald-700/50 shadow-2xl">
                      <Image 
                        src={`/images/s0${num}.jpg`} 
                        alt={`cafe-${num}`} 
                        fill 
                        className="object-cover" 
                      />
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}