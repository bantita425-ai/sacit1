import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { writeFile, mkdir } from "fs/promises"; // เพิ่ม mkdir
import path from "path";
import { existsSync } from "fs"; // เพิ่มเช็คโฟลเดอร์

// GET: ดึงข้อมูล
export async function GET() {
  try {
    const result = await pool.query("SELECT * FROM products1 ORDER BY id DESC");
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json({ error: "โหลดไม่สำเร็จ" }, { status: 500 });
  }
}

// POST: เพิ่มใหม่
export async function POST(req) {
  try {
    const formData = await req.formData();
    const zone = formData.get("zone");
    const name = formData.get("name");
    const price = formData.get("price");
    const detail = formData.get("detail");
    const file = formData.get("image");

    let imagePath = "";

    if (file && typeof file !== "string" && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = Date.now() + "_" + file.name.replaceAll(" ", "_");
      const uploadDir = path.join(process.cwd(), "public/uploads");
      
      // สร้างโฟลเดอร์อัตโนมัติถ้ายังไม่มี
      if (!existsSync(uploadDir)) {
        await mkdir(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, filename);
      await writeFile(filePath, buffer);
      imagePath = `/uploads/${filename}`;
    }

    // ตรวจสอบชื่อ Column ในฐานข้อมูลของพี่อีกครั้ง ($1-$5)
    await pool.query(
      "INSERT INTO products1 (zone, name, price, detail, image) VALUES ($1, $2, $3, $4, $5)",
      [zone, name, price, detail, imagePath]
    );
    
    return NextResponse.json({ message: "เพิ่มสำเร็จ" });
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json({ error: "เพิ่มไม่สำเร็จ: " + error.message }, { status: 500 });
  }
}

// PUT: แก้ไข
export async function PUT(req) {
  try {
    const formData = await req.formData();
    const id = formData.get("id");
    const zone = formData.get("zone");
    const name = formData.get("name");
    const price = formData.get("price");
    const detail = formData.get("detail");
    const file = formData.get("image");
    
    let imagePath = formData.get("oldImage") || ""; 

    if (file && typeof file !== "string" && file.size > 0) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const filename = Date.now() + "_" + file.name.replaceAll(" ", "_");
      const uploadDir = path.join(process.cwd(), "public/uploads");
      
      if (!existsSync(uploadDir)) {
        await mkdir(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, filename);
      await writeFile(filePath, buffer);
      imagePath = `/uploads/${filename}`;
    }

    await pool.query(
      "UPDATE products1 SET zone=$1, name=$2, price=$3, detail=$4, image=$5 WHERE id=$6",
      [zone, name, price, detail, imagePath, id]
    );
    return NextResponse.json({ message: "แก้ไขสำเร็จ" });
  } catch (error) {
    console.error("PUT Error:", error);
    return NextResponse.json({ error: "แก้ไขไม่สำเร็จ" }, { status: 500 });
  }
}

// DELETE: ลบ
export async function DELETE(req) {
  try {
    const { id } = await req.json();
    await pool.query("DELETE FROM products1 WHERE id = $1", [id]);
    return NextResponse.json({ message: "ลบสำเร็จ" });
  } catch (error) {
    console.error("DELETE Error:", error);
    return NextResponse.json({ error: "ลบไม่สำเร็จ" }, { status: 500 });
  }
}