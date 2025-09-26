import React, { useState, useEffect, useRef } from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts";

export default function App() {
  const [salary, setSalary] = useState("");
  const [hourly, setHourly] = useState(0);
  const [earned, setEarned] = useState(0);
  const [workedSeconds, setWorkedSeconds] = useState(0);
  const [working, setWorking] = useState(false);
  const [coins, setCoins] = useState([]);
  const [history, setHistory] = useState([]); // 存储每日收入
  const timerRef = useRef(null);

  const handleSetSalary = () => {
    if (!salary || salary <= 0) {
      alert("请输入有效的年薪！");
      return;
    }
    const rate = (salary / 260 / 8).toFixed(2);
    setHourly(Number(rate));
  };

  const startWork = () => {
    if (!hourly) {
      alert("请先输入年薪并计算时薪！");
      return;
    }
    setWorking(true);
    setWorkedSeconds(0);
    setEarned(0);
    const start = Date.now();
    timerRef.current = setInterval(() => {
      const seconds = Math.floor((Date.now() - start) / 1000);
      setWorkedSeconds(seconds);
      setEarned((hourly * seconds) / 3600);

      // 每秒掉落一个金币
      dropCoin();
    }, 1000);
  };

  const stopWork = () => {
    setWorking(false);
    clearInterval(timerRef.current);

    // 保存今天的收入
    const today = new Date().toLocaleDateString();
    setHistory((prev) => {
      const existing = prev.find((d) => d.date === today);
      if (existing) {
        return prev.map((d) =>
          d.date === today ? { ...d, earned: earned.toFixed(2) } : d
        );
      }
      return [...prev, { date: today, earned: earned.toFixed(2) }];
    });
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}小时${m}分${s}秒`;
  };

  const getCountdown = () => {
    const now = new Date();
    const endTime = new Date();
    endTime.setHours(17, 0, 0, 0); // 默认下班时间 17:00
    let diff = Math.floor((endTime - now) / 1000);
    if (diff > 0) {
      return "距离下班：" + formatTime(diff);
    } else {
      return "已加班：" + formatTime(Math.abs(diff));
    }
  };

  const dropCoin = () => {
    const id = Date.now();
    const left = Math.random() * 80 + 10; // 10%~90% 的随机位置
    setCoins((prev) => [...prev, { id, left }]);

    // 3 秒后移除金币
    setTimeout(() => {
      setCoins((prev) => prev.filter((c) => c.id !== id));
    }, 3000);
  };

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 relative overflow-hidden">
      <h1 className="text-3xl font-bold mb-6">💻 带薪摸鱼计 💰</h1>

      {/* 薪资输入卡片 */}
      <div className="bg-white p-6 rounded-2xl shadow-md w-80 mb-6">
        <p className="mb-2 text-gray-700">请输入年薪（税前，AUD）：</p>
        <input
          type="number"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          className="w-full p-2 border rounded-lg mb-3"
          placeholder="如 80000"
        />
        <button
          onClick={handleSetSalary}
          className="w-full bg-blue-500 text-white py-2 rounded-lg"
        >
          确定
        </button>
        {hourly > 0 && (
          <p className="mt-3 text-green-600 font-semibold">
            时薪约为：${hourly}
          </p>
        )}
      </div>

      {/* 工作控制卡片 */}
      <div className="bg-white p-6 rounded-2xl shadow-md w-80 text-center relative z-10 mb-6">
        {!working ? (
          <button
            onClick={startWork}
            className="w-full bg-green-500 text-white py-2 rounded-lg mb-4"
          >
            上班
          </button>
        ) : (
          <button
            onClick={stopWork}
            className="w-full bg-red-500 text-white py-2 rounded-lg mb-4"
          >
            下班
          </button>
        )}
        <p className="text-2xl font-bold text-green-600 mb-2">
          已赚：${earned.toFixed(2)}
        </p>
        <p className="text-gray-700 mb-1">上班时长：{formatTime(workedSeconds)}</p>
        <p className="text-gray-700">{getCountdown()}</p>
      </div>

      {/* 收入趋势图表 */}
      {history.length > 0 && (
        <div className="bg-white p-6 rounded-2xl shadow-md w-full max-w-2xl mb-6">
          <h2 className="text-xl font-semibold mb-4">📊 摸鱼收入趋势</h2>
          <LineChart width={500} height={300} data={history}>
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="earned" stroke="#2ecc71" />
          </LineChart>

          <BarChart width={500} height={300} data={history} className="mt-6">
            <CartesianGrid stroke="#ccc" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="earned" fill="#3498db" />
          </BarChart>
        </div>
      )}

      {/* 掉落的金币 */}
      {coins.map((coin) => (
        <div
          key={coin.id}
          className="coin absolute text-yellow-400 text-2xl"
          style={{ left: `${coin.left}%`, top: "-30px" }}
        >
          🪙
        </div>
      ))}

      <style>{`
        .coin {
          animation: fall 3s linear forwards;
        }
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
