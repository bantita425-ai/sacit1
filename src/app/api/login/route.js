import { NextResponse } from "next/server";
import pool from "@/lib/db";
import bcrypt from "bcryptjs"; // ต้องลง npm install bcryptjs ก่อนนะครับ

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    // 1. ค้นหาผู้ใช้จากอีเมลในตาราง users
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    // 2. ถ้าไม่พบอีเมลในระบบ
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: "ไม่พบบัญชีผู้ใช้นี้ หรืออีเมลไม่ถูกต้อง" },
        { status: 401 }
      );
    }

    const user = result.rows[0];

    // 3. ตรวจสอบรหัสผ่านที่กรอกมา กับ รหัสที่ Hash ไว้ในฐานข้อมูล
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return NextResponse.json(
        { error: "รหัสผ่านไม่ถูกต้อง" },
        { status: 401 }
      );
    }

    // 4. ถ้าผ่านหมด ให้ส่งข้อมูลกลับไป (ไม่ส่ง password กลับไปเพื่อความปลอดภัย)
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        firstName: user.first_name,
        surname: user.surname,
        email: user.email,
        phone: user.phone
      },
    });

  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json(
      { error: "เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์" },
      { status: 500 }
    );
  }
}