---
difficulty_level: 4
primary_audience: "physician"
audiences: ["physician","clinic_manager","medical_staff"]
learning_goals: ["understand","apply"]
freshness_type: "evergreen"
practice_type: "reading"
prerequisites: []
classification_status: "needs_review"
title: "AI에 환자 정보를 입력하면 개인정보 유출 아닌가요?"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [개인정보, 보안, 익명화, beginner-friendly]
reading-time: 4
description: "환자 정보를 AI에 안전하게 쓰는 방법과 금지 사항 정리"
draft: false
---

## 결론부터: 환자 이름·주민번호는 절대 입력 금지

ChatGPT, Claude 같은 해외 AI는 입력한 내용을 학습 데이터로 쓸 수 있습니다. 실명, 주민번호, 주소를 그대로 넣으면 개인정보보호법 위반입니다. 병원 규정도 대부분 금지하고 있습니다.

---

## ✅ vs ❌ 비교

| 상황 | 판단 |
|------|------|
| "김○○, 65세 남성, 당뇨 병력" 입력 | ✅ 안전 |
| "김철수, 701215-1234567" 입력 | ❌ 절대 금지 |
| 익명화된 증상·검사 수치만 입력 | ✅ 안전 |
| 병원 내부망 AI에 원본 기록 입력 | ✅ 별도 검토 필요 |

---

## 익명화, 어떻게 하나요?

마치 수술 전에 이름표를 떼는 것처럼, 식별 정보만 제거하면 됩니다. 이름은 "환자 A", 생년월일은 "60대 남성"으로 바꾸세요. 병명·수치·경과는 그대로 써도 됩니다.

```
프롬프트 예시:
"60대 남성, 당뇨 10년차, 최근 HbA1c 9.2%,
메트포르민 복용 중. 다음 단계 치료 옵션을 정리해줘."
```

---

## 국내 AI vs 해외 AI 차이

국내 병원용 AI(예: 뷰노, JLK 등)는 원내 서버에서 운영되어 외부 유출 위험이 낮습니다. 반면 ChatGPT·Claude 같은 해외 AI는 클라우드 서버를 씁니다. 개인정보 민감도에 따라 도구를 구분해 사용하세요.

⚠️ 팁: ChatGPT는 설정에서 "데이터 학습 사용 안 함"을 켤 수 있습니다. 그래도 환자 실명 입력은 금지입니다.

---

## 더 알고 싶다면

- [AI가 의료 현장에서 법적으로 허용되나요?](/blog/aerini/is-medical-ai-legal)
- [AI의 실수가 의료사고로 이어질 수 있나요?](/blog/aerini/faq-ai-mistakes-consequences)
- [AI 환자 프라이버시: 무엇을 조심해야 하나요?](/blog/aerini/faq-ai-patient-privacy)
