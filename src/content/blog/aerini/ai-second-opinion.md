---
difficulty_level: 5
primary_audience: "physician"
audiences: ["physician","medical_staff","learner"]
learning_goals: ["apply","verify"]
freshness_type: "evergreen"
practice_type: "prompt"
prerequisites: ["blog:aerini/what-is-prompt"]
classification_status: "needs_review"
title: "AI로 내 진단에 반론 구하기 — 세컨드 오피니언"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [감별진단, 확증편향, 세컨드오피니언, beginner-friendly]
reading-time: 4
description: "AI를 '반론자'로 활용해 확증 편향을 방지하는 실전 방법"
draft: false
---

## 의사도 확증 편향에 빠집니다

첫인상으로 진단을 잡으면, 그 이후 정보를 모두 그 방향으로 해석합니다. 이를 확증 편향이라고 합니다. 마치 망치를 들면 모든 게 못처럼 보이는 것처럼, 진단도 한 번 잡히면 벗어나기 어렵습니다.

---

## AI를 반박자로 쓰세요

AI에게 "맞아"를 구하지 마세요. "틀렸어"를 구하세요. 이 한 가지 방향 전환이 진단의 질을 올립니다.

```
프롬프트 예시:
"나는 이 환자를 폐렴으로 진단했다.
이 진단에 반박하는 근거와
내가 놓쳤을 수 있는 감별 진단 3가지를 알려줘.

환자 정보:
- 60대 남성, 발열 3일, 기침, WBC 12,000
- 흉부 X-ray: 우하엽 음영
- 항생제 72시간째 반응 없음"
```

---

## 이 방법이 특히 유용한 상황

✅ 치료에 반응이 없을 때
✅ 전형적이지 않은 경과일 때
✅ 여러 과에 걸친 복합 증상일 때
✅ 레지던트가 어텐딩에게 발표 전 준비할 때

---

## 주의: AI의 반박도 검증이 필요합니다

⚠️ AI가 제안한 감별 진단이 모두 맞는 건 아닙니다. 환각이 섞일 수 있습니다. AI의 반박을 시작점으로 삼고, 실제 근거로 확인하세요.

---

## 더 알고 싶다면

- [AI로 감별 진단 목록 만들기](/blog/aerini/ai-differential-diagnosis)
- [AI 환각(hallucination)이란 무엇인가요?](/blog/aerini/what-is-hallucination)
- [AI를 너무 많이 쓰면 의사 실력이 떨어질까요?](/blog/aerini/faq-ai-fatigue)
