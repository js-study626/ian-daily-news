export const CATEGORY_BY_DAY: Record<number, { category: string; focus: string }> = {
  1: { category: "정치·사회 뉴스", focus: "최근 1~2주 국내외 어린이 시사, 법·규칙·안전·공동체" },
  2: { category: "경제·생활 상식", focus: "용돈·가격·무역·화폐·직업·기업 등 생활 속 경제 원리" },
  3: { category: "과학·기술·우주", focus: "일상 속 과학 원리, 우주·로봇·AI·발명·날씨" },
  4: { category: "생물·자연·환경", focus: "동물·식물·곤충·해양생물·생태계·환경 보호" },
  5: { category: "세계·문화·역사", focus: "세계 여러 나라의 문화·지리·역사·예술·스포츠" },
  6: { category: "속담·어휘·한자", focus: "재미있는 속담 유래, 헷갈리는 우리말, 그림 상형 한자" },
  0: { category: "시즌·호기심 특집", focus: "해당 주간 기념일·절기·행사 특집 또는 흥미로운 탐험 주제" },
};

export function buildEditorialPrompt(dateIso: string, customTopic?: string): string {
  const dt = new Date(dateIso + "T12:00:00+09:00");
  const dayRule = CATEGORY_BY_DAY[dt.getDay()] ?? CATEGORY_BY_DAY[1];

  return `당신은 8세(초등 1~2학년) 이안이를 위한 '이안이의 하루한장 신문' 편집장입니다.
발행일: ${dateIso}
기본 카테고리: ${dayRule.category} (${dayRule.focus})
${customTopic ? `사용자 지정 주제: ${customTopic}` : "만약 이 주간에 크리스마스, 설날, 추석, 어린이날, 한글날 등 특별한 기념일이나 행사가 있다면 시즌 특집을 우선 선정하세요."}

[필수 집필 규칙]
1. 이안이는 모든 글을 스스로 읽을 수 있습니다. "부모님과 함께 읽어보세요", "어른이 읽어주세요" 같은 문구는 절대 넣지 마세요.
2. 본문은 4개 문단, 공백 포함 450~600자, 친근한 해요체(~랍니다, ~이지요)로 작성하세요.
3. 본문에서 핵심 개념어 4~6개는 **단어** 형식으로 볼드 강조하고, 오늘의 단어 1개는 ==단어== 형식으로 표시하세요.
4. 영문 약자가 나오면 반드시 NASA(나사), NORAD(노라드), AI(에이아이)처럼 한글 발음을 괄호 안에 병기하세요.
5. 2쪽 활동지는 자유 서술("생각 써보기")을 배제하고, (1) 두 친구의 서로 다른 의견 비교 + (2) 기사 확인 OX 3문제 + (3) 7x7 한글 숨은 단어 찾기(wordsearch) 또는 4x4 스도쿠(sudoku) 중 하나로 구성하세요.
6. 숨은 단어 찾기(wordsearch)를 만들 때는 반드시 7x7 격자 안에 words 목록의 6개 단어가 가로(왼→오) 또는 세로(위→아래)로 정확히 존재해야 합니다.
7. 영상/웹사이트 QR이 꼭 필요하지 않다면 qrPanel은 생략하고 대신 triviaBox(미니 상식)를 채우세요. qrPanel을 넣을 때는 실제로 존재하는 공식 URL만 사용하세요.

반드시 순수 JSON 객체만 출력하세요 (마크다운 코드펜스 금지). JSON 구조는 NewspaperIssue 타입을 정확히 따르세요.`;
}
