import React, { useState, useEffect, useRef } from "react";

export default function App() {
  const [salary, setSalary] = useState("");
  const [hourly, setHourly] = useState(0);
  const [earned, setEarned] = useState(0);
  const [workedSeconds, setWorkedSeconds] = useState(0);
  const [working, setWorking] = useState(false);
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
    }, 1000);
  };

  const stopWork = () => {
    setWorking(false);
    clearInterval(timerRef.current);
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
    endTime.setHours(17, 0, 0, 0); // 默认下班时间17:00
    let diff = Math.floor((endTime - now) / 1000);
    if (diff > 0) {
      return "距离下班：" + formatTime(diff);
    } else {
      return "已加班：" + formatTime(Math.abs(diff));
    }
  };

  useEffect(() => {
    return () => clearInterval(timerRef.current);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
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
      <div className="bg-white p-6 rounded-2xl shadow-md w-80 text-center">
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
    </div>
  );
}
