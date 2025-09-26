import React, { useEffect, useState, useCallback } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// 粒子初始化
const ParticlesBackground = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: {
          color: "#0f172a", // 背景色
        },
        fpsLimit: 60,
        interactivity: {
          events: {
            onHover: { enable: true, mode: "repulse" },
            resize: true,
          },
          modes: {
            repulse: { distance: 100, duration: 0.4 },
          },
        },
        particles: {
          color: { value: "#38bdf8" },
          links: {
            color: "#38bdf8",
            distance: 150,
            enable: true,
            opacity: 0.3,
            width: 1,
          },
          move: {
            enable: true,
            speed: 2,
            outModes: { default: "bounce" },
          },
          number: { value: 80, density: { enable: true, area: 800 } },
          opacity: { value: 0.5 },
          shape: { type: "circle" },
          size: { value: { min: 1, max: 4 } },
        },
        detectRetina: true,
      }}
    />
  );
};

function App() {
  const [time, setTime] = useState(0);
  const [reminder, setReminder] = useState(false);
  const [data, setData] = useState([]);

  // 计时器
  useEffect(() => {
    const timer = setInterval(() => {
      setTime((t) => t + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 提醒（双倍时间：20秒）
  useEffect(() => {
    if (time > 0 && time % 60 === 0) {
      setReminder(true);
      setTimeout(() => setReminder(false), 20000); // 20秒提醒
      // 记录到历史收入
      const newEntry = {
        name: `${Math.floor(time / 60)}min`,
        income: Math.floor(Math.random() * 100),
      };
      setData((prev) => [...prev, newEntry]);
    }
  }, [time]);

  return (
    <div className="relative w-full h-screen bg-slate-900 text-white flex flex-col items-center justify-center overflow-hidden">
      {/* 粒子背景 */}
      <ParticlesBackground />

      {/* 主体内容 */}
      <div className="z-10 w-full max-w-4xl text-center">
        <h1 className="text-4xl font-bold mb-6 drop-shadow-lg">
          💻 带薪摸鱼工具
        </h1>

        <p className="text-xl mb-4">
          已经摸鱼：
          <span className="font-mono text-2xl">
            {Math.floor(time / 60)} 分钟 {time % 60} 秒
          </span>
        </p>

        {reminder && (
          <div className="text-2xl font-bold text-cyan-400 animate-bounce mb-6">
            💧😏 该摸鱼喝水了！（奖励休息 20 秒）
          </div>
        )}

        {/* 收入历史折线图 */}
        <h2 className="text-2xl mt-10 mb-4">📊 每日收入历史</h2>
        <div className="w-full h-64 bg-slate-800 p-4 rounded-lg shadow-lg">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="name" stroke="#fff" />
              <YAxis stroke="#fff" />
              <Tooltip />
              <Line type="monotone" dataKey="income" stroke="#38bdf8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;
