import React from 'react';
import {
  SiFlutter,
  SiDart,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiAdonisjs,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiSocketdotio,
  SiGooglemaps,
  SiRazorpay,
  SiSqlite,
  SiPostman,
  SiGit,
  SiGithub,
  SiAndroidstudio,
  SiXcode,
  SiKotlin,
  SiSwift,
  SiRedux
} from 'react-icons/si';
import { FaJava, FaHtml5, FaCss3Alt } from 'react-icons/fa6';
import { Cpu, Server, Code, Layers, Zap } from 'lucide-react';

export const techIconMap = {
  "Flutter": { icon: SiFlutter, color: "#54C5F8", bg: "rgba(84, 197, 248, 0.15)" },
  "Dart": { icon: SiDart, color: "#0175C2", bg: "rgba(1, 117, 194, 0.15)" },
  "Push Notifications (FCM)": { icon: SiFirebase, color: "#FFCA28", bg: "rgba(255, 202, 40, 0.15)" },
  "Socket.IO & Realtime Chat": { icon: SiSocketdotio, color: "#010101", lightColor: "#38BDF8", bg: "rgba(56, 189, 248, 0.15)" },
  "Google Maps Integration": { icon: SiGooglemaps, color: "#EA4335", bg: "rgba(234, 67, 53, 0.15)" },
  "Razorpay Payment Gateway": { icon: SiRazorpay, color: "#0284C7", bg: "rgba(2, 132, 199, 0.15)" },
  "Hive & SQLite Local DB": { icon: SiSqlite, color: "#003B57", lightColor: "#38BDF8", bg: "rgba(56, 189, 248, 0.15)" },
  "REST APIs Integration": { icon: SiPostman, color: "#FF6C37", bg: "rgba(255, 108, 55, 0.15)" },
  
  "Provider": { icon: Layers, color: "#38BDF8", bg: "rgba(56, 189, 248, 0.15)" },
  "GetX": { icon: Zap, color: "#A855F7", bg: "rgba(168, 85, 247, 0.15)" },
  "BLoC": { icon: Cpu, color: "#6366F1", bg: "rgba(99, 102, 241, 0.15)" },
  "Riverpod": { icon: SiRedux, color: "#764ABC", bg: "rgba(118, 74, 188, 0.15)" },
  
  "React.js": { icon: SiReact, color: "#61DAFB", bg: "rgba(97, 218, 251, 0.15)" },
  "Node.js & Express.js": { icon: SiNodedotjs, color: "#5FA04E", bg: "rgba(95, 160, 78, 0.15)" },
  "Adonis.js": { icon: SiAdonisjs, color: "#5A45FF", bg: "rgba(90, 69, 255, 0.15)" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4", bg: "rgba(6, 182, 212, 0.15)" },
  "JavaScript / TypeScript": { icon: SiTypescript, color: "#3178C6", bg: "rgba(49, 120, 198, 0.15)" },
  "HTML5 / CSS3": { icon: FaHtml5, color: "#E34F26", bg: "rgba(227, 79, 38, 0.15)" },

  "MongoDB": { icon: SiMongodb, color: "#47A248", bg: "rgba(71, 162, 72, 0.15)" },
  "MySQL": { icon: SiMysql, color: "#4479A1", bg: "rgba(68, 121, 161, 0.15)" },
  "Firebase (Auth, FCM, Firestore)": { icon: SiFirebase, color: "#FFCA28", bg: "rgba(255, 202, 40, 0.15)" },
  "Git & GitHub": { icon: SiGit, color: "#F05032", bg: "rgba(240, 80, 50, 0.15)" },
  "Postman": { icon: SiPostman, color: "#FF6C37", bg: "rgba(255, 108, 55, 0.15)" },
  "Android Studio & Xcode": { icon: SiAndroidstudio, color: "#3DDC84", bg: "rgba(61, 220, 132, 0.15)" },

  "Java": { icon: FaJava, color: "#ED8B00", bg: "rgba(237, 139, 0, 0.15)" },
  "Kotlin (Android)": { icon: SiKotlin, color: "#7F52FF", bg: "rgba(127, 82, 255, 0.15)" },
  "Swift (iOS)": { icon: SiSwift, color: "#F05138", bg: "rgba(240, 81, 56, 0.15)" },
  "OOPs & Data Structures": { icon: Code, color: "#38BDF8", bg: "rgba(56, 189, 248, 0.15)" },
};

export default function TechIcon({ name, size = 20, darkMode = true }) {
  const match = techIconMap[name];

  if (!match) {
    return <Code size={size} className="text-cyan-400" />;
  }

  const IconComp = match.icon;
  const iconColor = darkMode && match.lightColor ? match.lightColor : match.color;

  return (
    <div
      className="p-2 rounded-xl flex items-center justify-center transition-transform hover:scale-110 shrink-0"
      style={{ backgroundColor: match.bg }}
    >
      <IconComp size={size} style={{ color: iconColor }} />
    </div>
  );
}
