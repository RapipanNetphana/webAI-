import { Rocket, Globe, Brain, ShieldCheck } from 'lucide-react';

export default function Future() {
  return (
    <section>
      <span className="tech-label">Future Roadmap</span>
      <h2 className="text-4xl font-bold mb-10">แนวโน้มและทิศทางในอนาคตของการใช้ AI</h2>

      <div className="card mb-12">
        <p className="text-lg">
          ในอนาคต ระบบซัพพลายเชนจะเผชิญกับแรงกดดันด้านต้นทุนพลังงาน
          ข้อกำหนดด้านสิ่งแวดล้อม และความคาดหวังของผู้มีส่วนได้ส่วนเสีย
          ปัญญาประดิษฐ์ (AI) จึงมีบทบาทสำคัญ
          ในการขับเคลื่อนซัพพลายเชนไปสู่ความยั่งยืน
          และการใช้พลังงานอย่างมีประสิทธิภาพมากยิ่งขึ้น
        </p>
      </div>

      <div className="space-y-12">
        {/* Trend 1 */}
        <div className="card group">
          <div className="flex items-start gap-6">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-all">
              <Rocket className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">1) AI Autonomous Supply Chain</h3>
              <p className="mb-4 leading-relaxed">
                ซัพพลายเชนในอนาคตจะพัฒนาไปสู่ระบบอัตโนมัติ
                ที่ AI สามารถตัดสินใจและควบคุมการดำเนินงานได้ด้วยตนเอง
                โดยอาศัยข้อมูลแบบ Real-time จากหลายแหล่ง
              </p>
              <ul className="space-y-2 mb-4">
                <li className="text-sm flex items-center gap-2">AI ควบคุมการใช้พลังงานในคลังสินค้าอัตโนมัติ</li>
                <li className="text-sm flex items-center gap-2">ลดการใช้พลังงานในช่วงที่ไม่มีการใช้งาน</li>
                <li className="text-sm flex items-center gap-2">เพิ่มความรวดเร็วในการตอบสนองต่อความเปลี่ยนแปลง</li>
              </ul>
              <div className="stat text-sm font-mono">🤖 เพิ่มประสิทธิภาพพลังงานทั้งระบบ</div>
            </div>
          </div>
        </div>

        {/* Trend 2 */}
        <div className="card group">
          <div className="flex items-start gap-6">
            <div className="p-4 bg-green-50 text-green-600 rounded-2xl group-hover:bg-green-600 group-hover:text-white transition-all">
              <Globe className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">2) Carbon-Aware & Energy-Aware Logistics</h3>
              <p className="mb-4 leading-relaxed">
                แนวคิด Carbon-Aware Logistics
                คือการนำข้อมูลการปล่อยคาร์บอนและการใช้พลังงาน
                มาเป็นปัจจัยสำคัญในการตัดสินใจด้านโลจิสติกส์
              </p>
              <ul className="space-y-2 mb-4">
                <li className="text-sm flex items-center gap-2">เลือกเส้นทางที่ปล่อยคาร์บอนต่ำ</li>
                <li className="text-sm flex items-center gap-2">วางแผนการขนส่งตามช่วงเวลาที่ใช้พลังงานต่ำ</li>
                <li className="text-sm flex items-center gap-2">สนับสนุนเป้าหมาย Net Zero Carbon</li>
              </ul>
              <div className="stat text-sm font-mono">🌍 ลดผลกระทบต่อสิ่งแวดล้อมอย่างยั่งยืน</div>
            </div>
          </div>
        </div>

        {/* Trend 3 */}
        <div className="card group">
          <div className="flex items-start gap-6">
            <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl group-hover:bg-purple-600 group-hover:text-white transition-all">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">3) Digital Twin เพื่อการวางแผนพลังงานล่วงหน้า</h3>
              <p className="mb-4 leading-relaxed">
                Digital Twin จะมีบทบาทเพิ่มขึ้นในการจำลอง
                การใช้พลังงานของคลังสินค้าและระบบขนส่ง
                เพื่อทดสอบสถานการณ์ต่าง ๆ ก่อนนำไปใช้จริง
              </p>
              <ul className="space-y-2 mb-4">
                <li className="text-sm flex items-center gap-2">จำลองการใช้พลังงานในระยะยาว</li>
                <li className="text-sm flex items-center gap-2">ทดสอบแนวทางลดพลังงานหลายรูปแบบ</li>
                <li className="text-sm flex items-center gap-2">ลดความเสี่ยงจากการลงทุนผิดพลาด</li>
              </ul>
              <div className="stat text-sm font-mono">🧠 เพิ่มความแม่นยำในการวางแผนพลังงาน</div>
            </div>
          </div>
        </div>

        {/* Trend 4 */}
        <div className="card group">
          <div className="flex items-start gap-6">
            <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl group-hover:bg-amber-600 group-hover:text-white transition-all">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">4) การผสาน AI กับ ESG และ Green Supply Chain</h3>
              <p className="mb-4 leading-relaxed">
                องค์กรจะนำ AI มาใช้เพื่อสนับสนุนการดำเนินธุรกิจ
                ตามหลัก ESG (Environmental, Social, Governance)
                โดยเฉพาะด้านสิ่งแวดล้อมและพลังงาน
              </p>
              <ul className="space-y-2 mb-4">
                <li className="text-sm flex items-center gap-2">รายงานการใช้พลังงานและคาร์บอนแบบอัตโนมัติ</li>
                <li className="text-sm flex items-center gap-2">เพิ่มความโปร่งใสด้านพลังงาน</li>
                <li className="text-sm flex items-center gap-2">สร้างความเชื่อมั่นให้ผู้มีส่วนได้ส่วนเสีย</li>
              </ul>
              <div className="stat text-sm font-mono">🌱 สนับสนุนความยั่งยืนขององค์กร</div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="mt-16 card p-10">
        <span className="tech-label">Strategic Recommendations</span>
        <h3 className="text-2xl font-bold mb-8">ข้อเสนอแนะสำหรับการพัฒนาในอนาคต</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              องค์กรควรเริ่มจากการเก็บข้อมูลพลังงานอย่างเป็นระบบ
            </li>
            <li className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
              ลงทุนใน AI และ IoT ที่เหมาะสมกับบริบทขององค์กร
            </li>
          </ul>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              พัฒนาองค์ความรู้ด้าน Data & AI ให้บุคลากร
            </li>
            <li className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              ผสาน AI เข้ากับกลยุทธ์ด้านความยั่งยืน
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
