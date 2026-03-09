"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { RotateCcw, Gift as GiftIcon, Play } from "lucide-react";

// Shadcn UI Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// --- Types ---
type Option = "A" | "B" | "C" | "D";

type Question = {
  readonly id: number;
  readonly q: string;
  readonly options: Record<Option, string>;
  readonly a: Option;
};

type GameState =
  | "start"
  | "choosing"
  | "question"
  | "win_effect"
  | "lose_effect"
  | "reward";

// --- Dữ liệu Gốc ---
const OFFICE_QUESTIONS: readonly Question[] = [
  {
    id: 1,
    q: "Đâu là 'vũ khí' tối thượng giúp chị em văn phòng vượt qua kỳ Deadline cam go mà vẫn giữ được nhan sắc rạng rỡ?",
    options: {
      A: "Sức mạnh từ những lần tăng lương trong tương lai.",
      B: "Niềm tin mãnh liệt rằng 5 giờ chiều sẽ đến sớm.",
      C: "Những lời động viên 'Cố lên sắp xong rồi' (dù thực tế là chưa).",
      D: "Cả 3 phương án trên.",
    },
    a: "D",
  },
  {
    id: 2,
    q: "Theo một nghiên cứu vui, đâu là âm thanh gây 'ám ảnh' nhất đối với dân văn phòng vào lúc 4 giờ chiều?",
    options: {
      A: "Tiếng sếp gọi vào họp gấp.",
      B: "Tiếng bụng đói cồn cào.",
      C: "Tiếng thông báo 'Số dư tài khoản không đủ' khi đặt trà sữa.",
      D: "Tiếng thở của đứa ngồi cạnh.",
    },
    a: "C",
  },
  {
    id: 3,
    q: "Trong từ điển của dân công sở, câu nói 'Để mình xem lại đã nhé' thường mang ý nghĩa thực sự là gì?",
    options: {
      A: "Mình sẽ xem thật kỹ ngay bây giờ.",
      B: "Mình quên rồi, đừng hỏi nữa.",
      C: "Đang bận lắm, khi nào rảnh (hoặc không bao giờ) sẽ xem.",
      D: "Đang chờ sếp duyệt.",
    },
    a: "C",
  },
  {
    id: 4,
    q: "Khoảng thời gian nào trong ngày dân văn phòng cảm thấy mình thông minh và làm việc năng suất nhất?",
    options: {
      A: "8:30 sáng ngay khi vừa đến công ty.",
      B: "11:30 trưa khi chuẩn bị đi ăn.",
      C: "1:00 chiều sau khi ngủ trưa dậy.",
      D: "5 phút trước khi hết giờ làm việc.",
    },
    a: "D",
  },
];

const INITIAL_GIFTS: readonly string[] = [
  " Năng Lượng Xanh 🔋",
  " Nhắc Nhở Yêu Thương 💌",
  " Vùng Trời Thư Giãn 🤗",
  " Cứu Trợ Cơn Thèm 🍹",
];

// --- Sub-components SVG ---
const GiftBoxClosed = ({ num }: { num: number }) => (
  <div className="relative w-full h-full group">
    <svg
      viewBox="0 0 200 200"
      className="w-full h-full drop-shadow-xl transition-transform group-hover:scale-105"
    >
      <title>Closed gift box</title>
      <rect x="50" y="80" width="100" height="90" fill="#f43f5e" rx="4" />
      <rect x="90" y="80" width="20" height="90" fill="#fb7185" />
      <rect
        x="50"
        y="115"
        width="100"
        height="15"
        fill="#fb7185"
        fillOpacity="0.8"
      />
      <rect x="40" y="60" width="120" height="25" fill="#e11d48" rx="4" />
      <g transform="translate(100, 60)">
        <path
          d="M0,0 C-30,-40 -50,-10 -10,-5 C10,-5 30,-40 0,0"
          fill="white"
          stroke="#fb7185"
          strokeWidth="2"
        />
        <path
          d="M0,0 C30,-40 50,-10 10,-5 C-10,-5 -30,-40 0,0"
          fill="white"
          stroke="#fb7185"
          strokeWidth="2"
        />
        <circle cx="0" cy="0" r="6" fill="#fb7185" />
      </g>
    </svg>
    <div className="absolute inset-0 flex items-center justify-center pt-8 pointer-events-none text-white font-black text-2xl drop-shadow-md">
      {num}
    </div>
  </div>
);

const GiftBoxOpen = () => (
  <svg viewBox="0 0 200 200" className="w-full h-full opacity-40 grayscale">
    <title>Opened gift box</title>
    <rect
      x="55"
      y="85"
      width="90"
      height="20"
      fill="#991b1b"
      fillOpacity="0.4"
    />
    <rect x="50" y="80" width="100" height="90" fill="#f43f5e" rx="4" />
    <rect x="90" y="80" width="20" height="90" fill="#fb7185" />
    <path
      d="M50 80 L150 80 L140 100 L60 100 Z"
      fill="#4c0519"
      fillOpacity="0.2"
    />
  </svg>
);

export default function GiftGame() {
  const [openedBox, setOpenedBox] = useState<number[]>([]);
  const [activeBoxIndex, setActiveBoxIndex] = useState<number | null>(null);
  const [gameState, setGameState] = useState<GameState>("start");

  // Pool quản lý những câu hỏi/quà còn lại
  const [poolQuestions, setPoolQuestions] = useState<Question[]>([
    ...OFFICE_QUESTIONS,
  ]);
  const [poolGifts, setPoolGifts] = useState<string[]>([...INITIAL_GIFTS]);

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [currentReward, setCurrentReward] = useState("");

  const flowerParticles = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: `${Math.random() * 100}vw`,
        duration: 3 + Math.random() * 2,
        delay: i * 0.1,
      })),
    [],
  );

  const handleBoxClick = useCallback(
    (index: number) => {
      if (openedBox.includes(index) || gameState !== "choosing") return;
      if (poolQuestions.length === 0 || poolGifts.length === 0) return;

      let selectedQ: Question;
      let selectedG: string;

      // --- FIX: LẦN ĐẦU TIÊN LUÔN LÀ CÂU 1 VÀ QUÀ 1 ---
      if (openedBox.length === 0) {
        selectedQ = OFFICE_QUESTIONS[0];
        selectedG = INITIAL_GIFTS[0];
      } else {
        // Lọc bỏ câu 1 và quà 1 nếu chúng vẫn còn trong pool
        const remainingQ = poolQuestions.filter(
          (q) => q.id !== OFFICE_QUESTIONS[0].id,
        );
        const remainingG = poolGifts.filter((g) => g !== INITIAL_GIFTS[0]);

        selectedQ = remainingQ[Math.floor(Math.random() * remainingQ.length)];
        selectedG = remainingG[Math.floor(Math.random() * remainingG.length)];
      }

      setCurrentQuestion(selectedQ);
      setCurrentReward(selectedG);
      setActiveBoxIndex(index);
      setGameState("question");
    },
    [openedBox, gameState, poolQuestions, poolGifts],
  );

  const handleAnswer = (choice: Option) => {
    if (!currentQuestion) return;
    // đoạn này ko xóa vì để test
    if (currentQuestion.a === choice) {
    setGameState("win_effect");
    setTimeout(() => setGameState("reward"), 4000);
    } else {
      setGameState("lose_effect");
      setTimeout(() => {
        setGameState("choosing");
        setActiveBoxIndex(null);
      }, 4000);
  };

  const finalizeReward = () => {
    if (!currentQuestion) return;
    // Cập nhật pool: loại bỏ những gì vừa dùng
    setPoolQuestions((prev) => prev.filter((q) => q.id !== currentQuestion.id));
    setPoolGifts((prev) => prev.filter((g) => g !== currentReward));

    setOpenedBox((prev) => [...prev, activeBoxIndex as number]);
    setActiveBoxIndex(null);
    setGameState("choosing");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-pink-50/30 p-4 overflow-hidden relative font-sans text-slate-900">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap'); .font-soft { font-family: 'Dancing Script', cursive; }`}</style>

      {/* MÀN HÌNH START */}
      <AnimatePresence>
        {gameState === "start" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-white flex flex-col items-center justify-center text-center p-6"
          >
            <h1 className="text-5xl md:text-7xl font-soft text-pink-600 mb-8">
              {`Thử Thách "Chị đẹp" 8/3`}
            </h1>
            <p className="text-slate-600 text-lg mb-10 max-w-md italic">
              Trả lời đúng để nhận ngay phần thưởng bí mật!
            </p>
            <Button
              size="lg"
              onClick={() => setGameState("choosing")}
              className="rounded-full px-12 py-8 text-2xl font-soft bg-pink-500 hover:bg-pink-600 shadow-xl"
            >
              Bắt đầu <Play className="ml-2" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <h1 className="text-4xl font-soft text-pink-600 mb-8 z-10 text-center drop-shadow-sm">
        Chọn Hộp Quà Bí Mật
      </h1>

      <div className="grid grid-cols-3 gap-4 md:gap-6 z-10 w-full max-w-xl px-4">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.div
            key={i}
            whileHover={!openedBox.includes(i) ? { scale: 1.05 } : {}}
            onClick={() => handleBoxClick(i)}
            className="aspect-square relative cursor-pointer"
          >
            {openedBox.includes(i) ? (
              <GiftBoxOpen />
            ) : (
              <GiftBoxClosed num={i + 1} />
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {gameState === "question" && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="w-full max-w-lg"
            >
              <Card className="border-4 border-pink-200 shadow-2xl rounded-[30px] overflow-hidden bg-white">
                <CardHeader className="text-center bg-pink-50/50 pb-8">
                  <div className="text-pink-500 font-bold text-sm tracking-widest uppercase mb-2">
                    Câu hỏi thử thách
                  </div>
                  <CardTitle className="text-xl md:text-2xl font-bold leading-relaxed px-4">
                    {currentQuestion?.q}
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-3 p-6">
                  {(["A", "B", "C", "D"] as Option[]).map((key) => (
                    <Button
                      key={key}
                      variant="outline"
                      onClick={() => handleAnswer(key)}
                      className="h-auto py-4 px-6 justify-start text-left whitespace-normal border-2 hover:bg-pink-500 hover:text-white transition-all text-base rounded-xl"
                    >
                      <b className="mr-4 text-pink-500">{key}.</b>{" "}
                      {currentQuestion?.options[key]}
                    </Button>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}

        {gameState === "win_effect" && (
          <div className="fixed inset-0 pointer-events-none z-[110] flex flex-col items-center justify-center bg-green-500/10 backdrop-blur-sm">
            <div className="text-5xl font-soft text-green-600 bg-white px-12 py-6 rounded-full shadow-2xl z-20 mb-20">
              Chính xác! ✨
            </div>
            {flowerParticles.map((f) => (
              <motion.div
                key={f.id}
                initial={{ top: "-10%", left: f.left }}
                animate={{ top: "110%", rotate: 360 }}
                transition={{
                  duration: f.duration,
                  delay: f.delay,
                  ease: "linear",
                }}
                className="absolute text-4xl"
              >
                🌸
              </motion.div>
            ))}
          </div>
        )}

        {gameState === "lose_effect" && (
          <div className="fixed inset-0 pointer-events-none z-[110] flex items-center justify-center bg-red-500/10 backdrop-blur-sm">
            <div className="flex flex-col items-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [1, 1.3, 0], opacity: [1, 1, 0] }}
                transition={{ duration: 2.5 }}
                className="text-[180px]"
              >
                💔
              </motion.div>
              <div className="text-3xl font-soft text-red-600 font-bold bg-white/90 px-8 py-3 rounded-full">
                Sai rùi, thử lại nhé!
              </div>
            </div>
          </div>
        )}

        {gameState === "reward" && (
          <div className="fixed inset-0 bg-pink-500/40 backdrop-blur-md z-[120] flex items-center justify-center p-4">
            <motion.div
              initial={{ y: 100, rotate: -5 }}
              animate={{ y: 0, rotate: 0 }}
              className="relative w-full max-w-sm"
            >
              <div className="relative drop-shadow-2xl">
                <svg viewBox="0 0 400 220" className="w-full">
                  <title>Reward Card</title>
                  <path
                    d="M0 20 C0 9 9 0 20 0 H380 C391 0 400 9 400 20 V80 C385 80 385 100 400 100 V120 C385 120 385 140 400 140 V200 C400 211 391 220 380 220 H20 C9 220 0 211 0 200 Z"
                    fill="white"
                  />
                  <line
                    x1="310"
                    y1="40"
                    x2="310"
                    y2="180"
                    stroke="#fbcfe8"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                  <span className="text-pink-400 font-bold text-xs mb-3 tracking-[0.3em] uppercase">
                    {`Mời "chị đẹp" nhận quà`}
                  </span>
              
                  <div className="text-2xl font-soft font-bold text-slate-800 mb-8">
                    {currentReward}
                  </div>
                  <Button
                    onClick={finalizeReward}
                    className="px-12 py-7 bg-pink-500 text-white rounded-full font-bold shadow-xl text-xl transition-all active:scale-90"
                  >
                    Nhận Quà ❤️
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="mt-8 z-10 flex flex-col items-center gap-4">
        <Link href="/8-3">
          <Button
            variant="ghost"
            className="text-pink-500 hover:bg-pink-50 rounded-full"
          >
            <RotateCcw className="mr-2 h-4 w-4" /> Quay lại trang chủ
          </Button>
        </Link>
      </div>
    </div>
  );
}
