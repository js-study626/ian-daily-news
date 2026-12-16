"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { NewspaperIssue } from "@/types/newspaper";
import { ChickMascot } from "./ChickMascot";

function renderRichText(text: string): React.ReactNode {
  const tokens = text.split(/(==[^=]+==|\*\*[^*]+\*\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith("==") && tok.endsWith("==")) {
      return (
        <span
          key={i}
          className="font-black text-green-700 border-b-2 border-green-300 pb-0.5"
        >
          {tok.slice(2, -2)}
        </span>
      );
    }
    if (tok.startsWith("**") && tok.endsWith("**")) {
      return (
        <strong key={i} className="font-black text-slate-900">
          {tok.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{tok}</React.Fragment>;
  });
}

export function NewspaperView({ issue }: { issue: NewspaperIssue }) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    if (issue.qrPanel?.url) {
      QRCode.toDataURL(issue.qrPanel.url, { width: 220, margin: 2 })
        .then((url) => {
          if (active) setQrDataUrl(url);
        })
        .catch(() => {
          if (active) setQrDataUrl("");
        });
    } else {
      setQrDataUrl("");
    }
    return () => {
      active = false;
    };
  }, [issue.qrPanel?.url]);

  return (
    <div className="mx-auto max-w-[210mm] space-y-8 print:space-y-0 print:max-w-none">
      {/* ===================== 1쪽: 앞면 기사 ===================== */}
      <section className="newspaper-page bg-white shadow-lg print:shadow-none px-[13mm] py-[11mm] min-h-[297mm] print:min-h-0 flex flex-col justify-between break-after-page">
        <div>
          {/* Top Meta */}
          <div className="flex items-end justify-between mb-1.5 px-0.5">
            <div className="text-[10.5pt] font-extrabold text-amber-600">
              {issue.issueNo} {issue.category} &nbsp;|&nbsp; {issue.date}
            </div>
            <div className="text-[9.5pt] font-semibold text-gray-400">
              세상 이야기가 궁금한 이안이의 하루한장
            </div>
          </div>

          {/* Mustard Gold Masthead Banner */}
          <div className="flex items-center gap-3.5 bg-[#F4B700] border-b-4 border-[#E0A300] px-4 py-2.5 mb-3.5">
            <ChickMascot size={52} />
            <h1 className="text-[26pt] font-black text-white leading-tight tracking-tight">
              이안이의 하루한장 신문
            </h1>
          </div>

          {/* Hero + Stacked Ribbon Headline + Today's Word */}
          <div className="grid grid-cols-[1.85fr_1fr] gap-4 items-stretch mb-4">
            <div>
              <div className="relative w-full h-[235px] overflow-hidden bg-slate-900">
                {issue.heroImageUrl ? (
                  <img
                    src={issue.heroImageUrl}
                    alt={issue.headline}
                    className="w-full h-full object-cover block"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950" />
                )}
                <div className="absolute left-3 bottom-3.5 flex flex-col items-start gap-1.5 max-w-[94%]">
                  <div className="bg-white text-gray-900 text-[15.5pt] font-black leading-tight px-2.5 py-1 shadow">
                    {issue.subhead}
                  </div>
                  <div className="bg-gray-900 text-white text-[19.5pt] font-black leading-tight px-3 py-1.5 shadow">
                    {issue.headline}
                  </div>
                </div>
              </div>
              <div className="text-[8.8pt] text-gray-500 mt-1">
                {issue.heroCaption}
              </div>
            </div>

            {/* Today's Word Sidebar (Unboxed, Classic Green Badge) */}
            <div className="flex flex-col pt-0.5">
              <div className="flex items-center gap-2 bg-[#63B74B] rounded-2xl px-3 py-2.5 mb-3">
                <ChickMascot size={36} />
                <div>
                  <div className="text-[8.8pt] font-bold text-green-50 leading-tight">
                    똑똑해지는 시간
                  </div>
                  <div className="text-[15pt] font-black text-gray-900 leading-tight">
                    오늘의 단어
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[15pt] font-black text-gray-900 mb-1.5">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-gray-700 text-[11pt]">
                  ~
                </span>
                <span>{issue.wordOfDay.word}</span>
              </div>
              <p className="text-[10.6pt] leading-relaxed text-gray-800 mb-2 break-keep">
                {issue.wordOfDay.definition}
              </p>
              <p className="text-[9.8pt] leading-relaxed text-gray-600 border-l-[3px] border-[#63B74B] pl-2 break-keep">
                {issue.wordOfDay.example}
              </p>
            </div>
          </div>

          {/* Open 2-Column Editorial Article Body */}
          <div className="columns-2 gap-6 [column-rule:1px_solid_#e5e7eb] px-0.5 pb-2 mb-3">
            {issue.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-[11.6pt] leading-[1.7] text-justify break-keep text-gray-900 mb-2.5"
              >
                {renderRichText(p)}
              </p>
            ))}
            <div className="[column-span:all] text-right text-[8.8pt] text-gray-500 mt-1">
              {issue.sourceNote}
            </div>
          </div>
        </div>

        {/* Bottom Solo Mission + Optional QR or Mini Trivia */}
        <div>
          <div className="grid grid-cols-[1fr_1.25fr] gap-4 border-t-2 border-[#F4B700] pt-3 mb-2 items-center">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <ChickMascot size={36} />
                <div>
                  <div className="text-[8.8pt] font-extrabold text-amber-600 leading-tight">
                    스스로 읽고 정리하는 시간
                  </div>
                  <div className="text-[13pt] font-black text-gray-900 leading-tight">
                    혼자 해보자
                  </div>
                </div>
              </div>
              <ol className="list-decimal pl-5 text-[10.3pt] leading-relaxed text-gray-800 space-y-1">
                {issue.soloMissions.map((m, idx) => (
                  <li key={idx}>{renderRichText(m)}</li>
                ))}
              </ol>
            </div>

            {issue.qrPanel ? (
              <div className="flex items-center justify-between gap-3 bg-gray-50 border-l-4 border-[#63B74B] px-3 py-2.5 rounded-r-xl">
                <div className="flex-1">
                  <div className="text-[10.8pt] font-black text-green-700 mb-1">
                    {issue.qrPanel.title}
                  </div>
                  <p className="text-[9.6pt] leading-snug text-gray-700 mb-1 break-keep">
                    {renderRichText(issue.qrPanel.description)}
                  </p>
                  <a
                    href={issue.qrPanel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[9.2pt] font-extrabold text-green-700 underline"
                  >
                    {issue.qrPanel.displayUrl}
                  </a>
                </div>
                {qrDataUrl && (
                  <a
                    href={issue.qrPanel.url}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 bg-white border border-gray-300 rounded-lg p-1 block"
                  >
                    <img
                      src={qrDataUrl}
                      alt="QR 코드"
                      className="w-[84px] h-[84px] block"
                    />
                  </a>
                )}
              </div>
            ) : issue.triviaBox ? (
              <div className="bg-gray-50 border-l-4 border-[#63B74B] px-3.5 py-2.5 rounded-r-xl">
                <div className="text-[10.8pt] font-black text-green-700 mb-1">
                  {issue.triviaBox.title}
                </div>
                <p className="text-[10pt] leading-relaxed text-gray-700 break-keep">
                  {renderRichText(issue.triviaBox.text)}
                </p>
              </div>
            ) : null}
          </div>

          <div className="text-right text-[9pt] text-gray-500 border-t border-dashed border-gray-300 pt-1.5">
            {issue.prevAnswerNote ?? "뒷면(2쪽)에서 생각 넓히기 활동과 퍼즐에 도전해 봐요!"}
          </div>
        </div>
      </section>

      {/* ===================== 2쪽: 뒷면 활동지 ===================== */}
      <section className="newspaper-page bg-white shadow-lg print:shadow-none px-[13mm] py-[11mm] min-h-[297mm] print:min-h-0 flex flex-col justify-between">
        <div>
          {/* Double Gold Header */}
          <div className="flex items-end justify-between pb-1.5 border-b-[3px] border-[#F4B700] mb-0.5">
            <div className="text-[10.5pt] font-extrabold text-amber-600">
              {issue.issueNo} {issue.category} &nbsp;|&nbsp; {issue.date}
            </div>
            <div className="text-[13pt] font-extrabold text-[#F4B700]">
              Ian&apos;s Daily Times <span className="font-black ml-1">|||</span>
            </div>
          </div>
          <div className="h-[1.5px] bg-[#F4B700] mb-4" />

          {/* Activity 1: Opinions + OX Game */}
          <div className="mb-5">
            <div className="flex items-center gap-2.5 mb-2.5">
              <ChickMascot size={42} />
              <div>
                <div className="inline-flex text-[9pt] font-extrabold mb-1">
                  <span className="bg-[#F4B700] text-white px-2 py-0.5">
                    다른 사람 의견 듣고 생각 넓히기
                  </span>
                  <span className="bg-[#63B74B] text-white px-2 py-0.5">
                    독해 OX 게임
                  </span>
                </div>
                <h2 className="text-[15.5pt] font-black text-gray-900 leading-tight">
                  {issue.opinionActivity.heading}
                </h2>
              </div>
            </div>

            <div className="bg-[#F6F7F8] border-[2.2px] border-dotted border-[#B8BEC6] rounded-2xl p-3.5">
              <div className="grid grid-cols-2 gap-3 mb-3">
                {issue.opinionActivity.opinions.map((op, i) => (
                  <div
                    key={i}
                    className="bg-white border border-gray-300 rounded-xl p-3 flex flex-col justify-between"
                  >
                    <div>
                      <div
                        className={`text-[10.5pt] font-black mb-1 ${
                          i === 0 ? "text-amber-600" : "text-green-700"
                        }`}
                      >
                        {op.name}
                      </div>
                      <p className="text-[10.3pt] leading-relaxed text-gray-800 mb-2.5 break-keep">
                        &ldquo;{op.quote}&rdquo;
                      </p>
                    </div>
                    <div className="bg-gray-50 border border-gray-400 rounded-lg py-1.5 text-center text-[10.2pt] font-extrabold text-gray-900">
                      ○ {op.name.replace("의 생각", "")} 생각에 공감해요!
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white border border-gray-300 rounded-xl px-3.5 py-2.5">
                <div className="text-[10.5pt] font-black text-gray-900 mb-1.5">
                  기사 내용 확인 OX 게임! 맞으면 O, 틀리면 X에 동그라미 쳐 봐요.
                </div>
                {issue.oxQuiz.map((q, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-1.5 border-b border-dashed border-gray-200 last:border-none text-[10.2pt] text-gray-800"
                  >
                    <span>
                      {idx === 0 ? "①" : idx === 1 ? "②" : "③"}{" "}
                      {renderRichText(q.statement)}
                    </span>
                    <span className="shrink-0 ml-3 font-black bg-amber-100 text-gray-900 px-3 py-0.5 rounded-full">
                      O &nbsp;/&nbsp; X
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Activity 2: Puzzle */}
          <div>
            <div className="flex items-center gap-2.5 mb-2.5">
              <ChickMascot size={42} />
              <div>
                <div className="inline-flex text-[9pt] font-extrabold mb-1">
                  <span className="bg-[#F4B700] text-white px-2 py-0.5">
                    문해력 쑥쑥 어휘 놀이
                  </span>
                  <span className="bg-[#63B74B] text-white px-2 py-0.5">
                    {issue.puzzle.type === "wordsearch" ? "숨은 단어 찾기" : "어린이 스도쿠"}
                  </span>
                </div>
                <h2 className="text-[15.5pt] font-black text-gray-900 leading-tight">
                  {issue.puzzle.title}
                </h2>
              </div>
            </div>

            <div className="bg-[#F6F7F8] border-[2.2px] border-dotted border-[#B8BEC6] rounded-2xl p-3.5">
              {issue.puzzle.type === "wordsearch" ? (
                <div className="grid grid-cols-[1.25fr_0.85fr] gap-4 items-center">
                  <table className="mx-auto border-collapse border-2 border-slate-600 bg-white">
                    <tbody>
                      {issue.puzzle.grid.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((ch, cIdx) => (
                            <td
                              key={cIdx}
                              className="w-10 h-10 text-center align-middle text-[14pt] font-extrabold text-gray-800 border border-slate-300"
                            >
                              {ch}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="bg-white border border-gray-300 rounded-xl p-3.5">
                    <div className="text-[10.8pt] font-black text-green-700 mb-2">
                      찾아야 할 단어 (가로 · 세로)
                    </div>
                    {issue.puzzle.words.map((w, i) => (
                      <div
                        key={i}
                        className="text-[10.8pt] font-extrabold text-gray-800 py-1 border-b border-dashed border-gray-200 last:border-none"
                      >
                        □ &nbsp;{w}
                      </div>
                    ))}
                    <div className="mt-2 text-[9.2pt] text-gray-500 leading-snug">
                      {issue.puzzle.hint}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <table className="border-collapse border-2 border-slate-800 bg-white">
                    <tbody>
                      {issue.puzzle.grid.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((val, cIdx) => (
                            <td
                              key={cIdx}
                              className={`w-12 h-12 text-center align-middle text-[16pt] font-extrabold border border-slate-400 ${
                                val > 0 ? "bg-amber-50 text-slate-900" : "bg-white"
                              }`}
                            >
                              {val > 0 ? val : ""}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="mt-2.5 text-[9.8pt] text-gray-600">{issue.puzzle.hint}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="text-right text-[9pt] text-gray-500 mt-2">
          ▲ OX 게임 정답은 다음 호 신문 1쪽 아래에 공개돼요!
        </div>
      </section>
    </div>
  );
}
