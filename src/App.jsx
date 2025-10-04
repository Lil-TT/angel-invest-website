// App.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import myImage from "./assets/invest-website-logo.svg"; // 相对路径引入

export default function App() {
  const [lang, setLang] = useState("zh");

  const content = {
    zh: {
      slogan: "投资未来，从年轻创业者开始",
      subtitle: "专注天使轮投资，支持有潜力的年轻团队",
      cases: "投资案例",
      team: "团队介绍",
      contact: "联系我们",
    },
    en: {
      slogan: "Investing in the Future, Starting with Young Entrepreneurs",
      subtitle: "Focused on angel round investment, empowering young teams",
      cases: "Cases",
      team: "Our Team",
      contact: "Contact",
    },

  };

  return (
    <div className="min-h-screen text-white bg-gradient-to-br from-black via-blue-900 to-purple-900">
      {/* 导航栏 */}
      <nav className="flex justify-between items-center px-8 py-4 backdrop-blur-md bg-white/5 sticky top-0">
        <img src={myImage} alt="logo" className="max-h-20 w-auto hover:scale-110 transition-transform duration-300" />

        <ul className="flex space-x-6">
          <li className="cursor-pointer hover:text-blue-400">{content[lang].cases}</li>
          <li className="cursor-pointer hover:text-blue-400">{content[lang].team}</li>
          <li className="cursor-pointer hover:text-blue-400">{content[lang].contact}</li>
        </ul>

        <button
          onClick={() => setLang(lang === "zh" ? "en" : "zh")}
          className="px-3 py-1 border rounded-md hover:bg-white/10"
        >
          {lang === "zh" ? "EN" : "中"}
        </button>
      </nav>


      {/* Hero 区域 */}
      <header className="flex flex-col items-center justify-center h-[90vh] text-center px-4">
        <motion.h2
          className="text-4xl md:text-6xl font-extrabold mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {content[lang].slogan}
        </motion.h2>
        <motion.p
          className="text-lg md:text-2xl text-gray-300 max-w-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          {content[lang].subtitle}
        </motion.p>
      </header>

      {/* 投资案例 */}
      <section className="px-8 py-16 bg-black/40">
        <h3 className="text-3xl font-bold mb-8 text-center">{content[lang].cases}</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition">
              <div className="h-40 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl mb-4"></div>
              <p>案例 {i} 简介（可替换图片 + 文案）</p>
            </div>
          ))}
        </div>
      </section>

      {/* 团队介绍 */}
      <section className="px-8 py-16">
        <h3 className="text-3xl font-bold mb-8 text-center">{content[lang].team}</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white/10 rounded-2xl p-6 text-center shadow-lg">
              <div className="h-24 w-24 mx-auto rounded-full bg-gradient-to-tr from-blue-400 to-purple-400 mb-4"></div>
              <h4 className="font-semibold">成员 {i}</h4>
              <p className="text-sm text-gray-300">职位 / 简介</p>
            </div>
          ))}
        </div>
      </section>

      {/* 联系我们 */}
      <section className="px-8 py-16 bg-black/60">
        <h3 className="text-3xl font-bold mb-8 text-center">{content[lang].contact}</h3>
        <form className="max-w-xl mx-auto space-y-4">
          <input
            type="text"
            placeholder="您的姓名"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          />
          <input
            type="email"
            placeholder="您的邮箱"
            className="w-full p-3 rounded-lg bg-white/10 border border-white/20"
          />
          <textarea
            placeholder="留言内容"
            className="w-full p-3 h-32 rounded-lg bg-white/10 border border-white/20"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg shadow-lg hover:opacity-90"
          >
            提交留言
          </button>
        </form>
      </section>
    </div>
  );
}