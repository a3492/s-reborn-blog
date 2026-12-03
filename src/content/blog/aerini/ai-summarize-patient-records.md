---
difficulty_level: 4
primary_audience: "physician"
audiences: ["physician","medical_staff","learner"]
learning_goals: ["apply"]
freshness_type: "evergreen"
practice_type: "prompt"
prerequisites: ["blog:aerini/what-is-prompt"]
classification_status: "needs_review"
title: "장기 입원 환자 기록, AI로 5분 만에 요약하기"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [EMR, 환자기록, 요약, beginner-friendly]
reading-time: 4
description: "수십 페이지 입원 기록을 AI로 빠르게 요약하는 실전 방법"
draft: false
---

## 30페이지 기록을 읽는 데 얼마나 걸리나요?

장기 입원 환자의 EMR은 수십 페이지에 달합니다. 인수인계 전에 처음부터 다 읽는 건 불가능에 가깝습니다. AI는 이 문제를 해결해줍니다.

---

## 비식별화 먼저, 붙여넣기는 나중에

환자 이름, 생년월일, 등록번호는 모두 제거하세요. 마치 민감한 서류를 복사하기 전에 개인 정보 부분을 가리는 것처럼, 먼저 익명화합니다.

익명화 후 붙여넣을 내용:
- 주요 병명·수술명
- 날짜별 검사 수치
- 투약 이력
- 특이 경과

---

## 프롬프트 예시

```
다음은 입원 환자의 경과 기록 요약입니다.
아래 항목 순서로 3~5문장씩 정리해주세요:
1. 입원 경위 및 초기 상태
2. 주요 치료 경과
3. 현재 상태 및 남은 과제

[비식별화된 기록 붙여넣기]
```

---

## 인수인계에 그대로 활용하기

AI가 만든 요약을 그대로 쓰지 말고, 직접 검토하며 수정하세요. 틀린 수치나 누락된 항목이 있을 수 있습니다. 최종 인수인계는 반드시 의사가 책임집니다.

✅ 시간 절약: 30분 → 5~7분
⚠️ 주의: 요약 누락 가능성 있으므로 핵심 수치는 원본 재확인

---

## 더 알고 싶다면

- [아침 회진 준비, AI로 10분 만에 끝내기](/blog/aerini/ai-morning-rounds)
- [퇴원 요약서, AI로 빠르게 쓰기](/blog/aerini/ai-discharge-summary)
- [AI에 환자 정보를 입력하면 개인정보 유출 아닌가요?](/blog/aerini/faq-ai-data-security)
