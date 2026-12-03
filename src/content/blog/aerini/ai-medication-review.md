---
difficulty_level: 5
primary_audience: "physician"
audiences: ["physician","medical_staff","learner"]
learning_goals: ["apply","verify"]
freshness_type: "evergreen"
practice_type: "prompt"
prerequisites: ["blog:aerini/what-is-prompt"]
classification_status: "needs_review"
title: "여러 약을 복용 중인 환자, AI로 전체 검토하기"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [다약제, 약물상호작용, 복약검토, beginner-friendly]
reading-time: 4
description: "다약제 복용 환자의 약물 목록을 AI로 빠르게 검토하는 방법"
draft: false
---

## 10가지 약을 동시에 머릿속으로 검토하기 어렵습니다

고령 환자 한 명이 10~15가지 약을 복용하는 경우는 흔합니다. 상호작용 조합은 수십 가지입니다. 이를 모두 암기하는 건 불가능에 가깝습니다. AI가 1차 스크리닝을 도와줄 수 있습니다.

---

## 프롬프트 예시

```
다음 약물 목록에서 주요 약물 상호작용,
중복 작용 가능성, 고령 환자 주의 약물을 정리해줘.
각 항목에 위험도(높음/중간/낮음)도 표시해줘.

복용 약물 목록:
- 아스피린 100mg
- 클로피도그렐 75mg
- 와파린 2mg
- 암로디핀 5mg
- 메트포르민 500mg x2
- 알로푸리놀 100mg
- 오메프라졸 20mg
[나머지 약물 추가]
```

---

## AI 검토 결과 활용 방법

✅ AI가 플래그한 항목을 전문 DB에서 교차 확인
✅ 환자에게 설명할 포인트 정리
✅ 처방 변경 전 검토 체크리스트로 활용

---

## 반드시 이 점을 지키세요

⚠️ AI는 Lexicomp, Micromedex를 대체하지 못합니다.
⚠️ 와파린·항응고제 같은 고위험 약물은 반드시 전문 DB로 최종 확인하세요.
⚠️ 약물 중단·변경 결정은 의사와 약사가 함께 해야 합니다.

---

## 더 알고 싶다면

- [AI로 약물 용량 계산하기](/blog/aerini/ai-drug-dosing)
- [AI로 약물 상호작용 확인하기](/blog/aerini/ai-drug-interaction-check)
- [의사 말고 간호사, 약사도 AI를 쓸 수 있나요?](/blog/aerini/faq-ai-for-nurses)
