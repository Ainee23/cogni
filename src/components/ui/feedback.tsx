import React, { useEffect, useRef, useState } from "react";
import { Star, CheckCircle2, X } from "lucide-react";
import clsx from "clsx";
import { useClickOutside } from "@/components/ui/use-click-outside";

export interface FeedbackProps {
  label: string;
  type?: "default" | "inline";
  onSend?: (data: { feedback: string; emoji: number | null }) => void;
}

const SENTIMENTS = [
  { icon: "🤩", label: "Exceptional", value: 5 },
  { icon: "👍", label: "Very Good", value: 4 },
  { icon: "🙂", label: "Good", value: 3 },
  { icon: "😐", label: "Neutral", value: 2 },
  { icon: "👎", label: "Needs Work", value: 1 },
];

export const Feedback: React.FC<FeedbackProps> = ({
  label = "Rate our services",
  type = "inline",
  onSend,
}) => {
  const [expanded, setExpanded] = useState<boolean>(false);
  const [selectedSentiment, setSelectedSentiment] = useState<number | null>(5);
  const [feedbackText, setFeedbackText] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (expanded) {
      textAreaRef.current?.focus();
      setIsSubmitted(false);
    }
  }, [expanded]);

  useClickOutside(ref, () => {
    setExpanded(false);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSend) {
      onSend({ feedback: feedbackText, emoji: selectedSentiment });
    }
    setIsSubmitted(true);
    setTimeout(() => {
      setFeedbackText("");
      setExpanded(false);
      setIsSubmitted(false);
    }, 1800);
  };

  return (
    <div
      ref={ref}
      className={clsx(
        "relative duration-200 font-sans transition-all z-20",
        expanded ? "w-[300px] sm:w-[340px]" : "w-auto"
      )}
    >
      {!expanded ? (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="group inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300 backdrop-blur-md transition-all duration-200 hover:border-amber-400 hover:bg-amber-400/20 hover:text-white cursor-pointer"
        >
          <Star size={14} className="fill-amber-400 text-amber-400 group-hover:rotate-12 transition-transform" />
          <span>{label}</span>
        </button>
      ) : (
        <div className="rounded-2xl border border-cyan-500/30 bg-[#08101a] p-4 shadow-[0_15px_45px_rgba(0,0,0,0.85)] backdrop-blur-xl animate-in zoom-in-95 duration-150">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-4 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
                <CheckCircle2 size={22} />
              </div>
              <p className="mt-2 text-xs font-bold text-white">Thank you!</p>
              <p className="text-[11px] text-slate-400">Your feedback has been recorded.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-cyan-300">{label}</span>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Sentiment selection */}
              <div className="flex items-center justify-between rounded-xl bg-white/[0.03] p-1.5 border border-white/10">
                {SENTIMENTS.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    title={s.label}
                    onClick={() => setSelectedSentiment(s.value)}
                    className={clsx(
                      "flex h-8 w-8 items-center justify-center rounded-lg text-base transition cursor-pointer",
                      selectedSentiment === s.value
                        ? "bg-cyan-500/30 ring-1 ring-cyan-400 scale-110 shadow-[0_0_10px_rgba(6,182,212,0.4)]"
                        : "opacity-60 hover:opacity-100 hover:bg-white/5"
                    )}
                  >
                    {s.icon}
                  </button>
                ))}
              </div>

              <textarea
                ref={textAreaRef}
                placeholder="Share your quick feedback..."
                rows={3}
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-xs text-white placeholder-slate-500 outline-none resize-none focus:border-cyan-400 focus:bg-white/[0.07]"
              />

              <div className="flex items-center justify-end gap-2 border-t border-white/10 pt-2">
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  className="rounded-full px-3 py-1 text-[11px] font-medium text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-[0_0_15px_rgba(6,182,212,0.4)] transition hover:brightness-110 active:scale-95 cursor-pointer"
                >
                  Send
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
};

export default Feedback;
