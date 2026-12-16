"use client";

import React, { useState, useEffect } from "react";
import { Printer, Sparkles, Calendar, Loader2 } from "lucide-react";
import { NewspaperIssue } from "@/types/newspaper";
import { SAMPLE_ISSUES } from "@/data/sampleIssues";
import { NewspaperView } from "./NewspaperView";

const STORAGE_KEY = "ian_daily_news_issues_v1";

export function AppShell() {
  const [issues, setIssues] = useState<NewspaperIssue[]>(SAMPLE_ISSUES);
  const [selectedId, setSelectedId] = useState<string>(SAMPLE_ISSUES[0].id);
  const [customTopic, setCustomTopic] = useState<string>("");
  const [targetDate, setTargetDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as NewspaperIssue[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setIssues(parsed);
          setSelectedId(parsed[0].id);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const currentIssue =
    issues.find((i) => i.id === selectedId) ?? issues[0];

  async function handleGenerate() {
    setLoading(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date: targetDate,
          topic: customTopic.trim() || undefined,
          issueNo: `NO.${issues.length + 1}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "신문 생성에 실패했습니다.");
      }
      const next = [data.issue as NewspaperIssue, ...issues];
      setIssues(next);
      setSelectedId(data.issue.id);
      setCustomTopic("");
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 print:bg-white pb-10 print:pb-0">
      <header className="print:hidden sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2.5 space-y-2">
          {/* Top Row: Title + Issue Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block w-3 h-3 rounded-full bg-[#F4B700] shrink-0" />
              <span className="font-black text-slate-900 text-base sm:text-lg">
                이안이의 하루한장 신문
              </span>
            </div>
            <select
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="w-full sm:w-auto max-w-full text-xs sm:text-sm font-semibold border border-slate-300 rounded-lg px-2.5 py-1.5 bg-slate-50 truncate"
            >
              {issues.map((it) => (
                <option key={it.id} value={it.id}>
                  {it.issueNo} · {it.date} — {it.headline}
                </option>
              ))}
            </select>
          </div>

          {/* Bottom Row: Controls */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 border border-slate-300 rounded-lg px-2 py-1.5 bg-white">
              <Calendar className="w-4 h-4 text-slate-500 shrink-0" />
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="text-xs sm:text-sm outline-none w-full min-w-0"
              />
            </div>
            <input
              type="text"
              placeholder="주제 입력 (자동)"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              className="text-xs sm:text-sm border border-slate-300 rounded-lg px-2.5 py-1.5 sm:flex-1 sm:min-w-[160px] outline-none focus:border-amber-500"
            />
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="inline-flex items-center justify-center gap-1.5 bg-[#63B74B] hover:bg-green-600 disabled:opacity-60 text-white text-xs sm:text-sm font-bold px-3 py-2 sm:py-1.5 rounded-lg transition"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              새 신문 만들기
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold px-3 py-2 sm:py-1.5 rounded-lg transition"
            >
              <Printer className="w-4 h-4" />
              A4 2쪽 인쇄 / PDF
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="max-w-5xl mx-auto px-3 sm:px-4 pb-2 text-xs font-semibold text-red-600 break-keep">
            {errorMsg}
          </div>
        )}
      </header>

      <main className="pt-4 md:pt-6 print:pt-0">
        <NewspaperView issue={currentIssue} />
      </main>
    </div>
  );
}
