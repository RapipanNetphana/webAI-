export default function References() {
  const references = [
    {
      author: "McKinsey & Company",
      year: "2024",
      title: "Artificial Intelligence in Supply Chain Optimization.",
      desc: "รายงานเชิงกลยุทธ์ที่อธิบายบทบาทของ AI ในการเพิ่มประสิทธิภาพการดำเนินงาน ลดต้นทุน และลดการใช้พลังงาน ในระบบโลจิสติกส์และซัพพลายเชน"
    },
    {
      author: "Gartner",
      year: "2023",
      title: "Emerging Technologies for Sustainable Supply Chain.",
      desc: "รายงานแนวโน้มเทคโนโลยีสำคัญ เช่น AI, IoT และ Digital Twin ที่ช่วยสนับสนุนการพัฒนา Green & Sustainable Supply Chain"
    },
    {
      author: "World Economic Forum",
      year: "2023",
      title: "Harnessing AI for Energy Efficiency in Logistics.",
      desc: "เอกสารวิเคราะห์บทบาทของ AI ในการลดการใช้พลังงาน และการปล่อยก๊าซเรือนกระจก ในภาคโลจิสติกส์และการขนส่ง"
    },
    {
      author: "International Energy Agency (IEA)",
      year: "2022",
      title: "Digitalization and Energy.",
      desc: "รายงานวิชาการที่อธิบายการใช้เทคโนโลยีดิจิทัล รวมถึง AI และ IoT ในการเพิ่มประสิทธิภาพการใช้พลังงาน ในภาคอุตสาหกรรมและการขนส่ง"
    },
    {
      author: "Amazon",
      year: "2023",
      title: "Amazon Sustainability Report.",
      desc: "รายงานด้านความยั่งยืนของ Amazon ที่นำเสนอการใช้ AI Smart Warehouse และ Robotics เพื่อลดการใช้พลังงานในคลังสินค้า"
    },
    {
      author: "DHL",
      year: "2023",
      title: "DHL Logistics Trend Radar.",
      desc: "รายงานแนวโน้มโลจิสติกส์ และกรณีศึกษาการใช้ AI เพื่อเพิ่มประสิทธิภาพการขนส่ง และลดการใช้น้ำมันเชื้อเพลิง"
    },
    {
      author: "IBM",
      year: "2022",
      title: "AI-powered Supply Chain for Sustainability.",
      desc: "เอกสารจาก IBM เกี่ยวกับการใช้ AI และ Big Data ในการบริหารจัดการซัพพลายเชน อย่างมีประสิทธิภาพและยั่งยืน"
    },
    {
      author: "Accenture",
      year: "2023",
      title: "Digital Transformation in Energy-Efficient Supply Chains.",
      desc: "รายงานการเปลี่ยนผ่านสู่ดิจิทัล โดยเน้นการประยุกต์ใช้ AI เพื่อลดต้นทุนพลังงาน และเพิ่มความสามารถในการแข่งขัน"
    },
    {
      author: "OECD",
      year: "2021",
      title: "Artificial Intelligence and the Environment.",
      desc: "รายงานเชิงนโยบาย ที่อธิบายความสัมพันธ์ระหว่าง AI การใช้พลังงาน และการพัฒนาอย่างยั่งยืน"
    },
    {
      author: "UN Environment Programme (UNEP)",
      year: "2022",
      title: "AI for Sustainable Development.",
      desc: "เอกสารจากองค์การสหประชาชาติ ที่นำเสนอการใช้ AI เพื่อสนับสนุนเป้าหมายการพัฒนาอย่างยั่งยืน (SDGs) รวมถึงด้านพลังงานและโลจิสติกส์"
    },
    {
      author: "MIT Center for Transportation & Logistics",
      year: "2022",
      title: "Data-driven Supply Chain Management.",
      desc: "งานวิจัยด้านการจัดการซัพพลายเชน โดยใช้ข้อมูลและ AI เพื่อเพิ่มประสิทธิภาพการขนส่ง และการใช้ทรัพยากร"
    },
    {
      author: "European Commission",
      year: "2021",
      title: "AI and Energy Efficiency in Industry.",
      desc: "รายงานนโยบายด้านอุตสาหกรรม ที่กล่าวถึงการใช้ AI ในการลดการใช้พลังงาน และการปล่อยก๊าซเรือนกระจก"
    }
  ];

  return (
    <section>
      <span className="tech-label">Academic Sources</span>
      <h2 className="text-4xl font-bold mb-10">เอกสารอ้างอิง</h2>

      <div className="card mb-12">
        <p className="text-lg">
          หน้านี้รวบรวมแหล่งข้อมูลอ้างอิงทางวิชาการ
          รายงานจากองค์กรระดับสากล
          และเอกสารที่เกี่ยวข้องกับการศึกษา
          <b> การใช้ปัญญาประดิษฐ์ (Artificial Intelligence: AI)
          เพื่อปรับปรุงประสิทธิภาพพลังงานในซัพพลายเชน</b>
          โดยจัดเรียงตามรูปแบบมาตรฐาน APA
          เพื่อสนับสนุนความถูกต้องและความน่าเชื่อถือของเนื้อหาในเว็บไซต์
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {references.map((ref, idx) => (
          <div key={idx} className="card">
            <div className="flex flex-col h-full">
              <h3 className="text-lg font-bold mb-2">{ref.author}. ({ref.year}).</h3>
              <p className="italic font-medium text-green-700 mb-4">{ref.title}</p>
              <p className="text-sm leading-relaxed">{ref.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
