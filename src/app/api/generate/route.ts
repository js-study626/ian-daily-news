import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { buildEditorialPrompt } from "@/lib/editorialPrompt";
import { NewspaperIssue } from "@/types/newspaper";

export const maxDuration = 60;

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY 환경변수가 설정되지 않았습니다 (.env.local 또는 Vercel 설정 확인)." },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const dateIso: string = body.date || new Date().toISOString().slice(0, 10);
    const customTopic: string | undefined = body.topic;
    const issueNo: string = body.issueNo || "NO.2";

    const ai = new GoogleGenAI({ apiKey });
    const prompt = buildEditorialPrompt(dateIso, customTopic);

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const rawText = (response.text || "").trim();
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json(
        { error: "AI 응답에서 JSON을 파싱하지 못했습니다." },
        { status: 500 }
      );
    }

    const parsed = JSON.parse(jsonMatch[0]) as Partial<NewspaperIssue>;
    const issue: NewspaperIssue = {
      id: `${dateIso}-${Date.now()}`,
      issueNo,
      date: parsed.date || dateIso,
      category: parsed.category || "오늘의 뉴스",
      subhead: parsed.subhead || "세상 속 신기한 이야기",
      headline: parsed.headline || "오늘의 어린이 뉴스",
      heroImageUrl: parsed.heroImageUrl || "",
      heroCaption: parsed.heroCaption || "오늘의 이야기",
      wordOfDay: parsed.wordOfDay || {
        word: "상식",
        definition: "사람들이 보통 알고 있어야 하는 기본 지식을 뜻해요.",
        example: "매일 신문을 읽으면 상식이 쑥쑥 자라나요.",
      },
      paragraphs: parsed.paragraphs || [],
      sourceNote: parsed.sourceNote || "참고: 실시간 웹 검색 기반 어린이 편집",
      soloMissions: parsed.soloMissions || [
        "기사 전체를 **스스로 끝까지 소리내어** 읽어 보세요.",
        "본문에서 **굵게 표시된 핵심 단어**에 밑줄을 그어 보세요.",
      ],
      qrPanel: parsed.qrPanel,
      triviaBox: parsed.triviaBox,
      opinionActivity: parsed.opinionActivity || {
        heading: "친구들의 생각을 읽고 공감하는 쪽에 동그라미 쳐 봐요!",
        opinions: [],
      },
      oxQuiz: parsed.oxQuiz || [],
      puzzle: parsed.puzzle || {
        type: "sudoku",
        title: "4×4 어린이 스도쿠에 도전해 봐요!",
        size: 4,
        grid: [
          [1, 0, 3, 0],
          [0, 4, 0, 2],
          [2, 0, 4, 0],
          [0, 3, 0, 1],
        ],
        hint: "가로·세로·2×2 네모 안에 1~4가 겹치지 않게 채워 보세요!",
      },
      prevAnswerNote: parsed.prevAnswerNote,
    };

    return NextResponse.json({ issue });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "생성 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
