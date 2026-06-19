import Link from "next/link";
import Footersection from '@/app/components/Footersection'

export default function Home() {
  return (
    <div>
      {/* ===== Hero Section: เครื่องบินจำลอง RC สไตล์หรูหรา ===== */}
      <div className="relative overflow-hidden bg-gradient-to-b from-zinc-950 via-zinc-900 to-black text-white min-h-[calc(100vh-64px)] flex flex-col justify-center items-center px-4">

        {/* เส้นไฟตกแต่งพื้นหลัง */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-700/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative text-center max-w-3xl mx-auto space-y-6">
          <span className="px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.2em] bg-amber-500/10 text-amber-400 border border-amber-500/30 inline-block">
            ✈ Premium RC Aircraft Collection
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white">
            เครื่องบินจำลองระดับ
            <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400">
              พรีเมียม เพื่อนักบินตัวจริง
            </span>
          </h1>

          <p className="text-lg text-zinc-400 max-w-xl mx-auto font-light leading-relaxed">
            คัดสรรเครื่องบิน RC และโมเดลจำลองคุณภาพสูงจากทั่วโลก
            ประกอบละเอียด บินนิ่ง ทนทาน เหมาะสำหรับนักสะสมและนักบินผู้ใฝ่หาความเป็นเลิศ
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/service"
              className="rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-3.5 font-semibold text-zinc-950 shadow-lg shadow-amber-500/20 transition hover:scale-105 hover:shadow-amber-500/40"
            >
              เลือกซื้อเครื่องบิน
            </Link>
            <Link
              href="/about"
              className="rounded-full border border-zinc-700 px-8 py-3.5 font-semibold text-white transition hover:border-amber-500/50 hover:bg-white/5"
            >
              เกี่ยวกับเรา
            </Link>
          </div>
        </div>

        {/* แถบการ์ดนำทาง */}
        <div className="relative grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl w-full mt-16 px-4">

          <Link href="/about" className="group p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
            <div className="text-2xl mb-2">🏆</div>
            <h2 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">เกี่ยวกับเรา</h2>
            <p className="text-sm text-zinc-500 mt-1">ความเชี่ยวชาญและมาตรฐานของเรา</p>
          </Link>
          <Link href="/service" className="group p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
            <div className="text-2xl mb-2">✈️</div>
            <h2 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">สินค้าและบริการ</h2>
            <p className="text-sm text-zinc-500 mt-1">เครื่องบิน RC ทุกรุ่น พร้อมบริการหลังการขาย</p>
          </Link>
          <Link href="/contact" className="group p-6 rounded-2xl bg-zinc-900/60 border border-zinc-800 hover:border-amber-500/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]">
            <div className="text-2xl mb-2">📞</div>
            <h2 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">ติดต่อเรา</h2>
            <p className="text-sm text-zinc-500 mt-1">ปรึกษาผู้เชี่ยวชาญก่อนตัดสินใจซื้อ</p>
          </Link>
        </div>
      </div>

      {/* ===== Card Section: เครื่องบินแนะนำ ===== */}
      <section className="py-20 bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-12 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-500">Best Sellers</span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-white">เครื่องบินแนะนำประจำเดือน</h2>
            <p className="mt-3 text-zinc-500">คัดสรรรุ่นขายดี บินดี ทนทาน ตอบโจทย์ทุกระดับการบิน</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* การ์ดที่ 1 */}
            <div className="group rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/60 hover:border-amber-500/40 transition-all duration-300">
              <div className="relative w-full h-56 bg-zinc-800 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80"
                  alt="เครื่องบินเจ็ตจำลอง RC"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-amber-500 text-zinc-950 text-xs font-bold">
                  ขายดีอันดับ 1
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">
                  RC Jet Fighter Pro X1
                </h3>
                <p className="text-sm text-zinc-500 mt-1 leading-relaxed">
                  เครื่องบินเจ็ตจำลอง ความเร็วสูง ตัวถังคาร์บอนไฟเบอร์ บินนิ่งทุกสภาพอากาศ
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xl font-bold text-amber-400">฿24,900</span>
                  <button className="px-5 py-2 bg-white text-zinc-950 text-sm font-semibold rounded-full hover:bg-amber-400 transition-colors">
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            </div>

            {/* การ์ดที่ 2 */}
            <div className="group rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/60 hover:border-amber-500/40 transition-all duration-300">
              <div className="relative w-full h-56 bg-zinc-800 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=600&q=80"
                  alt="เครื่องบินใบพัดจำลอง RC"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">
                  Classic Warbird Replica
                </h3>
                <p className="text-sm text-zinc-500 mt-1 leading-relaxed">
                  จำลองเครื่องบินรบยุคคลาสสิก งานไม้บัลซ่าแฮนด์เมด รายละเอียดคมชัด
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xl font-bold text-amber-400">฿18,500</span>
                  <button className="px-5 py-2 bg-white text-zinc-950 text-sm font-semibold rounded-full hover:bg-amber-400 transition-colors">
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            </div>

            {/* การ์ดที่ 3 */}
            <div className="group rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-900/60 hover:border-amber-500/40 transition-all duration-300">
              <div className="relative w-full h-56 bg-zinc-800 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=600&q=80"
                  alt="โดรนเครื่องบินจำลองพรีเมียม"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-zinc-100 text-zinc-950 text-xs font-bold">
                  มาใหม่
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white">
                  Glider Elite Long-Range
                </h3>
                <p className="text-sm text-zinc-500 mt-1 leading-relaxed">
                  เครื่องบินร่อนระยะไกล ปีกกว้างพิเศษ ใช้พลังงานแบตเตอรี่ บินได้นานต่อเนื่อง
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-xl font-bold text-amber-400">฿32,000</span>
                  <button className="px-5 py-2 bg-white text-zinc-950 text-sm font-semibold rounded-full hover:bg-amber-400 transition-colors">
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===== Footer ===== */}
      <Footersection />
    </div>
  );
}