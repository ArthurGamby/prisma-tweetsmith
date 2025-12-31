"use client";

import { useState } from "react";

export default function TweetTransformer() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const characterCount = input.length;
  const maxCharacters = 280;

  const handleTransform = async () => {
    if (!input.trim()) return;

    setIsLoading(true);
    console.log("Transforming tweet:", input);

    // Simulate API call delay for now
    setTimeout(() => {
      setOutput("Transformed tweet will appear here...");
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="w-full space-y-6">
      {/* Input Section */}
      <div className="space-y-2">
        <label className="text-[11px] uppercase tracking-[0.1em] text-muted">
          Your draft
        </label>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write your tweet draft..."
          className="w-full h-32 px-4 py-3 bg-card border border-border rounded-lg text-sm text-foreground placeholder:text-muted/60 resize-none focus:outline-none focus:border-muted/50 transition-colors"
        />
        <div className="flex justify-end">
          <span
            className={`text-xs tabular-nums ${
              characterCount > maxCharacters ? "text-red-400" : "text-muted"
            }`}
          >
            {characterCount} / {maxCharacters}
          </span>
        </div>
      </div>

      {/* Transform Button */}
      <button
        onClick={handleTransform}
        disabled={!input.trim() || isLoading}
        className="w-full py-2.5 bg-foreground text-background text-sm font-medium rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
      >
        {isLoading ? (
          <span className="inline-flex items-center gap-2">
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Transforming...
          </span>
        ) : (
          "Transform"
        )}
      </button>

      {/* Output Section */}
      {output && (
        <div className="space-y-2">
          <label className="text-[11px] uppercase tracking-[0.1em] text-muted">
            Result
          </label>
          <div className="w-full px-4 py-3 bg-card border border-border rounded-lg text-sm text-foreground min-h-[80px]">
            {output}
          </div>
        </div>
      )}
    </div>
  );
}
