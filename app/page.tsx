"use client";
import { useState } from "react";

/* ─────────────────────────────────────────────
   ICONS
───────────────────────────────────────────── */
const HomeIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
  </svg>
);
const CartIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);
const UsersIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);
const BagIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);
const ChartIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);
const MegaphoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
  </svg>
);
const ChatIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
);
const BoxIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
);
const LogoutIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);
const ChevronDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);
const ChevronLeft = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
);
const ChevronRight = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);
const ArrowUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
  </svg>
);
const ArrowDown = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
  </svg>
);
const SearchIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);
const BellIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);
const CalendarIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);
const DownloadIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);
const PlusIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
  </svg>
);
const CheckIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);
const ArrowUpRightIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7v10" />
  </svg>
);

/* ─────────────────────────────────────────────
   SIDEBAR
───────────────────────────────────────────── */
const menuItems = [
  { label: "Dashboard", icon: HomeIcon, active: true },
  { label: "Orders", icon: BagIcon, hasArrow: true },
  { label: "Products", icon: BoxIcon, hasArrow: true },
  { label: "Analytics", icon: ChartIcon },
  { label: "Marketing", icon: MegaphoneIcon, hasArrow: true },
  { label: "Messages", icon: ChatIcon, badge: 25 },
];
const integrations = [
  {
    label: "Jira",
    logo: (
      <div className="w-6 h-6 bg-blue-500 rounded flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
          <path d="M11.53 2c0 2.4 1.97 4.35 4.35 4.35H17.9v1.97c0 2.4 1.97 4.35 4.35 4.35V2.84a.84.84 0 00-.84-.84zm-4.06 4.35c0 2.4 1.97 4.35 4.35 4.35h2.02v1.97c0 2.4 1.97 4.35 4.35 4.35V7.19a.84.84 0 00-.84-.84zM3.41 8.7a4.35 4.35 0 004.35 4.35h2.02v1.98a4.35 4.35 0 004.35 4.35V9.54a.84.84 0 00-.84-.84z" />
        </svg>
      </div>
    ),
  },
  {
    label: "Slack",
    logo: (
      <div className="w-6 h-6 bg-white border border-gray-200 rounded flex items-center justify-center shadow-sm">
        <svg viewBox="0 0 24 24" className="w-4 h-4">
          <path fill="#E01E5A" d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52z" />
          <path fill="#E01E5A" d="M6.313 15.165a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.834 24a2.528 2.528 0 01-2.521-2.522v-6.313z" />
          <path fill="#36C5F0" d="M8.834 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.834 0a2.528 2.528 0 012.521 2.522v2.52H8.834z" />
          <path fill="#36C5F0" d="M8.834 6.313a2.528 2.528 0 012.521 2.521 2.528 2.528 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.834a2.528 2.528 0 012.522-2.521h6.312z" />
          <path fill="#2EB67D" d="M18.956 8.834a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.834a2.528 2.528 0 01-2.522 2.521h-2.522V8.834z" />
          <path fill="#2EB67D" d="M17.688 8.834a2.528 2.528 0 01-2.523 2.521 2.527 2.527 0 01-2.52-2.521V2.522A2.527 2.527 0 0115.165 0a2.528 2.528 0 012.523 2.522v6.312z" />
          <path fill="#ECB22E" d="M15.165 18.956a2.528 2.528 0 012.523 2.522A2.528 2.528 0 0115.165 24a2.527 2.527 0 01-2.52-2.522v-2.522h2.52z" />
          <path fill="#ECB22E" d="M15.165 17.688a2.527 2.527 0 01-2.52-2.523 2.526 2.526 0 012.52-2.52h6.313A2.527 2.527 0 0124 15.165a2.528 2.528 0 01-2.522 2.523h-6.313z" />
        </svg>
      </div>
    ),
  },
  {
    label: "Intercom",
    logo: (
      <div className="w-6 h-6 bg-blue-400 rounded flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
          <path d="M12 0C5.372 0 0 5.372 0 12c0 6.627 5.372 12 12 12s12-5.373 12-12c0-6.628-5.372-12-12-12zm6 14.4c-1.4 1.4-3.3 2.1-6 2.1s-4.6-.7-6-2.1a.65.65 0 01.9-.9c1.1 1.1 2.8 1.8 5.1 1.8s4-.7 5.1-1.8a.65.65 0 01.9.9z" />
        </svg>
      </div>
    ),
  },
];

function Sidebar({ active, setActive }: { active: string; setActive: (s: string) => void }) {
  return (
    <aside className="w-[230px] shrink-0 bg-white border-r border-gray-100 flex flex-col py-5 px-4 h-full overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-2 mb-8">
        <div className="w-9 h-9 bg-amber-400 rounded-xl flex items-center justify-center font-extrabold text-white text-lg shadow shadow-amber-200">
          R
        </div>
        <span className="text-[22px] font-extrabold text-gray-800 tracking-tight">flex</span>
      </div>

      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">Menu</p>
      <nav className="flex flex-col gap-0.5 mb-6">
        {menuItems.map(({ label, icon: Icon, active: _, hasArrow, badge }) => {
          const isActive = active === label;
          return (
            <button
              key={label}
              onClick={() => setActive(label)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all w-full text-left group ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200/60"
                  : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
              }`}
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span className="flex-1">{label}</span>
              {badge && (
                <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none ${isActive ? "bg-white/20 text-white" : "bg-emerald-500 text-white"}`}>
                  {badge}
                </span>
              )}
              {hasArrow && (
                <ChevronDown className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-white/70" : "text-gray-300 group-hover:text-gray-400"}`} />
              )}
            </button>
          );
        })}
      </nav>

      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 mb-2">Integrations</p>
      <div className="flex flex-col gap-0.5 mb-auto">
        {integrations.map(({ label, logo }) => (
          <button key={label} className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-all w-full text-left">
            {logo}
            {label}
          </button>
        ))}
      </div>

      <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-gray-400 hover:bg-red-50 hover:text-red-500 transition-all w-full text-left mt-4">
        <LogoutIcon className="w-[18px] h-[18px]" />
        Logout
      </button>
    </aside>
  );
}

/* ─────────────────────────────────────────────
   HEADER
───────────────────────────────────────────── */
function Header() {
  return (
    <header className="h-[62px] shrink-0 bg-white border-b border-gray-100 flex items-center px-6 gap-4">
      <button className="w-8 h-8 border border-gray-200 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-50 transition shrink-0">
        <ChevronLeft className="w-4 h-4" />
      </button>
      <div className="relative flex-1 max-w-[280px]">
        <SearchIcon className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          placeholder="Search"
          className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-300 transition"
        />
      </div>
      <div className="flex-1" />
      {/* Bell */}
      <button className="relative w-9 h-9 flex items-center justify-center text-gray-400 hover:text-gray-600 transition">
        <BellIcon className="w-5 h-5" />
        <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full ring-2 ring-white" />
      </button>
      {/* Balance */}
      <div className="border-l border-gray-100 pl-4 text-right">
        <p className="text-[10px] text-gray-400 leading-none">Your Balance</p>
        <p className="text-sm font-bold text-indigo-600 leading-snug">$5.456</p>
      </div>
      {/* Avatar */}
      <div className="flex items-center gap-2.5 pl-1">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center overflow-hidden ring-2 ring-amber-100">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
        </div>
        <span className="text-sm font-bold text-gray-700">Hi, Lay</span>
      </div>
    </header>
  );
}

/* ─────────────────────────────────────────────
   STAT CARD
───────────────────────────────────────────── */
interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.FC<{ className?: string }>;
  iconBg: string;
  iconColor: string;
}
function StatCard({ title, value, change, icon: Icon, iconBg, iconColor }: StatCardProps) {
  const pos = change > 0;
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center gap-4">
        {/* Icon — LEFT side, matching the original */}
        <div className={`w-12 h-12 ${iconBg} rounded-2xl flex items-center justify-center shrink-0`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
        {/* Text — RIGHT of icon */}
        <div>
          <p className="text-xs font-semibold text-gray-400 mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-[26px] font-extrabold text-gray-800 leading-none">{value}</span>
            <span className={`flex items-center gap-0.5 text-[13px] font-bold ${pos ? "text-emerald-500" : "text-red-500"}`}>
              {pos ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
              {Math.abs(change)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SVG CHART HELPERS
   Data mirrors the image: starts mid, dips, rises
   to a big peak at the very right end
───────────────────────────────────────────── */
// viewBox height = 100, y=0 is top (high value), y=100 is 0
// Image shows: starts ~mid, two gentle humps, then climbs
// sharply to peak at top-right corner
const chartData = [
  { x: 0,   y: 62 },   // start mid
  { x: 55,  y: 52 },   // slight rise
  { x: 110, y: 68 },   // dip
  { x: 160, y: 45 },   // hump up
  { x: 210, y: 58 },   // dip again
  { x: 265, y: 44 },   // second hump
  { x: 315, y: 56 },   // slight dip
  { x: 370, y: 35 },   // rising
  { x: 420, y: 18 },   // steep rise
  { x: 470, y: 2  },   // peak at top-right
];
const H = 100;
const W = 470;

function smoothPath(pts: { x: number; y: number }[]) {
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cpx = (prev.x + curr.x) / 2;
    d += ` C ${cpx} ${prev.y} ${cpx} ${curr.y} ${curr.x} ${curr.y}`;
  }
  return d;
}
const linePath = smoothPath(chartData);
const areaPath = linePath + ` L ${W} ${H} L 0 ${H} Z`;

/* ─────────────────────────────────────────────
   SESSIONS CHART
───────────────────────────────────────────── */
function SessionsChart() {
  const [activeDay, setActiveDay] = useState(21);
  const days = [21, 22, 23, 24, 25];
  // Y-axis labels: 15 at top → 0 at bottom, 4 labels evenly
  const yLabels = ["15", "10", "5", "0"];
  // Horizontal grid lines at y positions (viewBox 0-100)
  const gridYs = [2, 35, 68, 100];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col h-full">

      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[15px] font-bold text-gray-800">Online Store Sessions</h2>
        <button className="text-xs text-gray-600 font-semibold border border-gray-200 bg-white hover:bg-gray-50 transition px-3 py-1.5 rounded-full shadow-sm">
          View Report
        </button>
      </div>

      {/* ── Visitors row ── */}
      <div className="flex items-start gap-3 mb-5">
        {/* Icon */}
        <div className="w-11 h-11 bg-indigo-100 rounded-2xl flex items-center justify-center shrink-0 mt-0.5">
          <UsersIcon className="w-5 h-5 text-indigo-500" />
        </div>

        {/* Left: label + big number */}
        <div className="flex-1">
          <p className="text-[11px] text-gray-400 font-semibold leading-none mb-1">Visitors</p>
          <p className="text-[32px] font-extrabold text-gray-800 leading-none">68</p>
        </div>

        {/* Right: three stats stacked */}
        <div className="flex flex-col items-end gap-1 pt-0.5">
          <span className="flex items-center gap-0.5 text-[13px] font-bold text-emerald-500">
            <ArrowUp className="w-3 h-3" /> 15.6%
          </span>
          <span className="text-[13px] font-bold text-indigo-500 leading-none">26</span>
          <span className="flex items-center gap-0.5 text-[13px] font-bold text-red-500">
            <ArrowDown className="w-3 h-3" /> 1.6%
          </span>
        </div>
      </div>

      {/* ── Chart title + month picker ── */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-[13px] font-bold text-gray-800">Sessions Over Time</p>
        <button className="flex items-center gap-1.5 text-[11px] text-gray-500 border border-gray-200 px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition">
          <CalendarIcon className="w-3.5 h-3.5 text-gray-400" />
          February
          <ChevronDown className="w-3 h-3 text-gray-400" />
        </button>
      </div>

      {/* ── SVG Chart ── */}
      <div className="flex gap-1 flex-1 min-h-0">
        {/* Y-axis numbers */}
        <div className="flex flex-col justify-between py-0.5 pr-1 shrink-0 select-none" style={{ width: 18 }}>
          {yLabels.map((v) => (
            <span key={v} className="text-[10px] text-gray-300 font-medium leading-none">{v}</span>
          ))}
        </div>

        {/* Chart canvas */}
        <div className="flex-1 min-w-0">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="w-full h-full"
            preserveAspectRatio="none"
            style={{ display: "block" }}
          >
            <defs>
              <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor="#6366f1" stopOpacity="0.22" />
                <stop offset="75%"  stopColor="#6366f1" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal grid lines */}
            {gridYs.map((gy) => (
              <line key={gy} x1="0" y1={gy} x2={W} y2={gy} stroke="#f0f4ff" strokeWidth="1" />
            ))}

            {/* Filled area under the curve */}
            <path d={areaPath} fill="url(#areaFill)" />

            {/* Main line */}
            <path
              d={linePath}
              fill="none"
              stroke="#6366f1"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Active dot at day-21 (leftmost point) */}
            <circle cx={chartData[0].x} cy={chartData[0].y} r="12" fill="#6366f1" fillOpacity="0.12" />
            <circle cx={chartData[0].x} cy={chartData[0].y} r="6"  fill="#6366f1" />
            <circle cx={chartData[0].x} cy={chartData[0].y} r="3"  fill="white" />
          </svg>
        </div>
      </div>

      {/* ── Day selector ── */}
      <div className="flex items-center justify-center gap-2 mt-3 pt-3 border-t border-gray-100">
        <button className="w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:bg-gray-50 transition shadow-sm">
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        {days.map((d) => (
          <button
            key={d}
            onClick={() => setActiveDay(d)}
            className={`w-9 h-9 rounded-full text-[13px] font-bold transition-all ${
              activeDay === d
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-300/50"
                : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
            }`}
          >
            {d}
          </button>
        ))}
        <button className="w-7 h-7 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:bg-gray-50 transition shadow-sm">
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
}

/* ─────────────────────────────────────────────
   PRO BANNER
───────────────────────────────────────────── */
function ProBanner() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl text-white"
      style={{
        background: "linear-gradient(130deg, #3730a3 0%, #4f46e5 40%, #7c3aed 100%)",
        minHeight: 130,
      }}
    >
      {/* Large decorative circle top-right */}
      <div
        className="absolute rounded-full"
        style={{
          width: 130, height: 130,
          right: -20, top: -30,
          background: "rgba(255,255,255,0.08)",
        }}
      />
      {/* Medium circle */}
      <div
        className="absolute rounded-full"
        style={{
          width: 90, height: 90,
          right: 30, top: 10,
          background: "rgba(255,255,255,0.06)",
        }}
      />
      {/* Small circle bottom */}
      <div
        className="absolute rounded-full"
        style={{
          width: 55, height: 55,
          right: 55, bottom: -15,
          background: "rgba(255,255,255,0.07)",
        }}
      />

      {/* Illustrated figure + arrows — right side */}
      <div className="absolute right-0 top-0 bottom-0 flex items-center pr-3 pointer-events-none select-none">
        <svg viewBox="0 0 110 130" width="110" height="130" fill="none">
          {/* ── Big white upward arrow (left of figure) ── */}
          <rect x="22" y="48" width="10" height="48" rx="5" fill="white" fillOpacity="0.9"/>
          <polygon points="12,52 27,28 42,52" fill="white" fillOpacity="0.9"/>

          {/* ── Small diagonal arrow (bottom-left) ── */}
          <rect x="8" y="90" width="7" height="28" rx="3.5"
            fill="white" fillOpacity="0.55"
            transform="rotate(-30 8 90)"
          />
          <polygon points="2,94 10,78 18,90" fill="white" fillOpacity="0.55"
            transform="rotate(-30 10 84)"
          />

          {/* ── Figure body ── */}
          {/* Head */}
          <circle cx="75" cy="22" r="11" fill="white" fillOpacity="0.95"/>
          {/* Torso */}
          <rect x="68" y="34" width="14" height="26" rx="7" fill="white" fillOpacity="0.95"/>
          {/* Left arm (raised up-left, pointing at arrow) */}
          <path d="M68 44 Q54 36 52 26" stroke="white" strokeWidth="5" strokeLinecap="round" fillOpacity="0.95" fill="none"/>
          {/* Right arm (down) */}
          <path d="M82 44 Q90 50 88 58" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
          {/* Left leg */}
          <path d="M70 60 Q65 78 62 90" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
          {/* Right leg */}
          <path d="M80 60 Q84 76 82 90" stroke="white" strokeWidth="5" strokeLinecap="round" fill="none"/>
        </svg>
      </div>

      {/* Text + button — left side */}
      <div className="relative z-10 p-5 max-w-[58%]">
        <h3 className="text-[16px] font-extrabold leading-snug mb-1 text-white">
          Need More Stats?
        </h3>
        <p className="text-[12px] text-indigo-200 mb-4 leading-relaxed">
          Upgrade to pro for added benefits.
        </p>
        {/* Green circular-pill button */}
        <button
          className="flex items-center gap-2 font-bold text-[13px] text-white transition-all hover:opacity-90 hover:scale-105"
          style={{
            background: "#22c55e",
            borderRadius: 999,
            padding: "8px 18px 8px 8px",
          }}
        >
          {/* Circle with plus icon */}
          <span
            className="flex items-center justify-center"
            style={{
              width: 26, height: 26,
              borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.5)",
            }}
          >
            <PlusIcon className="w-3.5 h-3.5 text-white" />
          </span>
          Go Pro Now
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   CONVERSION GAUGE
───────────────────────────────────────────── */
function ConversionGauge() {
  // Semicircle contained perfectly inside viewBox 0 0 220 120
  // Arc center at (110, 110), radius 90
  // Starts at left (180°) → sweeps clockwise → ends at right (0°)
  const VW = 220, VH = 110;
  const cx = 110, cy = 110, r = 90;
  const sw = 20; // stroke width — thick like the image

  function polar(deg: number) {
    const rad = (deg * Math.PI) / 180;
    return {
      x: +(cx + r * Math.cos(rad)).toFixed(3),
      y: +(cy + r * Math.sin(rad)).toFixed(3),
    };
  }

  const pct = 58.19;
  // full track: 180° → 0° clockwise (large-arc=1, sweep=1)
  const trackStart = polar(180); // (20, 110)
  const trackEnd   = polar(0);   // (200, 110)

  // progress: 180° → (180 - pct*180/100)° counterclockwise = sweep=0
  // But we want clockwise from left, so angle = 180 - pct*1.8
  // sweep-flag=1 (clockwise), large-arc depends on pct
  const endDeg   = 180 - pct * 1.8; // = 180 - 104.742 = 75.258°
  const progEnd  = polar(endDeg);
  const largeArc = pct > 50 ? 1 : 0; // pct=58 > 50 → 1

  const trackPath = `M ${trackStart.x} ${trackStart.y} A ${r} ${r} 0 1 1 ${trackEnd.x} ${trackEnd.y}`;
  const progPath  = `M ${trackStart.x} ${trackStart.y} A ${r} ${r} 0 ${largeArc} 1 ${progEnd.x} ${progEnd.y}`;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex-1 flex flex-col min-h-0">

      <h2 className="text-[15px] font-bold text-gray-800 mb-3">Conversion</h2>

      {/* Gauge wrapper — fixed height, no overflow */}
      <div className="relative flex justify-center" style={{ height: VH + 2 }}>
        <svg
          width={VW}
          height={VH + 2}
          viewBox={`0 0 ${VW} ${VH + 2}`}
          style={{ overflow: "hidden", display: "block" }}
        >
          <defs>
            <linearGradient id="gaugeGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%"   stopColor="#818cf8" />
              <stop offset="55%"  stopColor="#6366f1" />
              <stop offset="100%" stopColor="#3730a3" />
            </linearGradient>
            {/* Clip to keep strokeWidth from overflowing bottom */}
            <clipPath id="gaugeClip">
              <rect x="0" y="0" width={VW} height={VH + 2} />
            </clipPath>
          </defs>

          <g clipPath="url(#gaugeClip)">
            {/* Track */}
            <path
              d={trackPath}
              fill="none"
              stroke="#ddd6fe"
              strokeWidth={sw}
              strokeLinecap="round"
            />
            {/* Progress */}
            <path
              d={progPath}
              fill="none"
              stroke="url(#gaugeGrad2)"
              strokeWidth={sw}
              strokeLinecap="round"
            />
          </g>

          {/* Thumb — drawn outside clip so the dot shows fully */}
          <circle cx={progEnd.x} cy={progEnd.y} r="9" fill="white" stroke="#6366f1" strokeWidth="3" />
        </svg>

        {/* Centered text at bottom of arc */}
        <div
          className="absolute text-center pointer-events-none"
          style={{ bottom: 0, left: "50%", transform: "translateX(-50%)" }}
        >
          <p className="text-[25px] font-extrabold text-gray-800 leading-none tracking-tight whitespace-nowrap">
            58,19%
          </p>
          <p className="flex items-center justify-center gap-0.5 text-[12px] font-bold text-emerald-500 mt-1">
            <ArrowUp className="w-3 h-3" /> 3.5%
          </p>
        </div>
      </div>

      {/* Income / Expenses legend */}
      <div className="flex items-center justify-between pt-3 mt-3 border-t border-gray-100">
        <div className="flex items-center gap-1.5">
          <CheckIcon className="w-3.5 h-3.5 text-emerald-500" />
          <span className="text-[11px] text-gray-400">Income</span>
          <span className="text-[11px] font-bold text-gray-700">$542,317</span>
        </div>
        <div className="flex items-center gap-1.5">
          <ArrowUpRightIcon className="w-3.5 h-3.5 text-orange-400" />
          <span className="text-[11px] text-gray-400">Expences</span>
          <span className="text-[11px] font-bold text-gray-700">$497,456</span>
        </div>
      </div>

    </div>
  );
}

/* ─────────────────────────────────────────────
   PAGE
───────────────────────────────────────────── */
export default function DashboardPage() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden" style={{ fontFamily: "'Nunito', sans-serif" }}>
      {/* Google Font import via style tag */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');`}</style>

      <Sidebar active={activeMenu} setActive={setActiveMenu} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-5">
          {/* Title bar */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200">
                <HomeIcon className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-extrabold text-gray-800">Dashboard</h1>
            </div>
            <div className="flex items-center gap-2.5">
              <button className="flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-gray-500 border border-gray-200 bg-white rounded-xl hover:bg-gray-50 transition shadow-sm">
                <CalendarIcon className="w-4 h-4 text-gray-400" />
                This Month
                <ChevronDown className="w-3.5 h-3.5 text-gray-300" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-white bg-emerald-500 hover:bg-emerald-600 transition rounded-xl shadow-md shadow-emerald-200/60">
                <DownloadIcon className="w-4 h-4" />
                Download Report
              </button>
            </div>
          </div>

          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <StatCard title="Total Sales"    value="263k" change={15.6}  icon={CartIcon}  iconBg="bg-indigo-100" iconColor="text-indigo-600" />
            <StatCard title="Total Visitors" value="35k"  change={-6.2}  icon={UsersIcon} iconBg="bg-blue-100"   iconColor="text-blue-500" />
            <StatCard title="Total Orders"   value="165k" change={3.5}   icon={BagIcon}   iconBg="bg-violet-100" iconColor="text-violet-500" />
          </div>

          {/* Bottom grid */}
          <div className="grid grid-cols-5 gap-4" style={{ minHeight: 380 }}>
            <div className="col-span-3 flex flex-col">
              <SessionsChart />
            </div>
            <div className="col-span-2 flex flex-col gap-4">
              <ProBanner />
              <ConversionGauge />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}