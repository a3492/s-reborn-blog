---
difficulty_level: 4
primary_audience: "learner"
audiences: ["learner","researcher","physician"]
learning_goals: ["understand","compare"]
freshness_type: "evergreen"
practice_type: "reading"
prerequisites: ["blog:aerini/what-is-llm"]
classification_status: "needs_review"
title: "Fine-tuning이 뭐예요?"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [ai, fine-tuning, beginner-friendly, concept, 맞춤학습]
reading-time: 4
description: "AI를 우리 병원에 맞게 추가 학습시키는 방법 — 언제 필요하고 언제 필요 없는지 알아봅니다."
draft: false
---

## 한줄 요약

Fine-tuning(파인튜닝)은 이미 학습된 AI에 우리 분야의 자료로 추가 학습시켜
더 잘 맞는 AI로 만드는 방법입니다.

---

## 왜 알아야 할까?

🎯 이런 상황을 상상해보세요.

병원 행정팀이 "ChatGPT를 우리 병원 스타일에 맞게 쓸 수 없을까요?"라고 물어봅니다.

또는 "일반 AI가 우리 병원 의무기록 용어를 잘 못 알아들어서 답답해요."

💡 이런 문제를 Fine-tuning으로 해결할 수 있어요.

Fine-tuning을 이해하면:
- ✅ "AI를 맞춤형으로 만들려면 어떻게 하나요?" 대화를 이해할 수 있어요
- ✅ RAG와의 차이를 알 수 있어요
- ✅ 언제 Fine-tuning이 필요한지 판단할 수 있어요
- ✅ AI 도입 예산 논의에 참여할 수 있어요

---

## 이게 뭐예요?

### 정의
Fine-tuning은 이미 학습된 AI 모델에 특정 분야 데이터로 추가 학습을 시켜 그 분야에 더 특화되게 만드는 것입니다.

원래 AI가 광범위하게 학습된 "일반인"이라면,
Fine-tuning 후에는 특정 분야 "전문가"가 되는 거예요.

### 비유 1: 전공의 수련
의대를 졸업한 일반의가 있어요.
기본적인 의학 지식은 다 갖추고 있지만,
심장 수술을 못 해요.

심장외과 수련 4년을 거치면 심장 수술 전문의가 되죠.

Fine-tuning이 바로 이것 — 일반 AI를 특정 분야 전문 AI로 수련시키는 거예요.

### 비유 2: 병원 적응
새로 온 의사가 처음엔 우리 병원 용어나 양식에 어색하지만,
몇 달 적응하면 "우리 병원스럽게" 일하게 됩니다.

Fine-tuning도 그래요.
병원 자료로 추가 학습하면 우리 병원에 맞는 AI가 돼요.

---

## 예시를 들어볼게

### 예시 1: 일반 AI vs Fine-tuned AI

일반 ChatGPT에게:
"CABG 후 일반적인 퇴원 지침을 작성해줘."

ChatGPT: "관상동맥우회술 후 퇴원 시 다음을 지키세요..."
→ 일반적인 내용. 우리 병원 양식과 다를 수 있어요.

Fine-tuned AI에게 (우리 병원 자료로 학습됨):
"CABG 후 퇴원 지침을 작성해줘."

AI: "[○○병원 심장수술센터 퇴원 지침 양식]
[우리 병원에서 쓰는 투약명, 용량, 일정]
[우리 병원 외래 전화번호 포함]"
→ 우리 병원 스타일 그대로!

### 예시 2: 의료 용어 전문화
일반 AI는 병원마다 쓰는 은어나 약어를 모를 수 있어요.

Fine-tuning으로 우리 병원 의무기록 수천 건을 학습시키면
"R/O NSTEMI r/t HTN c DM"을 바로 이해하는 AI가 돼요.

---

## 의료에서는 이렇게 써요

### Fine-tuning이 유용한 상황

✅ 병원 특화 양식이 필요할 때
우리 병원만의 퇴원 요약서, 간호 기록지 스타일로 써야 할 때

✅ 특수 용어가 많을 때
희귀질환 전문 병원, 특정 수술 전문 센터처럼
일반적이지 않은 용어가 많을 때

✅ 반복적인 특정 작업이 있을 때
매일 똑같은 형식의 보고서를 수백 건 작성해야 할 때

### RAG vs Fine-tuning — 무엇을 선택할까?

| 상황 | 추천 |
|------|------|
| 최신 자료를 AI가 참고해야 할 때 | RAG |
| AI가 특정 스타일로 써야 할 때 | Fine-tuning |
| 우리 병원 프로토콜 검색이 필요할 때 | RAG |
| AI가 의료 전문 용어를 잘 못 이해할 때 | Fine-tuning |
| 비용이 부담될 때 | RAG (더 저렴) |

---

## 주의할 점 ⚠️

### 주의 1: Fine-tuning은 비싸요
데이터 준비, 학습 비용, 유지보수 비용이 들어요.
작은 병원은 RAG로도 충분한 경우가 많아요.

✅ 먼저 RAG를 시도해보고, 부족하면 Fine-tuning을 고려하세요.

### 주의 2: 학습 데이터 품질이 중요해요
잘못된 의료 기록으로 Fine-tuning 하면
잘못된 AI가 될 수 있어요.

✅ 검증된 양질의 데이터를 사용해야 해요.

### 주의 3: 개인정보 처리가 복잡해요
환자 데이터로 Fine-tuning 하려면
비식별화 처리 + IRB 승인이 필요할 수 있어요.

---

## 더 알고 싶다면

🔗 다음 읽으면 좋은 글
- [RAG가 뭐예요?](/blog/aerini/what-is-rag/) — Fine-tuning의 대안
- [LLM이 뭐예요?](/blog/aerini/what-is-llm/) — Fine-tuning의 기반 기술
- [AI 에이전트가 뭐예요?](/blog/aerini/what-is-ai-agent/) — 더 발전된 AI 활용

👉 [모든 애린이 글 보기](/blog/?category=aerini)
