import { Cpu, Database, Activity, Warehouse, Truck, BarChart3, CheckCircle2 } from 'lucide-react';

export default function Topic() {
  return (
    <section>
      <span className="tech-label">Overview & Strategy</span>
      <h2 className="text-4xl font-bold mb-10">การใช้ AI เพื่อปรับปรุงประสิทธิภาพพลังงานในซัพพลายเชน</h2>

      <div className="card">
        <p className="text-lg leading-relaxed">
          ซัพพลายเชน (Supply Chain) เป็นกระบวนการที่เกี่ยวข้องกับการผลิต
          การจัดเก็บ การขนส่ง และการกระจายสินค้า
          ซึ่งล้วนใช้พลังงานในปริมาณสูง
          โดยเฉพาะในคลังสินค้าและระบบโลจิสติกส์
          การนำปัญญาประดิษฐ์ (Artificial Intelligence: AI)
          เข้ามาประยุกต์ใช้
          จึงเป็นแนวทางสำคัญในการลดการใช้พลังงาน
          เพิ่มประสิทธิภาพการดำเนินงาน
          และสนับสนุนการพัฒนาอย่างยั่งยืน
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
        {/* Importance */}
        <div className="card">
          <span className="tech-label">Strategic Importance</span>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            ความสำคัญของการใช้ AI ในซัพพลายเชนด้านพลังงาน
          </h3>
          <ul className="space-y-4">
            {[
              "ลดต้นทุนด้านพลังงานและโลจิสติกส์",
              "เพิ่มประสิทธิภาพการใช้ทรัพยากร",
              "ลดผลกระทบต่อสิ่งแวดล้อม",
              "สนับสนุนเป้าหมายด้านความยั่งยืน (Sustainability)"
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* AI Role */}
        <div className="card">
          <span className="tech-label">Operational Role</span>
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            บทบาทของ AI ในการจัดการพลังงาน
          </h3>
          <p className="mb-4">
            AI มีความสามารถในการวิเคราะห์ข้อมูลจำนวนมาก
            จากเซนเซอร์ ระบบ IoT และฐานข้อมูลการดำเนินงาน
            เพื่อนำไปใช้ในการตัดสินใจเชิงพลังงานอย่างแม่นยำ
          </p>
          <ul className="space-y-2">
            {[
              "วิเคราะห์รูปแบบการใช้พลังงานในคลังสินค้า",
              "คาดการณ์ความต้องการพลังงานล่วงหน้า",
              "ปรับการใช้พลังงานให้เหมาะสมแบบ Real-time",
              "ลดการสูญเสียพลังงานที่ไม่จำเป็น"
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Warehouse */}
      <div className="card">
        <span className="tech-label">Smart Infrastructure</span>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Warehouse className="w-5 h-5" />
          การใช้ AI ในคลังสินค้า (Smart Warehouse)
        </h3>
        <p className="mb-6">
          คลังสินค้าเป็นจุดที่มีการใช้พลังงานสูง
          เช่น ระบบแสงสว่าง ระบบปรับอากาศ
          และอุปกรณ์ขนถ่ายสินค้า
          AI สามารถช่วยเพิ่มประสิทธิภาพพลังงานได้อย่างมาก
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 bg-green-50 rounded-2xl border border-green-100 text-center">
            <div className="text-xl font-bold mb-2">ควบคุมแสงสว่าง</div>
            <div className="text-sm">และอุณหภูมิอัตโนมัติ</div>
          </div>
          <div className="p-6 bg-green-50 rounded-2xl border border-green-100 text-center">
            <div className="text-xl font-bold mb-2">วางตำแหน่งสินค้า</div>
            <div className="text-sm">เพื่อลดการเคลื่อนย้าย</div>
          </div>
          <div className="p-6 bg-green-50 rounded-2xl border border-green-100 text-center">
            <div className="text-xl font-bold mb-2">หุ่นยนต์</div>
            <div className="text-sm">และระบบอัตโนมัติ</div>
          </div>
        </div>
        <p className="stat mt-6">🏭 ลดการใช้พลังงานในคลังสินค้าได้อย่างมีนัยสำคัญ</p>
      </div>

      {/* Transport */}
      <div className="card">
        <span className="tech-label">Logistics Optimization</span>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Truck className="w-5 h-5" />
          การใช้ AI ในการขนส่งและโลจิสติกส์
        </h3>
        <p className="mb-6">
          ระบบขนส่งเป็นแหล่งใช้พลังงานและปล่อยคาร์บอนจำนวนมาก
          AI สามารถช่วยวิเคราะห์และวางแผนการขนส่ง
          เพื่อลดการใช้พลังงานและเพิ่มประสิทธิภาพ
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            "วิเคราะห์เส้นทางที่ประหยัดพลังงานที่สุด",
            "ลดเที่ยวรถที่ไม่จำเป็น",
            "คาดการณ์เวลาส่งมอบอย่างแม่นยำ",
            "ลดการปล่อยก๊าซเรือนกระจ"
          ].map((text, i) => (
            <li key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              {text}
            </li>
          ))}
        </ul>
        <p className="stat mt-6">🚚 เพิ่มประสิทธิภาพพลังงานในการขนส่ง</p>
      </div>

      {/* Data Analytics */}
      <div className="card">
        <span className="tech-label">Data Intelligence</span>
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          บทบาทของข้อมูลและการวิเคราะห์ (Data Analytics)
        </h3>
        <p className="mb-6">
          การใช้ AI ให้มีประสิทธิภาพ จำเป็นต้องอาศัยข้อมูลที่มีคุณภาพ
          ทั้งข้อมูลพลังงาน การขนส่ง และการดำเนินงาน
          การวิเคราะห์ข้อมูลช่วยให้องค์กรเข้าใจปัญหาเชิงลึก
          และวางแผนการใช้พลังงานได้อย่างเหมาะสม
        </p>
        <ul className="space-y-3">
          {[
            "รวบรวมข้อมูลจาก IoT และระบบ ERP",
            "วิเคราะห์แนวโน้มการใช้พลังงาน",
            "สนับสนุนการตัดสินใจเชิงกลยุทธ์"
          ].map((text, i) => (
            <li key={i} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      {/* Summary */}
      <div className="card">
        <h3 className="text-xl font-bold mb-4">สรุปภาพรวมของหัวข้อ</h3>
        <p>
          การใช้ AI เพื่อปรับปรุงประสิทธิภาพพลังงานในซัพพลายเชน
          ไม่เพียงช่วยลดต้นทุนด้านพลังงาน
          แต่ยังช่วยเพิ่มขีดความสามารถในการแข่งขันขององค์กร
          และสนับสนุนการพัฒนาอย่างยั่งยืนในระยะยาว
        </p>
      </div>

      <div className="mt-12">
        <span className="tech-label">Visual Learning</span>
        <h3 className="text-xl font-bold mb-6">วีดีโอตัวอย่างการใช้งาน</h3>
        <div className="video-container">
          <iframe 
            src="https://www.youtube.com/embed/CSCEjXn2AhA"
            title="AI Energy Supply Chain"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen>
          </iframe>
        </div>
      </div>
    </section>
  );
}
