import React, { useEffect, useRef } from 'react';
import { MapPin, Info, FileSpreadsheet, Globe, Zap, AlertTriangle, Truck, Activity, Search } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in Leaflet
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const trackingData = [
  { id: "SHP001", sender: "Center-BKK", receiver: "Chiang Mai", lat: 15.23, lon: 99.85, status: "In Transit", speed: 65, weather: "Rain", risk: "High Risk" },
  { id: "SHP002", sender: "Center-BKK", receiver: "Phuket Hub", lat: 10.5, lon: 99.1, status: "In Transit", speed: 70, weather: "Clear", risk: "Low Risk" },
  { id: "SHP003", sender: "Center-BKK", receiver: "Khon Kaen", lat: 14.8, lon: 101.5, status: "Delayed", speed: 15, weather: "Storm", risk: "High Risk" },
  { id: "SHP004", sender: "Center-BKK", receiver: "Hat Yai", lat: 8.5, lon: 99.8, status: "In Transit", speed: 80, weather: "Clear", risk: "Low Risk" },
  { id: "SHP005", sender: "Eastern Hub", receiver: "Rayong Hub", lat: 12.9, lon: 101.1, status: "Delivered", speed: 0, weather: "Clear", risk: "Low Risk" },
  { id: "SHP006", sender: "Center-BKK", receiver: "Ayutthaya", lat: 14.1, lon: 100.55, status: "In Transit", speed: 55, weather: "Rain", risk: "High Risk" },
  { id: "SHP007", sender: "North Hub", receiver: "Chiang Rai", lat: 19.2, lon: 99.4, status: "In Transit", speed: 60, weather: "Fog", risk: "Medium Risk" },
  { id: "SHP008", sender: "Center-BKK", receiver: "Korat Hub", lat: 14.5, lon: 101.2, status: "In Transit", speed: 75, weather: "Clear", risk: "Low Risk" },
  { id: "SHP009", sender: "South Hub", receiver: "Surat Thani", lat: 8.5, lon: 98.9, status: "Delayed", speed: 20, weather: "Rain", risk: "High Risk" },
  { id: "SHP010", sender: "Center-BKK", receiver: "Ubon Hub", lat: 14.8, lon: 103.5, status: "In Transit", speed: 85, weather: "Clear", risk: "Low Risk" },
  { id: "SHP011", sender: "Center-BKK", receiver: "Pattaya Hub", lat: 13.2, lon: 100.7, status: "In Transit", speed: 90, weather: "Clear", risk: "Low Risk" },
  { id: "SHP012", sender: "West Hub", receiver: "Kanchanaburi", lat: 13.8, lon: 99.65, status: "In Transit", speed: 65, weather: "Cloudy", risk: "Low Risk" },
  { id: "SHP013", sender: "Center-BKK", receiver: "Tak Hub", lat: 15.5, lon: 99.8, status: "In Transit", speed: 72, weather: "Rain", risk: "High Risk" },
  { id: "SHP014", sender: "NE Hub", receiver: "Udon Thani", lat: 16.9, lon: 102.8, status: "In Transit", speed: 68, weather: "Clear", risk: "Low Risk" },
  { id: "SHP015", sender: "South Hub", receiver: "Trang Hub", lat: 7.3, lon: 100, status: "Delayed", speed: 30, weather: "Storm", risk: "High Risk" }
];

export default function Tracking() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      mapInstance.current = L.map(mapRef.current).setView([13.7367, 100.5231], 6);

      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
      }).addTo(mapInstance.current);

      trackingData.forEach((item) => {
        const marker = L.marker([item.lat, item.lon]).addTo(mapInstance.current!);
        
        marker.bindPopup(`
          <div class="p-2 min-w-[150px]">
            <div class="text-[10px] font-mono text-green-600 font-bold uppercase mb-1">Tracking ID: ${item.id}</div>
            <div class="text-sm font-bold text-slate-900 mb-2">${item.receiver}</div>
            <div class="space-y-1 text-xs text-slate-600">
              <div class="flex justify-between"><span>Status:</span> <span class="font-bold ${item.status === 'Delayed' ? 'text-red-500' : 'text-green-600'}">${item.status}</span></div>
              <div class="flex justify-between"><span>Speed:</span> <span class="font-mono">${item.speed} km/h</span></div>
              <div class="flex justify-between"><span>Risk:</span> <span class="font-bold">${item.risk}</span></div>
            </div>
          </div>
        `);
      });
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <section className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <span className="tech-label">Live Operations</span>
          <h2 className="text-4xl font-bold">ระบบติดตามพัสดุอัจฉริยะ</h2>
          <p className="mt-2 text-slate-500 max-w-xl">
            การผสานพลังระหว่าง Microsoft Excel และ Web Application เพื่อการบริหารจัดการซัพพลายเชนที่แม่นยำและโปร่งใส
          </p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl shadow-sm flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-mono font-bold text-slate-600">SYSTEM ONLINE</span>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {[
          { label: "Active Shipments", value: "12", icon: Truck },
          { label: "Delayed", value: "3", icon: AlertTriangle, color: "text-red-500" },
          { label: "Avg. Speed", value: "62 km/h", icon: Activity },
          { label: "Efficiency", value: "94%", icon: Zap, color: "text-green-600" }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <stat.icon className={`w-4 h-4 ${stat.color || 'text-slate-400'}`} />
              <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        {/* Map Section */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden relative group">
            <div className="absolute top-6 left-6 z-10 pointer-events-none">
              <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-slate-200 shadow-lg pointer-events-auto">
                <h3 className="text-sm font-bold flex items-center gap-2 mb-1">
                  <Globe className="w-4 h-4 text-green-600" />
                  Global Fleet Map
                </h3>
                <p className="text-[10px] text-slate-500 font-mono">REAL-TIME COORDINATES</p>
              </div>
            </div>
            <div 
              ref={mapRef} 
              className="w-full h-[600px] z-0"
            />
          </div>
        </div>

        {/* Side Info */}
        <div className="lg:col-span-4 space-y-6">
          <div className="card !m-0 h-full flex flex-col">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5" />
              Excel Assignment
            </h3>
            <div className="space-y-4 flex-grow">
              {[
                { title: "Map Visualization", desc: "Plotting points on 3D Maps / Map Charts", icon: MapPin },
                { title: "Real-time Simulation", desc: "Power Query & Auto-Refresh logic", icon: Zap },
                { title: "Haversine Engine", desc: "Advanced distance calculations", icon: Activity }
              ].map((item, i) => (
                <div key={i} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 hover:border-green-200 transition-colors group">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-white rounded-lg shadow-sm text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-slate-400">INTEGRATION STATUS</span>
                <span className="text-xs font-mono text-green-600 font-bold">CONNECTED</span>
              </div>
              <a 
                href="https://docs.google.com/spreadsheets/d/1od_zIBAdqun7Q9HlYTaLGlIDFH3upP6f/edit?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn w-full text-sm py-3"
              >
                Open Source Excel <FileSpreadsheet className="w-4 h-4 ml-2" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Live Data Section */}
      <div className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="tech-label">Data Synchronization</span>
            <h3 className="text-2xl font-bold">Live Tracking Dashboard</h3>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500" /> LIVE</span>
            <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-slate-300" /> SYNCED</span>
          </div>
        </div>
        
        <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">Microsoft Excel Online Interface</span>
          </div>
          <iframe 
            src="https://docs.google.com/spreadsheets/d/1od_zIBAdqun7Q9HlYTaLGlIDFH3upP6f/preview" 
            width="100%" 
            height="650" 
            frameBorder="0"
            className="w-full"
            title="Tracking Data Spreadsheet"
          ></iframe>
        </div>
      </div>

      {/* Geocoding Utility (Bonus Feature) */}
      <div className="mb-16">
        <div className="card !m-0 bg-slate-900 text-white border-none overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-3xl rounded-full -mr-32 -mt-32" />
          <div className="relative z-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
              <div className="max-w-md">
                <span className="tech-label text-green-400">Advanced Utility</span>
                <h3 className="text-2xl font-bold mb-4">Geocoding & Address Resolution</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  เครื่องมือช่วยแปลงที่อยู่จริงให้เป็นพิกัด Latitude/Longitude อัตโนมัติ เพื่อนำไปใช้ในระบบติดตามพัสดุบน Excel
                </p>
              </div>
              <div className="flex-grow max-w-xl w-full">
                <div className="bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                  <div className="flex gap-2 mb-4">
                    <div className="relative flex-grow">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input 
                        type="text" 
                        placeholder="กรอกที่อยู่ (เช่น สยามพารากอน กรุงเทพ...)" 
                        className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-green-500 transition-colors"
                      />
                    </div>
                    <button className="bg-green-600 hover:bg-green-500 text-white px-6 py-3 rounded-xl text-sm font-bold transition-colors">
                      RESOLVE
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                      <span className="text-[10px] font-mono text-slate-500 block mb-1 uppercase">Latitude</span>
                      <span className="text-sm font-mono text-green-400">--.------</span>
                    </div>
                    <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                      <span className="text-[10px] font-mono text-slate-500 block mb-1 uppercase">Longitude</span>
                      <span className="text-sm font-mono text-green-400">---.------</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card !m-0">
          <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6">
            <AlertTriangle className="w-6 h-6 text-red-600" />
          </div>
          <h3 className="text-xl font-bold mb-4">ข้อจำกัดของระบบ Excel</h3>
          <div className="space-y-4">
            {[
              { label: "Latency", text: "ข้อมูลไม่ได้อัปเดตแบบ Real-time จริง (ต้องกด Refresh หรือตั้งค่า Query)" },
              { label: "Scalability", text: "ไม่เหมาะกับการจัดการพัสดุจำนวนมหาศาล (หลักหมื่น/แสนชิ้น)" },
              { label: "Concurrent", text: "การใช้งานพร้อมกันหลายคนทำได้ยากกว่าระบบ Web Application" }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-[10px] font-mono font-bold text-red-500 mt-1 uppercase">{item.label}</span>
                <p className="text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="card !m-0">
          <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
            <Zap className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-xl font-bold mb-4">แนวทางพัฒนาสู่ระบบจริง</h3>
          <div className="space-y-4">
            {[
              { label: "Database", text: "เปลี่ยนจาก Excel เป็น SQL หรือ NoSQL (เช่น MongoDB, PostgreSQL)" },
              { label: "Backend", text: "ใช้ Node.js หรือ Python (FastAPI) ในการรับส่งข้อมูลพิกัด GPS" },
              { label: "Frontend", text: "ใช้ React/Vue ร่วมกับแผนที่ระดับสูง เช่น Mapbox หรือ Google Maps API" }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <span className="text-[10px] font-mono font-bold text-green-600 mt-1 uppercase">{item.label}</span>
                <p className="text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
