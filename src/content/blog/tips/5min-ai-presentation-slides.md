---
difficulty_level: 4
primary_audience: "educator"
audiences: ["educator","physician","researcher"]
learning_goals: ["apply"]
freshness_type: "version_dependent"
practice_type: "prompt"
prerequisites: ["blog:aerini/ai-slide-design"]
classification_status: "needs_review"
title: "5분 안에: 학술 발표 슬라이드 개요 AI로 만들기"
date: 2026-03-29
category: tips
subcategory: 5분실전
tags: ["학술발표", "슬라이드", "증례발표", "AI활용", "5분팁"]
description: "논문이나 증례를 AI에 입력해서 발표 슬라이드 아웃라인을 5분 만에 생성하는 실전 가이드."
thumbnail: ""
draft: false
---

## 한줄 요약

논문 초록이나 증례 요약을 AI에 붙여넣으면 학술 발표용 슬라이드 아웃라인을 5분 안에 생성할 수 있고, Gamma.app에 연동하면 실제 슬라이드 초안까지 자동으로 만들어진다.

---

## 왜 이 워크플로우가 필요한가

레지던트 증례 발표, 학회 구두 발표, CME 강의 자료 준비에는 통상 2-5시간이 소요된다. 슬라이드 구성(아웃라인)을 잡는 데만 30-60분을 쓰는 경우가 많다. AI로 아웃라인을 먼저 생성하면 구성에 쓰는 시간을 5분으로 단축하고, 내용 채우기에 집중할 수 있다.

---

## 실제 프롬프트 — 증례 발표 아웃라인

```
다음 증례를 바탕으로 10분짜리 학술 증례 발표용 슬라이드 아웃라인을 만들어줘.
각 슬라이드에 제목, 포함할 내용 요점(bullet point 3개 이내), 예상 소요 시간을 적어줘.

[증례]
환자: 67세 남성
주소: 3일간의 발열(38.5°C), 기침, 호흡곤란
과거력: 제2형 당뇨(HbA1c 9.2%), 고혈압(amlodipine 5mg)
검사 소견:
- WBC 15,200/μL, CRP 18.4 mg/dL, Procalcitonin 4.2 ng/mL
- 흉부 X-ray: 우하엽 경화 소견
- 혈액 배양: 양성 대기 중
임상 경과: 지역사회 획득 폐렴 진단, pip/tazo 시작 후 48시간 내 호전.
혈액 배양 결과: Streptococcus pneumoniae

발표 형식: 대학병원 내과 컨퍼런스, 청중은 전공의 및 전문의
총 슬라이드 수: 10-12장
```

---

## AI 출력 예시 — 슬라이드 아웃라인

위 프롬프트를 Claude 3.5 Sonnet에 입력했을 때의 출력:

| 슬라이드 | 제목 | 핵심 내용 | 시간 |
|---|---|---|---|
| 1 | 증례 개요 | 67세 남성, 3일 발열·기침·호흡곤란, 주소 요약 | 0.5분 |
| 2 | 현병력 | 증상 발현 경과, 동반 증상, 응급실 내원 경위 | 1분 |
| 3 | 과거력·복용 약물 | DM2 (HbA1c 9.2%), HTN, 현재 약물 목록 | 0.5분 |
| 4 | 신체검진 소견 | 활력징후, 폐음 소견, 산소포화도 | 1분 |
| 5 | 검사 결과 | CBC, CRP, PCT, 흉부 X-ray 이미지 | 1.5분 |
| 6 | 감별 진단 | CAP vs HAP, 폐결핵 감별, 비정형 폐렴 | 1분 |
| 7 | 치료 계획 | 항생제 선택 근거 (pip/tazo), 경험적 치료 원칙 | 1.5분 |
| 8 | 임상 경과 | 48시간 내 호전 지표, 체온·WBC 추이 그래프 | 1분 |
| 9 | 최종 진단 | S. pneumoniae 균혈증 동반 CAP | 0.5분 |
| 10 | 고찰 | 당뇨 환자 폐렴의 특수성, 폐구균 백신 권고 | 1.5분 |
| 11 | 결론 및 시사점 | 3가지 take-home message | 0.5분 |

총 10분 발표 구성 완성

---

## Gamma.app 연동 — 실제 슬라이드 자동 생성

Gamma.app은 텍스트 아웃라인을 실제 슬라이드로 변환해주는 AI 프레젠테이션 도구다.

사용 방법:

1. gamma.app 접속 후 Google 계정으로 로그인
2. "New" → "Generate" 선택
3. AI가 생성한 슬라이드 아웃라인 전체를 붙여넣기
4. 테마 선택 (의학 발표에는 "Professional" 또는 "Minimal" 추천)
5. "Generate" 클릭 → 약 30초 후 슬라이드 초안 완성

생성된 슬라이드에서 이미지, 표, 그래프는 직접 수정하고 실제 데이터로 교체해야 한다.

---

## Beautiful.ai 활용법

Beautiful.ai는 Gamma.app보다 템플릿이 정교하고 의학 논문 발표에 적합한 레이아웃을 제공한다.

Beautiful.ai 사용 팁:
- "Smart Slide" 기능으로 AI가 내용에 맞는 레이아웃 자동 선택
- 비교 데이터(Before/After, 치료군 vs 대조군)에는 자동 차트 생성 기능 활용
- 기관 로고 및 색상 코드 등록으로 매번 동일한 브랜드 디자인 유지

---

## 학회 구두 발표용 프롬프트 (다른 형식)

```
다음 논문을 15분 학회 구두 발표 슬라이드로 구성해줘.
IMRAD 구조(Introduction-Methods-Results-Discussion)를 기반으로
각 섹션별 슬라이드 수와 핵심 메시지를 제안해줘.

[논문 정보]
제목: Effect of AI-assisted triage on emergency department wait times
저널: Annals of Emergency Medicine, 2025
주요 결과: AI 트리아지 도입 후 중증 환자 대기 시간 23% 단축,
오분류율 8.1% → 3.4% 감소

총 슬라이드 수: 15장 이내
청중: 응급의학과 전문의 및 전공의
```

---

## 주의사항

- AI가 생성한 아웃라인은 출발점일 뿐 — 학문적 내용의 정확성은 발표자가 책임
- 환자 사진, 영상 이미지 등 식별 가능한 정보는 AI에 입력하지 않음
- Gamma.app의 무료 플랜은 AI 생성 슬라이드에 워터마크가 포함됨
- 학회 제출 슬라이드는 기관 PowerPoint 템플릿으로 최종 변환 필요

---

## 핵심 정리

- 증례 요약 또는 논문 초록을 AI에 입력하면 10-15분 발표 아웃라인을 5분 안에 생성
- Claude 3.5 Sonnet 또는 ChatGPT-4o 모두 사용 가능 — 슬라이드 수와 청중 정보를 명시할수록 품질 향상
- Gamma.app에 아웃라인을 붙여넣으면 실제 슬라이드 초안까지 30초 안에 자동 생성
- 생성된 아웃라인은 출발점 — 임상 데이터, 이미지, 인용 문헌은 직접 추가 필요
- 환자 식별 정보(사진, 영상)는 외부 AI에 절대 입력하지 않음

## 관련 글

- [5분 안에: 의료 AI 최신 뉴스 자동 구독 설정](/blog/tips/5min-ai-news-subscription/)
- [GPT-4o의 의료 성능: 2026년 최신 벤치마크 정리](/blog/ai-news/openai-gpt4-medical/)
