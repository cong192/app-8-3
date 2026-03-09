import { useState, useEffect, useMemo, useRef } from "react";

// --- Interfaces & Constants (Giữ nguyên) ---
interface Leaf {
  x: number;
  y: number;
  color: string;
  size: number;
  rotate: number;
  scale: number;
}
interface HeartSVGProps {
  size: number;
  color: string;
}
interface TreeCanvasProps {
  width: number;
  height: number;
  visible: boolean;
}
interface FallingHeartProps {
  index: number;
  containerH: number;
}
interface FallingPos {
  x: number;
  y: number;
  opacity: number;
  color?: string;
}

const COLORS = [
  "#FF1493",
  "#FF69B4",
  "#FF4500",
  "#FF6347",
  "#FFD700",
  "#FF8C00",
  "#DB7093",
  "#C71585",
  "#FF0000",
  "#FF6600",
  "#FF3366",
  "#FF99CC",
  "#FF66AA",
  "#FFAA00",
  "#FF5500",
  "#FF2277",
  "#FF77AA",
  "#FF9900",
  "#FF4477",
];
const FALLING_COLORS = ["#FF69B4", "#FF1493", "#FF6347", "#FFD700", "#FF4500"];

// --- Helper Functions (Giữ nguyên logic vẽ) ---
const generateDenseHeart = (count: number): Leaf[] => {
  const leaves: Leaf[] = [];
  const spread = 240; // Độ lớn tổng thể
  const centerY = -200; // Vị trí tán lá

  // Hàm kiểm tra điểm (x, y) có nằm trong vùng trái tim không
  const checkInHeart = (x: number, y: number) => {
    const nx = x / (spread * 0.85);
    const ny = -y / (spread * 0.85); // Đảo y cho canvas
    return Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3) <= 0;
  };

  for (let i = 0; i < count; i++) {
    let x = 0,
      y = 0;

    // 40% số lá đầu tiên sẽ được ép chạy dọc theo đường viền để tạo độ sắc nét
    if (i < count * 0.3) {
      const t = Math.random() * Math.PI * 2;
      // Phương trình Parametric Heart giúp định hình viền cực chuẩn
      x = 16 * Math.pow(Math.sin(t), 3) * (spread / 16);
      y =
        -(
          13 * Math.cos(t) -
          5 * Math.cos(2 * t) -
          2 * Math.cos(3 * t) -
          Math.cos(4 * t)
        ) *
        (spread / 15);

      // Thêm một chút nhiễu rất nhỏ để viền không bị quá "cứng"
      x += (Math.random() - 0.5) * 10;
      y += (Math.random() - 0.5) * 10;
    } else {
      // 60% còn lại lấp đầy bên trong bằng Rejection Sampling
      let found = false;
      while (!found) {
        x = (Math.random() - 0.5) * 2.5 * spread;
        y = (Math.random() - 0.5) * 2.5 * spread;
        if (checkInHeart(x, y)) found = true;
      }
    }

    leaves.push({
      x,
      y: y + centerY,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: Math.random() * 10 + 12, // Kích thước lá vừa phải để không lấn át hình dáng
      rotate: Math.random() * 360,
      scale: Math.random() * 0.4 + 0.8,
    });
  }
  return leaves;
};

function drawBranch(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  cx: number,
  cy: number,
  x2: number,
  y2: number,
  w1: number,
  w2: number = 0.5,
): void {
  const N = 40;
  const left: [number, number][] = [],
    right: [number, number][] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      mt = 1 - t;
    const x = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
    const y = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
    const dxt = 2 * (mt * (cx - x1) + t * (x2 - cx));
    const dyt = 2 * (mt * (cy - y1) + t * (y2 - cy));
    const len = Math.sqrt(dxt * dxt + dyt * dyt) || 1;
    const nx = -dyt / len,
      ny = dxt / len;
    const hw = (w1 + (w2 - w1) * t) / 2;
    left.push([x + nx * hw, y + ny * hw]);
    right.push([x - nx * hw, y - ny * hw]);
  }
  ctx.beginPath();
  ctx.moveTo(left[0][0], left[0][1]);
  for (let i = 1; i <= N; i++) ctx.lineTo(left[i][0], left[i][1]);
  for (let i = N; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
  ctx.closePath();
  ctx.fill();
}

function drawTree(ctx: CanvasRenderingContext2D, W: number, H: number): void {
  ctx.fillStyle = "#0e0b06";
  const ox = W / 2;
  const bottomY = H * 0.92;
  const totalHeight = 500;
  const unitThân = totalHeight / 12;
  const unitCành = totalHeight / 10;

  const drawSoftBranch = (
    x1: number,
    y1: number,
    angle: number,
    len: number,
    w1: number,
    w2: number,
    curveFactor: number,
    drawSubBr = false,
    off1 = 0,
    off2 = 0,
  ) => {
    const x2 = x1 + Math.cos(angle) * len;
    const y2 = y1 + Math.sin(angle) * len;
    const cx = x1 + Math.cos(angle + curveFactor) * (len * 0.5);
    const cy = y1 + Math.sin(angle + curveFactor) * (len * 0.5);
    drawBranch(ctx, x1, y1, cx, cy, x2, y2, w1, w2);
    if (drawSubBr) {
      const subLen = len * 0.45,
        subW = w1 * 0.35;
      const nx = Math.cos(angle + Math.PI / 2),
        ny = Math.sin(angle + Math.PI / 2);
      const p1Dist = len * 0.4;
      const p1x = x1 + Math.cos(angle) * p1Dist + nx * off1;
      const p1y = y1 + Math.sin(angle) * p1Dist + ny * off1;
      drawSoftBranch(
        p1x,
        p1y,
        angle - Math.PI / 4,
        subLen,
        subW,
        0.5,
        -0.15,
        false,
      );
      const p2Dist = len * 0.75;
      const p2x = x1 + Math.cos(angle) * p2Dist + nx * off2;
      const p2y = y1 + Math.sin(angle) * p2Dist + ny * off2;
      drawSoftBranch(
        p2x,
        p2y,
        angle + Math.PI / 4,
        subLen,
        subW,
        0.5,
        0.15,
        false,
      );
    }
  };

  const thânAngle = -Math.PI / 2;
  drawSoftBranch(ox, bottomY, thânAngle, totalHeight, 50, 4, 0.15, false);
  drawSoftBranch(
    ox,
    bottomY - 3 * unitThân,
    thânAngle - Math.PI / 4,
    4 * unitCành,
    22,
    2,
    -0.2,
    true,
    -5,
    -5,
  );
  drawSoftBranch(
    ox + 9,
    bottomY - 7 * unitThân,
    thânAngle - Math.PI / 4,
    5 * unitCành,
    16,
    2,
    -0.25,
    true,
    -10,
    -10,
  );
  drawSoftBranch(
    ox + 15,
    bottomY - 5 * unitThân,
    thânAngle + Math.PI / 4,
    4 * unitCành,
    19,
    2,
    0.2,
    true,
    10,
    10,
  );
  drawSoftBranch(
    ox + 12,
    bottomY - 8 * unitThân,
    thânAngle + Math.PI / 4,
    4 * unitCành,
    12,
    2,
    0.15,
    true,
    4,
    5,
  );
  drawSoftBranch(
    ox + 8,
    bottomY - 10 * unitThân,
    thânAngle + Math.PI / 3.5,
    unitThân,
    6,
    1,
    0.1,
    false,
  );
}

// --- Components ---

const HeartSVG = ({ size, color }: HeartSVGProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <title>Heart</title>
    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
  </svg>
);

function TreeCanvas({ width, height, visible }: TreeCanvasProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (ctx) {
      ctx.clearRect(0, 0, width, height);
      drawTree(ctx, width, height);
    }
  }, [width, height]);

  return (
    <canvas
      ref={ref}
      width={width}
      height={height}
      className={`absolute bottom-0 left-1/2 -translate-x-1/2 transition-opacity duration-[800ms] ease-in-out z-10 pointer-events-none ${visible ? "opacity-100" : "opacity-0"}`}
    />
  );
}

function FallingHeart({ index, containerH }: FallingHeartProps) {
  const [pos, setPos] = useState<FallingPos>({
    x: 80 + index * 38,
    y: -20,
    opacity: 0,
  });

  useEffect(() => {
    const color = FALLING_COLORS[index % FALLING_COLORS.length];
    let start: number | null = null;
    const duration = (7 + index * 0.8) * 1000,
      delay = index * 1800,
      startX = 60 + index * 38;

    const animate = (ts: number) => {
      if (!start) start = ts;
      const el = ts - start - delay;
      if (el < 0) {
        setPos({ x: startX, y: -20, opacity: 0, color });
      } else {
        const p = (el % duration) / duration;
        setPos({
          x: startX + Math.sin(p * Math.PI * 3) * 25,
          y: -20 + p * (containerH + 40),
          opacity: p < 0.1 ? p * 10 : p > 0.85 ? (1 - p) * 6.67 : 0.7,
          color,
        });
      }
      requestAnimationFrame(animate);
    };
    const rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [index, containerH]);

  return (
    <div
      className="absolute pointer-events-none z-[5]"
      style={{ left: pos.x, top: pos.y, opacity: pos.opacity }}
    >
      <HeartSVG size={10 + (index % 3) * 3} color={pos.color ?? "#FF69B4"} />
    </div>
  );
}

export default function HeartTree() {
  const [visible, setVisible] = useState(false);
  const [leafVisible, setLeafVisible] = useState<Set<number>>(new Set());
  const leaves = useMemo(() => generateDenseHeart(400), []);

  // Kích thước cố định cho container chính
  const CONTAINER_W = 620;
  const CONTAINER_H = 700;

  // Kích thước cố định cho Canvas cây
  const TREE_W = 600;
  const TREE_H = 600;

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    leaves.forEach((_, i) => {
      setTimeout(
        () => {
          setLeafVisible((prev) => new Set(prev).add(i));
        },
        400 + i * 8,
      );
    });
  }, [leaves]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-[linear-gradient(160deg,#fff9f0_0%,#fff0e8_50%,#fde8f0_100%)]">
      {/* Container chính bao quanh toàn bộ cây và tán lá */}
      <div
        className="relative flex items-center justify-center"
        style={{ width: CONTAINER_W, height: CONTAINER_H }}
      >
        {/* Canvas cây — Đặt ở đáy container */}
        <TreeCanvas width={TREE_W} height={TREE_H} visible={visible} />

        {/* Tán trái tim — Vị trí tương đối so với gốc cây */}
        {/* top-[500px] giúp đặt tán lá lên trên thân cây */}
        <div className="absolute top-120 left-1/2 w-0 h-0 z-999">
          {leaves.map((leaf, i) => {
            const isShown = leafVisible.has(i);
            return (
              <div
                key={i}
                className="absolute left-0 top-0 transition-all duration-[1000ms] drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)]"
                style={{
                  transform: `translate(${isShown ? leaf.x : 0}px, ${isShown ? leaf.y : 0}px) 
                              scale(${isShown ? leaf.scale : 0}) 
                              rotate(${leaf.rotate}deg)`,
                  opacity: isShown ? 1 : 0,
                  transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                <HeartSVG size={leaf.size} color={leaf.color} />
              </div>
            );
          })}
        </div>

        {/* Trái tim rơi */}
        {Array.from({ length: 10 }).map((_, i) => (
          <FallingHeart key={`falling-heart-${i}`} index={i} containerH={CONTAINER_H} />
        ))}

        {/* Tiêu đề */}
        <div
          className={`absolute top-2 left-0 right-0 text-center text-[#c0396b] text-[22px] font-bold tracking-widest transition-opacity duration-1000 delay-500 drop-shadow-[0_1px_4px_rgba(255,100,150,0.3)] ${visible ? "opacity-100" : "opacity-0"}`}
        >
          {/* 💕 Cây yêu thương 💕 */}
        </div>
      </div>
    </div>
  );
}
