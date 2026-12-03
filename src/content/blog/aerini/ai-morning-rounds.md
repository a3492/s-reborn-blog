---
difficulty_level: 4
primary_audience: "physician"
audiences: ["physician","medical_staff","learner"]
learning_goals: ["apply"]
freshness_type: "evergreen"
practice_type: "prompt"
prerequisites: ["blog:aerini/what-is-prompt"]
classification_status: "needs_review"
title: "아침 회진 준비, AI로 10분 만에 끝내기"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [회진, 아침준비, 입원환자, beginner-friendly]
reading-time: 4
description: "전날 밤 입원 환자를 AI로 빠르게 정리해 아침 회진을 준비하는 방법"
draft: false
---

## 아침 6시 30분, 회진은 7시입니다

30분 안에 10명의 환자를 파악해야 합니다. 야간 변화, 오늘 검사 결과, 발표 포인트까지. AI를 잘 쓰면 이 과정이 절반으로 줄어듭니다.

---

## 준비 순서

1단계: 어젯밤 변화 정리
전날 저녁부터 아침까지의 검사 수치, 활력 징후 변화, 특이 이벤트를 AI에 붙여넣고 요약을 요청합니다.

2단계: 오늘 확인할 사항 목록 만들기

```
프롬프트 예시:
"다음 환자들의 어제 저녁 경과를 보고
오늘 아침 회진에서 각 환자별로 확인해야 할
가장 중요한 사항 1~2개씩 정리해줘.

[비식별화된 경과 요약 붙여넣기]"
```

3단계: 회진 발표 요점 정리
어텐딩에게 발표할 한 줄 요약을 각 환자별로 미리 준비하세요.

---

## 시간 비교

| 방법 | 소요 시간 |
|------|---------|
| 기존 방식 (EMR 일일이 확인) | 25~35분 |
| AI 요약 활용 | 8~12분 |

---

## 한 가지 주의

✅ AI 요약을 읽은 후 반드시 원본 EMR에서 핵심 수치를 재확인하세요.
⚠️ AI가 수치를 잘못 읽거나 날짜를 혼동하는 경우가 있습니다.

마치 운전 전 내비게이션을 설정하되, 도로 표지판도 직접 확인하는 것처럼 병행하세요.

---

## 더 알고 싶다면

- [장기 입원 환자 기록, AI로 5분 만에 요약하기](/blog/aerini/ai-summarize-patient-records)
- [퇴원 요약서, AI로 빠르게 쓰기](/blog/aerini/ai-discharge-summary)
- [퇴원 환자 추적 관리, AI로 일정 계획 세우기](/blog/aerini/ai-patient-follow-up)
