import pool from "@/lib/db";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs"; // อย่าลืม npm install bcryptjs

export async function POST(req) {
  try {
    // 1. รับค่าใหม่จากหน้า Register (firstName, surname, phone, email, password)
    const { firstName, surname, email, phone, password } = await req.json();

    // 2. ตรวจสอบข้อมูลเบื้องต้น
    if (!firstName || !surname || !email || !password) {
      return NextResponse.json(
        { error: "กรุณากรอกข้อมูลให้ครบถ้วน" },
        { status: 400 }
      );
    }

    // 3. เข้ารหัสผ่านก่อนบันทึก (Security Best Practice)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. บันทึกลงตาราง users (ให้ชื่อ Column ตรงกับ SQL ที่เราสร้างไว้)
    const result = await pool.query(
      `INSERT INTO users (first_name, surname, email, phone, password)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, email, first_name`,
      [firstName, surname, email, phone, hashedPassword]
    );

    return NextResponse.json({
      success: true,
      message: "ลงทะเบียนสำเร็จ",
      user: result.rows[0],
    });

  } catch (error) {
    console.error("Database Error:", error);

    // ดัก Error กรณีอีเมลซ้ำ (Unique Constraint)
    if (error.code === '23505') {
      return NextResponse.json(
        { error: "อีเมลนี้ถูกใช้งานแล้ว" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดในการลงทะเบียน" },
      { status: 500 }
    );
  }
}