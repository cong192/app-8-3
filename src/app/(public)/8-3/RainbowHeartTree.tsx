"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import HeartTree from "./HeartTree";
import { WishCard } from "./WishCard";

export default function RainbowHeartTree() {
  const [show, setShow] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[linear-gradient(160deg,#fff9f0_0%,#fff0e8_50%,#fde8f0_100%)] p-4 flex flex-col items-center justify-center gap-10">
      {/* Tiêu đề chúc mừng 8/3 Nghệ Thuật */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap'); 
        .font-soft { font-family: 'Dancing Script', cursive; }
      `}</style>
      {!show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center gap-2"
        >
          <h1 className="text-5xl md:text-7xl font-bold font-soft bg-gradient-to-r from-pink-400 via-rose-600 to-pink-400 bg-clip-text text-transparent leading-tight text-center drop-shadow-[0_4px_10px_rgba(214,51,132,0.3)] tracking-wide px-4">
            STF <br/>Chúc Mừng Ngày Quốc Tế Phụ Nữ <br />
            Happy Women's Day
          </h1>
          <span
            className="text-6xl md:text-8xl font-bold font-soft bg-gradient-to-r from-pink-500 via-rose-500 to-pink-500 bg-clip-text text-transparent leading-tight text-center drop-shadow-[0_4px_10px_rgba(214,51,132,0.3)] tracking-wide px-4"
            style={{ fontFamily: "'Pinyon Script', cursive" }}
          >
            8 - 3
          </span>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {!show ? (
          <motion.div
            key="btn"
            exit={{ opacity: 0, scale: 0.5, y: 50 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="z-50"
          >
            {/* Nút bấm hình trái tim lớn */}
            <button
              type="button"
              className="relative flex items-center justify-center w-40 h-40 group cursor-pointer transition-transform duration-300"
              onClick={() => setShow(true)}
            >
              <Heart
                fill="currentColor"
                className="w-full h-full text-pink-500 group-hover:text-pink-600 drop-shadow-[0_10px_25px_rgba(236,72,153,0.4)] animate-[pulse_2s_infinite]"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <Sparkles className="mb-2 w-6 h-6 animate-spin-slow" />
                <span
                  className="font-bold text-xl tracking-tighter"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Mở Quà
                </span>
              </div>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "circOut" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-7xl items-center"
          >
            <div className="order-2 md:order-1 flex justify-center">
              <WishCard />
            </div>
            <div className="order-1 md:order-2 flex justify-center relative min-h-[800px]">
              <HeartTree />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
