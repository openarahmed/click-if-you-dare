"use client";

import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";
import Link from "next/link";
// Facebook এবং Linkedin আইকন ইমপোর্ট
import { Facebook, Linkedin } from "lucide-react";
import ClownIcon from "../compo/ClownIcon";

interface Position {
  top: string;
  left: string;
}

function PlayContent() {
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
      {/* মেইন গেম এরিয়া */}
      <div className="flex-grow flex flex-col items-center justify-center w-full">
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
          <div className="text-center animate-fade-in p-6 flex flex-col items-center max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold text-[#C57C8A] mb-8 leading-tight drop-shadow-md">
              {secretResponse}
            </h1>

            <div className="mb-10 animate-bounce">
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

      {/* DEVELOPER CREDITS FOOTER (Fixed at Bottom) */}
      <footer className="absolute bottom-6 text-center text-[#C57C8A] text-xs md:text-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 z-50">
        <p className="mb-2 opacity-80 tracking-wide">
          Developed by{" "}
          <span className="font-bold text-[#F7E8EC]">Shakil Ahmed</span>
        </p>
        <div className="flex justify-center gap-5 items-center">
          <a
            href="https://www.facebook.com/communicate.shakil"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F7E8EC] hover:scale-110 transition-all duration-300"
            title="Facebook"
          >
            <Facebook size={20} strokeWidth={1.5} />
          </a>
          <div className="w-[1px] h-3 bg-[#732C3F]/50"></div>
          <a
            href="https://www.linkedin.com/in/devshakil/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F7E8EC] hover:scale-110 transition-all duration-300"
            title="LinkedIn"
          >
            <Linkedin size={20} strokeWidth={1.5} />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default function PlayPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#1A0B12] flex items-center justify-center text-[#F7E8EC]">
          Loading...
        </div>
      }
    >
      <PlayContent />
    </Suspense>
  );
}
