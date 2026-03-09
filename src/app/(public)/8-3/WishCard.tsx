"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

// --- Typewriter ổn định ---
const Typewriter = ({
  text,
  delay = 0,
  speed = 40,
}: {
  text: string;
  delay?: number;
  speed?: number;
}) => {
  const [displayedText, setDisplayedText] = useState("");
  const [start, setStart] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setStart(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  useEffect(() => {
    if (!start) return;
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.substring(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [start, text, speed]);

  return <span>{displayedText}</span>;
};

export const WishCard = () => {
  const typingSpeed = 35;
  const leadText =
    "Cảm ơn bạn vì đã luôn tuyệt vời. Nhờ có bạn, thế giới này đã trở nên dịu dàng và xinh đẹp hơn rất nhiều.";

  const wishes = [
    {
      emoji: "🧘‍♀️",
      text: "Chúc bạn tâm luôn tịnh giữa dòng đời deadline tấp nập.",
      delay: 5500,
    },
    {
      emoji: "🌸",
      text: "Mong bạn luôn rực rỡ, không vì ai mà nở, cũng chẳng vì ai mà lụi tàn.",
      delay: 8000,
    },
    {
      emoji: "🥂",
      text: "Chúc bạn công việc thăng tiến, tiền đầy ví và tình đầy tim.",
      delay: 10500,
    },
    {
      emoji: "👑",
      text: "Hãy sống như một nữ hoàng trong chính vương quốc của mình.",
      delay: 13000,
    },
  ];

  return (
    <div className="flex items-center justify-center p-2 min-h-screen bg-pink-50/20 font-sans">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap'); 
        .font-soft { font-family: 'Dancing Script', cursive; }
      `}</style>

      <div className="w-[680px] max-w-full mx-auto relative">
        {/* Giảm padding của card xuống p-4 md:p-6 */}
        <Card className="relative overflow-hidden border-none shadow-2xl rounded-[20px] bg-white p-4 md:p-6 flex flex-col min-h-[540px]">
          {/* Lớp hoa đào rơi nền */}
          <div className="absolute inset-0 pointer-events-none opacity-30">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [0, 650],
                  x: [0, i % 2 === 0 ? 40 : -40],
                  rotate: 360,
                }}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  delay: i * 0.8,
                  ease: "linear",
                }}
                className="absolute text-xl"
                style={{ left: `${i * 7}%`, top: -30 }}
              >
                🌸
              </motion.div>
            ))}
          </div>

          <CardHeader className="text-center relative z-20 p-0 mb-2">
            <CardTitle className="text-5xl md:text-6xl font-soft bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 bg-clip-text text-transparent leading-tight">
              <Typewriter text="Chúc Mừng Ngày 8/3" speed={60} />
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-3 relative z-20 p-0 flex-grow flex flex-col">
            {/* Lời dẫn chính - Giảm min-h và mb */}
            <div className="text-2xl md:text-3xl font-soft text-rose-600/90 text-center min-h-[70px] leading-snug px-6 mb-1">
              <Typewriter text={leadText} delay={1300} speed={typingSpeed} />
            </div>

            {/* Danh sách lời chúc - p-4 và gap-1.5 cho sát nhau */}
            <div className="bg-pink-50/40 p-4 rounded-[15px] border border-pink-100/50 shadow-inner mx-2">
              <div className="flex flex-col gap-1.5">
                {wishes.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 py-0.5">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: item.delay / 1000 }}
                      className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-white rounded-lg shadow-sm border border-pink-100 text-xl"
                    >
                      {item.emoji}
                    </motion.div>

                    <div className="text-slate-600 font-semibold md:text-2xl flex-1 leading-tight font-soft">
                      <Typewriter
                        text={item.text}
                        delay={item.delay}
                        speed={typingSpeed}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chữ ký & Nút bấm - pt-4 để thấp xuống nhẹ nhàng */}
            <div className="mt-auto pt-4 flex flex-col items-center border-t border-pink-100">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 15.5 }}
                className="text-center w-full"
              >
                <p className="font-soft text-pink-600 text-3xl md:text-4xl mb-1">
                  STF Thân tặng !!
                </p>

                <div className="flex justify-center gap-4 text-2xl mb-3">
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    ❤️
                  </motion.span>
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: 0.3 }}
                  >
                    🌹
                  </motion.span>
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5, delay: 0.6 }}
                  >
                    ✨
                  </motion.span>
                </div>

                <Link href="/minigame" passHref>
                  <motion.button
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0px 0px 15px rgba(244, 63, 94, 0.3)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-3 bg-gradient-to-r from-pink-500 to-rose-400 text-white font-bold rounded-full shadow-lg transition-all font-soft text-2xl tracking-widest flex items-center gap-2 mx-auto"
                  >
                    Mở Quà Bí Mật 🎁
                  </motion.button>
                </Link>
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WishCard;
