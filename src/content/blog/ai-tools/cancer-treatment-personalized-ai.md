---
difficulty_level: 5
primary_audience: "physician"
audiences: ["physician","researcher","medical_staff"]
learning_goals: ["understand","compare"]
freshness_type: "version_dependent"
practice_type: "reading"
prerequisites: []
classification_status: "needs_review"
title: "암 치료 AI: 개인맞춤형 치료 계획"
date: "2026-03-29"
draft: false
category: "ai-tools-medical"

tags: ["리뷰", "암", "치료"]
description: "환자별 암 치료 계획을 추천하는 AI"
read_time: 7
difficulty: "intermediate"
type: "review"
---

## 한줄 요약
유전체 데이터, 조직 검사, 임상 데이터를 통합 분석해 환자별 최적 치료 옵션을 추천하는 AI가 실제 종양내과 현장에 들어오고 있다.

## 개요

암 치료는 더 이상 병기(stage)만으로 결정되지 않는다. 동일한 3기 비소세포폐암이라도 EGFR 변이 여부, PD-L1 발현율, TMB(Tumor Mutational Burden)에 따라 완전히 다른 치료를 선택한다. 이 복잡한 다변수 의사결정을 보조하는 것이 개인맞춤형 암 치료 AI다.

현재 임상에서 사용되거나 도입 중인 주요 플랫폼들을 정리한다.

## 주요 도구/플랫폼

### IBM Watson for Oncology (Manipal Hospitals 도입)
Memorial Sloan Kettering Cancer Center(MSKCC)의 임상 데이터로 훈련된 Watson Oncology는 환자의 EMR, 병리 결과, 유전체 데이터를 입력받아 근거 기반 치료 옵션을 제시한다.

- 개발사: IBM (현재 Merative로 이전)
- 적용 암종: 유방암, 대장암, 비소세포폐암, 위암, 자궁경부암 등 13종
- 작동 방식: NLP로 EMR 비정형 텍스트를 구조화 → MSKCC 치료 지침과 비교 → "권장", "고려 가능", "비권장" 3단계로 분류
- 한계: 서구 데이터 기반이라 한국인 위암, 간암 치료 패턴과 불일치 사례 보고됨

### Tempus AI
2023년 기준 미국 내 600개 이상 암센터에서 사용 중인 종합 정밀의료 플랫폼.

- 개발사: Tempus (Chicago, 2015년 창업)
- 핵심 기능: NGS(차세대염기서열분석) 기반 게놈 프로파일링 + RNA 시퀀싱 + 임상시험 매칭
- 가격: 검사당 $1,800–$6,000 (보험 적용 여부에 따라 다름)
- FDA 허가: Tempus xT 패널, Tempus xF ctDNA 패널 FDA 승인
- 차별점: 200만 건 이상의 탈식별화 임상 데이터를 AI 학습에 사용

### Foundation Medicine (Roche 자회사)
- 주요 제품: FoundationOne CDx — FDA가 승인한 포괄적 게놈 프로파일링(CGP) 검사
- 분석 범위: 324개 유전자 + MSI + TMB + 게놈 시그니처
- 임상 활용: NTRK 융합, BRCA 변이, RET 재배열 등 표적치료제 동반진단
- 한국 현황: 건강보험 급여 미적용(2026년 기준), 비급여 약 100–150만 원

### Guardant360 CDx (ctDNA 기반)
혈액 기반 액체생검으로 조직 검사 없이 유전자 변이를 검출한다.

- 개발사: Guardant Health (Redwood City, CA)
- 감도: EGFR L858R 변이 검출 민감도 약 85–90%
- FDA 허가: 비소세포폐암에서 osimertinib(타그리소) 동반진단 승인
- 임상 유용성: 조직 재생검 어려운 경우, 치료 저항성 기전 파악

### Onco360 (국내)
국내 기업 ONCOBioscience가 개발한 암 치료 의사결정 지원 플랫폼.

- 특징: 한국인 코호트 데이터 포함, 국내 건강보험 치료 체계에 맞춤화
- 연동: 삼성서울병원, 서울아산병원 등 주요 상급종합병원 도입 논의 중
- 가격: 병원 계약 기준, 공개 가격 없음

## 도구 비교

| 항목 | Tempus AI | Foundation Medicine | Guardant360 CDx | Watson Oncology |
|------|-----------|---------------------|-----------------|-----------------|
| 검체 종류 | 조직/혈액 | 조직 | 혈액(ctDNA) | EMR 텍스트 |
| FDA 승인 | 일부 패널 | CDx 승인 | CDx 승인 | 비해당 |
| 분석 유전자 수 | 648개+ | 324개 | 74개 | N/A |
| 임상시험 매칭 | 있음 | 있음 | 있음 | 제한적 |
| 보고서 소요 시간 | 7–14일 | 7–14일 | 7일 | 즉시 |
| 국내 사용 가능성 | 제한적 | 가능(비급여) | 가능(비급여) | 일부 병원 |

## 의료 현장 적용

### 언제 사용하는가

실질적 이득이 큰 상황:
- 표준 치료 실패 후 2차, 3차 옵션을 탐색할 때
- 드문 유전자 변이(NTRK, RET, ROS1, MET)가 의심될 때
- 임상시험 등록 대상 환자를 빠르게 스크리닝할 때
- 전이암에서 조직 재생검이 어려울 때(액체생검)

암종별 유용성:
- 폐암: EGFR, ALK, ROS1, KRAS G12C, MET exon14 — 승인 표적치료제 다수 존재
- 유방암: BRCA1/2, PIK3CA, HER2 저발현 — 오라파립, 알펠리십, T-DXd 적응증
- 대장암: KRAS/NRAS/BRAF 변이 — 세툭시맙 반응 예측
- 위암: HER2, FGFR2b, MSI — 트라스투주맙, 조술린트, 면역항암제

### 주의사항/한계

- 변이 발견 ≠ 치료 가능: 유전자 변이를 찾았어도 승인된 치료제가 없을 수 있음. VUS(임상 의의 불명 변이)는 치료 결정에 사용 불가
- 환자 설명 부담: "AI가 추천한 치료"라는 인식으로 환자가 AI 결과를 맹신할 수 있음. 충분한 설명 필요
- 비용 문제: 비급여 유전자 패널 100만 원 이상 — 경제적 여건에 따른 형평성 문제
- 최신 데이터 갱신 지연: AI 모델 훈련 데이터가 최신 가이드라인을 즉각 반영하지 못함
- 다학제 대체 불가: AI 추천은 어디까지나 의사결정 지원. 종양내과, 외과, 방사선종양학과, 병리과 다학제 회의(MDT)를 대체하지 않는다

## 핵심 정리
- 개인맞춤형 암 치료 AI의 핵심 가치는 복잡한 유전체 데이터를 임상 결정으로 번역하는 것
- Tempus AI, Foundation Medicine, Guardant360은 FDA 승인 받은 실제 임상 도구
- 국내 적용 시 급여 문제, 한국인 코호트 부족이 주요 장벽
- 변이 발견이 곧 치료 가능을 의미하지 않는다 — 임상의의 해석이 필수
- AI 추천은 MDT 회의를 보완하는 도구이지 대체재가 아니다

## 관련 글
- [의료 영상 AI 도구: 피부과 진단 중심 비교](/blog/ai-tools/medical-imaging-ai-tools/)
- [병리학용 AI: 슬라이드 분석 자동화](/blog/ai-tools/pathology-ai-analysis/)
- [영상의학과용 AI 플랫폼: PACS 연동 시스템](/blog/ai-tools/radiology-ai-platforms/)
- [AI 환각(Hallucination) — LLM은 왜 거짓말을 하는가](/blog/ai/ai-hallucination-why-llm-lies/)
