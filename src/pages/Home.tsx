import { Link } from 'react-router-dom';
import { ArrowRight, Battery, Truck, Leaf } from 'lucide-react';

export default function Home() {
  return (
    <section className="py-0">
      <div className="hero-container">
        <img 
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1920&h=1080" 
          className="hero-img" 
          alt="AI Supply Chain" 
        />
        <div className="hero-overlay">
          <span className="tech-label text-green-400">Next-Gen Logistics</span>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
            การใช้ AI เพื่อปรับปรุงประสิทธิภาพพลังงานในซัพพลายเชน
          </h1>
          <p className="text-xl text-slate-200 max-w-2xl mb-8 leading-relaxed">
            เว็บไซต์นี้พัฒนาขึ้นจากรายงานวิชาการ เพื่ออธิบายการประยุกต์ใช้ปัญญาประดิษฐ์ (AI) 
            ในการลดการใช้พลังงานของคลังสินค้าและการขนส่ง ผ่านการวิเคราะห์ข้อมูลอย่างเป็นระบบ
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/topic" className="btn">
              เริ่มศึกษาเนื้อหา <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div className="stat flex flex-col items-center gap-4">
          <div className="p-3 bg-green-50 rounded-full">
            <Battery className="w-8 h-8" />
          </div>
          <div className="text-lg">🔋 ลดการใช้พลังงาน</div>
        </div>
        <div className="stat flex flex-col items-center gap-4">
          <div className="p-3 bg-green-50 rounded-full">
            <Truck className="w-8 h-8" />
          </div>
          <div className="text-lg">🚚 เพิ่มประสิทธิภาพการขนส่ง</div>
        </div>
        <div className="stat flex flex-col items-center gap-4">
          <div className="p-3 bg-green-50 rounded-full">
            <Leaf className="w-8 h-8" />
          </div>
          <div className="text-lg">🌱 สนับสนุน Green Supply Chain</div>
        </div>
      </div>

      <div className="card bg-slate-50 border-none">
        <h3 className="text-2xl font-bold mb-6">เกี่ยวกับโครงการนี้</h3>
        <p className="text-lg leading-relaxed mb-6">
          เรามุ่งเน้นการนำเสนอข้อมูลเชิงลึกเกี่ยวกับนวัตกรรมที่กำลังเปลี่ยนโฉมหน้าอุตสาหกรรมโลจิสติกส์ 
          โดยเฉพาะการใช้ AI ในการจัดการพลังงานเพื่อความยั่งยืน 
          เนื้อหาประกอบด้วยหัวข้อที่ครอบคลุมตั้งแต่นวัตกรรมพื้นฐานไปจนถึงกรณีศึกษาจากบริษัทชั้นนำระดับโลก
        </p>
        <div className="flex gap-4">
          <Link to="/innovations" className="text-green-600 font-bold hover:underline">สำรวจนวัตกรรม</Link>
          <span className="text-slate-300">|</span>
          <Link to="/case-studies" className="text-green-600 font-bold hover:underline">ดูกรณีศึกษา</Link>
        </div>
      </div>
    </section>
  );
}
