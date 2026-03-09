"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const FallingFlowers = () => {
  const [flowers, setFlowers] = useState<
    { id: number; x: number; delay: number; duration: number; size: number }[]
  >([]);

  useEffect(() => {
    // Tạo 30 bông hoa với các thông số ngẫu nhiên
    const flowerArray = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // Vị trí ngang (%)
      delay: Math.random() * 10, // Thời gian chờ bắt đầu
      duration: 10 + Math.random() * 15, // Tốc độ rơi
      size: 15 + Math.random() * 20, // Kích thước hoa
    }));
    setFlowers(flowerArray);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {flowers.map((flower) => (
        <motion.div
          key={flower.id}
          initial={{
            top: "-10%",
            left: `${flower.x}%`,
            opacity: 0,
            rotate: 0,
          }}
          animate={{
            top: "110%",
            left: `${flower.x + (Math.random() * 10 - 5)}%`, // Rơi hơi chéo
            opacity: [0, 1, 1, 0], // Hiện lên rồi mờ dần khi chạm đáy
            rotate: 720,
          }}
          transition={{
            duration: flower.duration,
            repeat: Infinity,
            delay: flower.delay,
            ease: "linear",
          }}
          className="absolute"
          style={{ fontSize: flower.size }}
        >
          {/* Bạn có thể thay đổi icon hoặc dùng SVG hoa đào */}
          🌸
        </motion.div>
      ))}
    </div>
  );
};

export default FallingFlowers;
