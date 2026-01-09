"use client";

import { useState, ChangeEvent } from "react";
import {
  Copy,
  Edit2,
  CheckCircle,
  X,
  ArrowDown,
  Facebook,
  Linkedin,
} from "lucide-react";
import ClownIcon from "./compo/ClownIcon";

export default function CreatorPage() {
  // ✅ তোমার ডিপ্লয় করা ওয়েবসাইটের লিংক এখানে ফিক্সড করে দেওয়া হলো
  const MY_WEBSITE_URL = "https://dareforyou.netlify.app";

  const [question, setQuestion] = useState<string>("তুই কি ছাগল?");
  const [btnYes, setBtnYes] = useState<string>("হ্যাঁ");
  const [btnNo, setBtnNo] = useState<string>("না");
  const [responseMsg, setResponseMsg] = useState<string>(
    "আমি জানতাম তুই ছাগল! 🤣"
  );

  const [generatedLink, setGeneratedLink] = useState<string>("");
  const [showToast, setShowToast] = useState<boolean>(false);

  const handleGenerate = () => {
    const params = new URLSearchParams({
      q: question,
      y: btnYes,
      n: btnNo,
      r: responseMsg,
    });

    // এখন সবসময় তোমার লাইভ সাইটের লিংক জেনারেট হবে
    const baseUrl =
      MY_WEBSITE_URL ||
      (typeof window !== "undefined" ? window.location.origin : "");

    const link = `${baseUrl}/play?${params.toString()}`;
    setGeneratedLink(link);
  };

  const copyToClipboard = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleMainButton = () => {
    if (generatedLink) {
      copyToClipboard();
    } else {
      handleGenerate();
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setter: (value: string) => void
  ) => {
    setter(e.target.value);
  };

  return (
    <div className="min-h-screen bg-[#1A0B12] text-[#F7E8EC] flex flex-col items-center justify-center p-6 font-sans relative">
      {showToast && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-[#F7E8EC] text-[#1A0B12] px-6 py-3 rounded-lg shadow-2xl flex items-center gap-3 z-50 animate-in fade-in slide-in-from-top-4 duration-300 w-max border border-[#732C3F]">
          <CheckCircle className="text-[#732C3F]" size={20} />
          <span className="font-bold tracking-wide text-sm md:text-base">
            লিঙ্ক কপি হয়েছে! বন্ধুকে পাঠিয়ে দে! 😎
          </span>
          <button
            onClick={() => setShowToast(false)}
            className="ml-2 opacity-70 hover:opacity-100"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3 mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-[#F7E8EC] tracking-tight text-center">
          প্র্যাঙ্ক বানাও
        </h1>
        <div className="bg-[#732C3F] p-2 rounded-full rotate-12 shadow-lg">
          <ClownIcon size={32} />
        </div>
      </div>

      {/* Main Card */}
      <div className="space-y-6 w-full max-w-lg bg-[#1A0B12] border border-[#732C3F]/40 p-8 rounded-2xl shadow-2xl mb-8">
        {/* Form Inputs */}
        <div>
          <label className="text-xs uppercase tracking-widest text-[#C57C8A] font-bold mb-2 block">
            তোমার প্রশ্ন
          </label>
          <input
            type="text"
            value={question}
            onChange={(e) => handleChange(e, setQuestion)}
            disabled={!!generatedLink}
            className={`w-full p-4 bg-[#25101a] border rounded-lg text-[#F7E8EC] focus:outline-none transition placeholder-gray-500 ${
              generatedLink
                ? "border-gray-700 opacity-50 cursor-not-allowed"
                : "border-[#732C3F]/50 focus:border-[#C57C8A]"
            }`}
            placeholder="প্রশ্ন লিখুন..."
          />
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-xs uppercase tracking-widest text-[#C57C8A] font-bold mb-2 block">
              সঠিক বাটন
            </label>
            <div className="relative">
              <input
                value={btnYes}
                onChange={(e) => handleChange(e, setBtnYes)}
                disabled={!!generatedLink}
                className={`w-full p-3 bg-[#25101a] border rounded-lg text-[#F7E8EC] focus:outline-none ${
                  generatedLink
                    ? "border-gray-700 opacity-50 cursor-not-allowed"
                    : "border-[#732C3F]/50 focus:border-[#C57C8A]"
                }`}
              />
              {!generatedLink && (
                <Edit2
                  size={14}
                  className="absolute right-3 top-4 text-[#732C3F]"
                />
              )}
            </div>
          </div>
          <div className="flex-1">
            <label className="text-xs uppercase tracking-widest text-[#C57C8A] font-bold mb-2 block">
              মিথ্যে বাটন
            </label>
            <div className="relative">
              <input
                value={btnNo}
                onChange={(e) => handleChange(e, setBtnNo)}
                disabled={!!generatedLink}
                className={`w-full p-3 bg-[#25101a] border rounded-lg text-[#F7E8EC] focus:outline-none ${
                  generatedLink
                    ? "border-gray-700 opacity-50 cursor-not-allowed"
                    : "border-[#732C3F]/50 focus:border-[#C57C8A]"
                }`}
              />
              {!generatedLink && (
                <Edit2
                  size={14}
                  className="absolute right-3 top-4 text-[#732C3F]"
                />
              )}
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-widest text-[#C57C8A] font-bold mb-2 block">
            সিক্রেট উত্তর
          </label>
          <textarea
            value={responseMsg}
            onChange={(e) => handleChange(e, setResponseMsg)}
            disabled={!!generatedLink}
            className={`w-full p-4 bg-[#25101a] border rounded-lg text-[#F7E8EC] focus:outline-none h-24 resize-none ${
              generatedLink
                ? "border-gray-700 opacity-50 cursor-not-allowed"
                : "border-[#732C3F]/50 focus:border-[#C57C8A]"
            }`}
            placeholder="উত্তর লিখুন..."
          />
        </div>

        {/* Action Button */}
        <button
          onClick={handleMainButton}
          className={`w-full p-4 rounded-lg font-bold text-lg mt-2 transition shadow-lg tracking-wide transform hover:scale-[1.01] border border-[#F7E8EC]/10 flex items-center justify-center gap-2 ${
            generatedLink
              ? "bg-[#25101a] text-[#C57C8A] border-[#C57C8A]"
              : "bg-[#732C3F] text-[#F7E8EC] hover:bg-[#963a52]"
          }`}
        >
          {generatedLink ? (
            <>
              নিচের লিঙ্কটি কপি করেন
              <ArrowDown size={20} className="animate-bounce" />
            </>
          ) : (
            <>লিঙ্ক তৈরি করো 🔗</>
          )}
        </button>

        {/* Generated Link Box */}
        {generatedLink && (
          <div className="mt-2 p-4 bg-[#0d0509] rounded-lg border border-[#732C3F]/30 flex items-center justify-between group animate-in fade-in slide-in-from-top-2">
            <span className="truncate text-[#C57C8A] text-sm w-full mr-4 font-mono">
              {generatedLink}
            </span>
            <button
              onClick={copyToClipboard}
              className="bg-[#732C3F] text-[#F7E8EC] p-2 rounded hover:bg-[#C57C8A] transition"
              title="কপি করুন"
            >
              <Copy size={18} />
            </button>
          </div>
        )}
      </div>

      {/* Developer Credits Footer */}
      <footer className="mt-4 text-center text-[#C57C8A] text-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
        <p className="mb-3 opacity-80 tracking-wide">
          Developed by{" "}
          <span className="font-bold text-[#F7E8EC]">Shakil Ahmed</span>
        </p>
        <div className="flex justify-center gap-6 items-center">
          <a
            href="https://www.facebook.com/communicate.shakil"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F7E8EC] hover:scale-110 transition-all duration-300"
            title="Facebook"
          >
            <Facebook size={24} strokeWidth={1.5} />
          </a>
          <div className="w-[1px] h-4 bg-[#732C3F]/50"></div>
          <a
            href="https://www.linkedin.com/in/devshakil/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F7E8EC] hover:scale-110 transition-all duration-300"
            title="LinkedIn"
          >
            <Linkedin size={24} strokeWidth={1.5} />
          </a>
        </div>
      </footer>
    </div>
  );
}
