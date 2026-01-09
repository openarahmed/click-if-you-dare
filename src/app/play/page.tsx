"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
// Lucide Ghost সরিয়ে কাস্টম ClownIcon ইমপোর্ট
import ClownIcon from "../compo/ClownIcon";

interface Position {
  top: string;
  left: string;
}

export default function PlayPage() {
  const searchParams = useSearchParams();

  const question: string = searchParams.get("q") || "তুই কি পাগল?";
  const btnYesText: string = searchParams.get("y") || "হ্যাঁ";
  const btnNoText: string = searchParams.get("n") || "না";
  const secretResponse: string =
    searchParams.get("r") || "আমি জানতাম তুই পাগল! 😂";

  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [position, setPosition] = useState<Position>({
    top: "auto",
    left: "auto",
  });
  const [isMoved, setIsMoved] = useState<boolean>(false);

  const moveButton = () => {
    if (typeof window !== "undefined") {
      const x = Math.random() * (window.innerWidth - 150);
      const y = Math.random() * (window.innerHeight - 150);

      setPosition({ top: `${y}px`, left: `${x}px` });
      setIsMoved(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#1A0B12] flex flex-col items-center justify-center p-4 overflow-hidden relative font-sans text-[#F7E8EC]">
      {!isSuccess ? (
        <div className="text-center z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-12 leading-tight px-2 text-[#F7E8EC] drop-shadow-lg">
            {question}
          </h1>

          <div className="flex gap-8 justify-center items-center relative h-24 w-full">
            <button
              onClick={() => setIsSuccess(true)}
              className="px-10 py-4 bg-[#732C3F] text-[#F7E8EC] text-xl font-semibold rounded-lg shadow-[0_0_15px_rgba(115,44,63,0.5)] hover:scale-105 transition transform z-20 tracking-wide border border-[#C57C8A]/30"
            >
              {btnYesText}
            </button>

            <button
              onMouseEnter={moveButton}
              onTouchStart={moveButton}
              onClick={moveButton}
              style={{
                position: isMoved ? "fixed" : "static",
                top: position.top,
                left: position.left,
                transition: "top 0.3s ease-out, left 0.3s ease-out",
              }}
              className="px-10 py-4 bg-[#C57C8A] text-[#1A0B12] text-xl font-semibold rounded-lg shadow-xl z-30 tracking-wide hover:bg-[#b06a78]"
            >
              {btnNoText}
            </button>
          </div>
        </div>
      ) : (
        // সাকসেস স্টেট - নতুন ClownIcon ব্যবহার করা হয়েছে
        <div className="text-center animate-fade-in p-6 flex flex-col items-center max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-bold text-[#C57C8A] mb-8 leading-tight drop-shadow-md">
            {secretResponse}
          </h1>

          <div className="mb-10 animate-bounce">
            {/* এখানে নতুন ক্লাউন আইকন */}
            <ClownIcon size={120} />
          </div>

          <Link href="/">
            <button className="bg-[#F7E8EC] text-[#1A0B12] px-8 py-4 rounded-lg font-bold shadow-xl hover:bg-[#C57C8A] hover:text-[#1A0B12] transition tracking-wider uppercase text-sm">
              নিজে একটি প্র্যাঙ্ক বানাও 😈
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
