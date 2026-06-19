 'use client';
import { useState } from 'react';

export default function ServicePage() {
  // สร้าง Local State สำหรับปุ่มกดโหวตหรือกดไลก์หน้าบริการ
  const [likes, setLikes] = useState(0);

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>บริการของเรา</h1>
      <p style={{ color: "#666", marginBottom: "1.5rem" }}>ยินดีต้อนรับสู่หน้าจัดการและนำเสนอรูปแบบบริการ</p>
      
      <div style={{ padding: "1.5rem", border: "1px solid #ddd", borderRadius: "8px", backgroundColor: "#fafafa" }}>
        <h2 style={{ fontSize: "1.5rem", marginTop: 0 }}>ทำไมต้องเลือกเรา?</h2>
        <p style={{ color: "#444" }}>เราใส่ใจในทุกรายละเอียดเพื่อให้งานออกมาตอบโจทย์ความต้องการของคุณมากที่สุด</p>
        
        {/* ใช้ Local State จัดการสถานะบนหน้าจอ */}
        <button 
          onClick={() => setLikes(likes + 1)}
          style={{ padding: "0.5rem 1rem", backgroundColor: "#0070f3", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          👍 สนใจบริการนี้ ({likes})
        </button>
      </div>
    </div>
  );
}
