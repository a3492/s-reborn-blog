---
difficulty_level: 5
primary_audience: "physician"
audiences: ["physician","researcher","medical_staff"]
learning_goals: ["apply","verify"]
freshness_type: "evergreen"
practice_type: "prompt"
prerequisites: ["blog:aerini/what-is-prompt"]
classification_status: "needs_review"
title: "내 환자에게 맞는 임상시험, AI로 찾기"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [임상시험, ClinicalTrials, 환자연계, beginner-friendly]
reading-time: 4
description: "임상시험 검색부터 적합성 판단까지 AI를 활용하는 실전 가이드"
draft: false
---

## 표준 치료가 없을 때, 임상시험이 옵션이 됩니다

재발 암 환자, 희귀 질환 환자에게 "임상시험 참여를 고려해볼 수 있다"는 말은 중요한 정보입니다. 하지만 수백 개의 임상시험을 일일이 검색하기는 어렵습니다.

---

## 1단계: AI로 검색 전략 잡기

```
프롬프트 예시:
"다음 환자에게 적합한 임상시험을 ClinicalTrials.gov에서
찾으려고 한다. 검색에 사용할 키워드와
필터 조건을 제안해줘.

환자:
- 55세 여성, 비소세포폐암 3기
- EGFR mutation 양성, 1차 TKI 내성 획득
- ECOG 1, 간 전이 없음"
```

---

## 2단계: ClinicalTrials.gov에서 직접 확인

AI의 제안을 바탕으로 ClinicalTrials.gov에서 직접 검색하세요. AI가 임상시험 번호를 직접 제시하는 경우, 반드시 원본에서 재확인해야 합니다.

✅ 필터 활용: 국가(South Korea), 모집 중(Recruiting), 연령대
✅ 포함/배제 기준(Eligibility Criteria)을 꼼꼼히 읽기

---

## 3단계: AI로 적합성 1차 판단

```
이 임상시험의 포함 기준과 배제 기준을 붙여넣을게.
위 환자에게 해당되는 기준과 충족 여부를 정리해줘.

[Eligibility Criteria 붙여넣기]
```

⚠️ 최종 등록 적합성 판단은 해당 임상시험 연구팀이 합니다. AI 판단만으로 참여 여부를 결정하지 마세요.

---

## 더 알고 싶다면

- [AI로 문헌 검토하기](/blog/aerini/ai-literature-review)
- [연구 계획서 아이디어, AI와 함께 브레인스토밍](/blog/aerini/ai-research-proposal)
- [AI가 절대 못하는 게 뭔가요?](/blog/aerini/faq-ai-limitations)
