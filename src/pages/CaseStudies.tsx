export default function CaseStudies() {
  const cases = [
    {
      company: "Amazon",
      title: "AI Smart Warehouse",
      desc: "Amazon ใช้ AI และหุ่นยนต์อัตโนมัติในการบริหารคลังสินค้า โดยวิเคราะห์ข้อมูลพลังงานและการทำงานของอุปกรณ์แบบ Real-time",
      details: ["ควบคุมระบบแสงสว่างและอุณหภูมิอัตโนมัติ", "ใช้หุ่นยนต์ช่วยจัดเก็บสินค้า"],
      stat: "🔋 ลดพลังงานคลังสินค้า ≈ 20%",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=600&h=300"
    },
    {
      company: "DHL",
      title: "AI Route Optimization",
      desc: "DHL ใช้ AI วิเคราะห์เส้นทางการขนส่ง ข้อมูลจราจร และปริมาณสินค้า เพื่อลดการใช้เชื้อเพลิงและเวลาเดินทาง",
      details: ["ลดการใช้น้ำมันเชื้อเพลิง", "ลดการปล่อย CO₂"],
      stat: "🚚 ลดพลังงานขนส่ง 10–25%",
      image: "https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?auto=format&fit=crop&q=80&w=600&h=300"
    },
    {
      company: "Walmart",
      title: "AI Energy Management",
      desc: "Walmart ใช้ AI วิเคราะห์การใช้พลังงานในคลังสินค้าและศูนย์กระจายสินค้า เพื่อปรับปรุงการใช้ไฟฟ้าและระบบทำความเย็น",
      details: ["ควบคุมระบบทำความเย็นอัตโนมัติ", "ลดการใช้ไฟฟ้าในช่วง Peak"],
      stat: "⚡ ลดพลังงานรวม ≈ 15%",
      image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80&w=600&h=300"
    },
    {
      company: "Alibaba",
      title: "AI Green Logistics",
      desc: "Alibaba นำ AI มาใช้ในคลังสินค้าและศูนย์ข้อมูล เพื่อวิเคราะห์และลดการใช้พลังงาน พร้อมสนับสนุน Green Supply Chain",
      details: ["ใช้ AI วิเคราะห์โหลดพลังงาน", "เพิ่มประสิทธิภาพการจัดการคลังสินค้า"],
      stat: "🌱 ลดพลังงาน ≈ 15–20%",
      image: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80&w=600&h=300"
    },
    {
      company: "UPS",
      title: "Smart Route Planning",
      desc: "UPS ใช้ระบบ AI ORION วิเคราะห์เส้นทางขนส่ง เพื่อลดระยะทางการเดินรถและการใช้น้ำมัน",
      details: ["ลดระยะทางขนส่งหลายล้านกิโลเมตรต่อปี", "ลดต้นทุนเชื้อเพลิง"],
      stat: "⛽ ประหยัดน้ำมันกว่า 10 ล้านแกลลอน/ปี",
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=600&h=300"
    },
    {
      company: "FedEx",
      title: "AI Predictive Logistics",
      desc: "FedEx ใช้ AI วิเคราะห์ข้อมูลการขนส่ง และคาดการณ์ความต้องการล่วงหน้า เพื่อลดเที่ยวรถที่ไม่จำเป็น",
      details: ["เพิ่มประสิทธิภาพการจัดส่ง", "ลดพลังงานจากการเดินรถซ้ำซ้อน"],
      stat: "📦 ลดพลังงานขนส่ง ≈ 12–18%",
      image: "https://images.unsplash.com/photo-1580674684081-7617fbf3d745?auto=format&fit=crop&q=80&w=600&h=300"
    },
    {
      company: "Siemens",
      title: "Digital Twin for Energy",
      desc: "Siemens ใช้ Digital Twin จำลองการใช้พลังงาน ในโรงงานและคลังสินค้า เพื่อทดสอบแนวทางลดพลังงานก่อนใช้งานจริง",
      details: ["จำลองการใช้พลังงานล่วงหน้า", "ลดความเสี่ยงในการลงทุน"],
      stat: "🧠 ลดต้นทุนพลังงานระยะยาว",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=600&h=300"
    },
    {
      company: "Tesla",
      title: "AI Energy Optimization",
      desc: "Tesla ใช้ AI วิเคราะห์พลังงานในระบบโลจิสติกส์ และการขนส่ง เพื่อเพิ่มประสิทธิภาพการใช้พลังงาน และลดการปล่อยคาร์บอน",
      details: ["ใช้ข้อมูลแบบ Real-time", "สนับสนุน Carbon Neutral"],
      stat: "🌍 ลดการปล่อย CO₂ อย่างมีนัยสำคัญ",
      image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=600&h=300"
    }
  ];

  return (
    <section>
      <span className="tech-label">Global Implementation</span>
      <h2 className="text-4xl font-bold mb-10">กรณีศึกษาการใช้ AI เพื่อลดการใช้พลังงานในซัพพลายเชน</h2>
      
      <div className="card mb-12">
        <p className="text-lg">
          กรณีศึกษาต่อไปนี้แสดงให้เห็นถึงการประยุกต์ใช้ปัญญาประดิษฐ์ (AI)
          ในการปรับปรุงประสิทธิภาพพลังงานในซัพพลายเชน
          ทั้งในภาคคลังสินค้า การขนส่ง และระบบโลจิสติกส์ระดับโลก
          ซึ่งช่วยลดต้นทุนและสนับสนุนการดำเนินธุรกิจอย่างยั่งยืน
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {cases.map((item, idx) => (
          <div key={idx} className="group overflow-hidden rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="relative h-48 overflow-hidden">
              <img 
                src={item.image} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                alt={item.company} 
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-green-700 shadow-sm">
                {item.company}
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="mb-4 text-sm leading-relaxed">{item.desc}</p>
              <ul className="mb-6 space-y-1">
                {item.details.map((detail, didx) => (
                  <li key={didx} className="text-xs flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-green-500" />
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="stat text-sm font-mono">{item.stat}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
