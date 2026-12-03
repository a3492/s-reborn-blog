---
difficulty_level: 5
primary_audience: "physician"
audiences: ["physician","medical_staff","learner"]
learning_goals: ["apply","verify"]
freshness_type: "evergreen"
practice_type: "prompt"
prerequisites: ["blog:aerini/what-is-prompt"]
classification_status: "needs_review"
title: "AI로 진료 가이드라인 10분 만에 정리하기"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [ai, guideline, beginner-friendly, howto, 실전팁, 가이드라인]
reading-time: 5
description: "100페이지 가이드라인에서 핵심만 뽑기 — AI와 함께하는 가이드라인 공부법"
draft: false
---

## 한줄 요약

가이드라인 PDF를 AI에 붙여넣고 질문하면,
임상에서 바로 쓸 수 있는 핵심 요약이 10분 만에 완성됩니다.

---

## 당신의 상황

🎯 대한고혈압학회에서 새 가이드라인을 발표했어요.

PDF가 80페이지.
다 읽을 시간은 없고, 뭐가 바뀌었는지는 알아야 합니다.

💡 AI를 쓰면 핵심만 10분 만에 파악할 수 있어요.

---

## 이렇게 하면 됩니다

### Step 1: 가이드라인 텍스트 복사

PDF 열기 → 해당 섹션 Ctrl+A → Ctrl+C

또는:
- 요약본(Summary) 섹션만 복사해도 충분
- 주요 권고 사항(Recommendations) 항목만 골라도 됨

### Step 2: 프롬프트 입력

```
당신은 내과 전문의입니다.
아래 가이드라인에서 임상에서 바로 써야 할
핵심 변경 사항과 권고 사항을 정리해줘.

형식:
- 치료 시작 기준 (있으면)
- 목표 수치 (있으면)
- 1차 약제 선택
- 특수 상황별 고려 사항 (당뇨, 신기능, 고령 등)
- 이전 가이드라인과 달라진 점 (있으면)

[가이드라인 내용 붙여넣기]
```

### Step 3: 전공별 추가 질문

```
이 가이드라인에서 [내 전공] 의사가
가장 먼저 알아야 할 내용 3가지만 뽑아줘.
```

---

## 더 잘 쓰는 팁

### 💡 팁 1: 나 vs 가이드라인 비교

```
내가 현재 하는 방식이 이 가이드라인에 맞는지 봐줘.

내 현재 방식:
- 고혈압 1기: 생활 습관 개선 3개월 후 약 시작
- 목표 혈압: 130/80 이하

가이드라인에서 이 부분이 어떻게 되어 있나요?
다른 부분이 있으면 구체적으로 알려줘.
```

### 💡 팁 2: 케이스 시뮬레이션

```
이 가이드라인을 기준으로 다음 케이스에서
어떻게 해야 하는지 알려줘.

케이스: 65세 남성, 당뇨 동반, 혈압 150/95,
현재 ACE inhibitor 복용 중, 혈청 크레아티닌 1.4
```

### 💡 팁 3: 레지던트 교육용 요약

```
이 가이드라인의 핵심을 레지던트에게
5분 만에 설명하는 요약 노트를 만들어줘.
핵심 알고리즘 포함.
```

---

## 실수하기 쉬운 부분

⚠️ 실수 1: AI 요약만 보고 원문 안 보기
AI가 중요한 내용을 빠뜨릴 수 있어요.
중요한 의사 결정은 원문을 직접 보세요.

⚠️ 실수 2: 번역 AI 요약의 오류
번역 과정에서 의미가 달라질 수 있어요.
특히 수치나 권고 등급은 원문과 대조하세요.

⚠️ 실수 3: 오래된 가이드라인 혼동
AI가 최신 가이드라인과 이전 가이드라인을
혼동할 수 있어요. 연도를 명시해서 물어보세요.

---

## 권장하는 가이드라인 소스

한국:
- 대한의학회 진료지침 포털 (www.guideline.or.kr)
- 각 전문 학회 공식 사이트

국제:
- ESC, AHA, ADA 공식 가이드라인 PDF
- NICE 가이드라인 (영국)
- UpToDate (유료, 가장 최신)

---

## 더 나아가기

👉 [Claude로 의학 논문 5분만에 요약하기](/blog/aerini/claude-paper-summary/)
👉 [AI 환각 걸러내는 법](/blog/aerini/how-to-detect-hallucination/)
👉 [프롬프트 한 줄로 결과 향상시키기](/blog/aerini/better-prompts/)

👉 [모든 애린이 글 보기](/blog/?category=aerini)
