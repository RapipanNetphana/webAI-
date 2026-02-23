import { Box, Map, Radio, Layers, Warehouse, Cpu } from 'lucide-react';

export default function Innovations() {
  const innovations = [
    {
      title: "Artificial Intelligence (AI)",
      icon: Cpu,
      desc: "ปัญญาประดิษฐ์ (Artificial Intelligence: AI) เป็นเทคโนโลยีแกนหลักที่ใช้ในการวิเคราะห์ข้อมูลขนาดใหญ่ จากระบบคลังสินค้าและการขนส่ง เพื่อช่วยตัดสินใจและปรับปรุงการใช้พลังงานอย่างมีประสิทธิภาพ",
      details: [
        "วิเคราะห์พฤติกรรมการใช้พลังงานของระบบโลจิสติกส์",
        "ปรับกระบวนการทำงานให้เหมาะสมแบบอัตโนมัติ",
        "สนับสนุนการตัดสินใจเชิงกลยุทธ์ด้านพลังงาน"
      ],
      results: ["ลดการใช้พลังงานรวม 10–25%", "ลดต้นทุนการดำเนินงานระยะยาว", "สนับสนุน Green Supply Chain"]
    },
    {
      title: "AI Demand Forecasting",
      icon: Layers,
      desc: "ใช้ Machine Learning วิเคราะห์ข้อมูลยอดขายในอดีต ฤดูกาล แนวโน้มตลาด และพฤติกรรมลูกค้า เพื่อคาดการณ์ความต้องการสินค้าอย่างแม่นยำ",
      details: [
        "ลดการผลิตเกินความจำเป็น",
        "ลดพลังงานในคลังสินค้า",
        "ลดของเสียและต้นทุนการจัดเก็บ"
      ],
      results: ["ลดพลังงานคลังสินค้า 15-20%", "ลดของเสีย"]
    },
    {
      title: "AI Route Optimization",
      icon: Map,
      desc: "วิเคราะห์เส้นทางขนส่งร่วมกับข้อมูลจราจร สภาพอากาศ และน้ำหนักสินค้าแบบ Real-time เพื่อเลือกเส้นทางที่ใช้พลังงานต่ำที่สุด",
      details: [
        "ลดการใช้น้ำมันเชื้อเพลิง",
        "ลดเวลาการขนส่ง",
        "ลดการปล่อยก๊าซ CO₂"
      ],
      results: ["ลดการใช้น้ำมัน 10-30%", "ลดการปล่อย CO₂"]
    },
    {
      title: "Internet of Things (IoT)",
      icon: Radio,
      desc: "IoT คือการเชื่อมต่อเซนเซอร์และอุปกรณ์ต่าง ๆ เข้ากับระบบเครือข่าย เพื่อเก็บข้อมูลด้านพลังงาน อุณหภูมิ และสถานะเครื่องจักรแบบ Real-time",
      details: [
        "ตรวจสอบการใช้พลังงานอย่างต่อเนื่อง",
        "ลดความเสียหายของสินค้า",
        "เพิ่มความแม่นยำในการควบคุมระบบ"
      ],
      results: ["ลดพลังงานคลังสินค้า 10-20%", "เพิ่มความแม่นยำ"]
    },
    {
      title: "Smart Warehouse",
      icon: Warehouse,
      desc: "คลังสินค้าอัจฉริยะที่ใช้ AI และ IoT ควบคุมแสงสว่าง เครื่องปรับอากาศ และหุ่นยนต์จัดเก็บสินค้าอย่างอัตโนมัติ",
      details: [
        "ใช้พลังงานเฉพาะพื้นที่ที่จำเป็น",
        "เพิ่มความเร็วในการจัดการสินค้า",
        "ลดต้นทุนแรงงานและพลังงาน"
      ],
      results: ["ลดพลังงาน 15-30%", "ลดต้นทุนแรงงาน"]
    },
    {
      title: "Digital Twin",
      icon: Box,
      desc: "Digital Twin คือการสร้างแบบจำลองดิจิทัล ของซัพพลายเชนและคลังสินค้า เพื่อจำลองและทดสอบการใช้พลังงานล่วงหน้า",
      details: [
        "จำลองเส้นทางและกระบวนการขนส่ง",
        "ลดความเสี่ยงในการตัดสินใจ",
        "เพิ่มความยั่งยืนของระบบ"
      ],
      results: ["ลดต้นทุนระยะยาว", "เพิ่มความยั่งยืน"]
    }
  ];

  return (
    <section>
      <span className="tech-label">Innovation Stack</span>
      <h2 className="text-4xl font-bold mb-10">นวัตกรรมและเทคโนโลยีที่สนับสนุนการใช้ AI</h2>
      
      <div className="card mb-12">
        <p className="text-lg">
          หน้านี้นำเสนอเทคโนโลยีสารสนเทศสมัยใหม่
          ที่มีบทบาทสำคัญในการลดการใช้พลังงาน
          และเพิ่มประสิทธิภาพของซัพพลายเชน
          โดยมุ่งเน้นการประยุกต์ใช้ AI
          ร่วมกับเทคโนโลยีดิจิทัลอื่น ๆ
          เพื่อสนับสนุนแนวคิด Green Supply Chain
          และความยั่งยืนในระยะยาว
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {innovations.map((item, idx) => (
          <div key={idx} className="card group">
            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-green-500 group-hover:text-white transition-colors">
                <item.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">{item.title}</h3>
            </div>
            <p className="mb-6 leading-relaxed">{item.desc}</p>
            
            <div className="mb-6">
              <h4 className="text-sm font-bold mb-3 text-black uppercase tracking-wider">Key Roles</h4>
              <ul className="space-y-2">
                {item.details.map((detail, didx) => (
                  <li key={didx} className="text-sm flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-2">
              {item.results.map((res, ridx) => (
                <span key={ridx} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-mono font-bold">
                  {res}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="card border-none shadow-xl bg-slate-50">
        <span className="tech-label">Performance Matrix</span>
        <h3 className="text-2xl font-bold mb-8">สรุปเทคโนโลยีและผลลัพธ์ด้านพลังงาน</h3>
        <div className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                <th>เทคโนโลยี</th>
                <th>แนวคิดและการประยุกต์ใช้</th>
                <th>ผลลัพธ์ด้านพลังงาน</th>
              </tr>
            </thead>
            <tbody>
              {innovations.map((item, idx) => (
                <tr key={idx}>
                  <td className="font-bold">{item.title}</td>
                  <td className="text-sm">{item.desc}</td>
                  <td className="font-bold text-green-600">{item.results[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
