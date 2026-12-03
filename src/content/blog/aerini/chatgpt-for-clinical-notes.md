---
difficulty_level: 4
primary_audience: "physician"
audiences: ["physician","medical_staff","learner"]
learning_goals: ["apply"]
freshness_type: "version_dependent"
practice_type: "tool"
prerequisites: ["blog:aerini/how-to-start-chatgpt"]
classification_status: "needs_review"
title: "ChatGPT로 진료기록 5분 만에 작성하기"
date: 2026-03-31
category: aerini
difficulty: beginner
tags: [chatgpt, clinical-notes, beginner-friendly, howto, 실전팁]
reading-time: 6
description: "외래 기록 100건을 2시간에서 30분으로 — 바로 쓸 수 있는 프롬프트와 방법을 알려드립니다."
draft: false
---

## 한줄 요약

진료 중 짧게 메모하고, 이후 ChatGPT에 붙여넣으면
SOAP 형식 진료기록이 1분 만에 완성됩니다.

---

## 당신의 상황

🎯 오늘도 외래 끝나고 기록이 30건 남았습니다.

각 환자당 3-5분씩 타이핑하면 2시간.
퇴근은 또 늦어집니다.

💡 이 방법을 쓰면 환자당 1분 이내로 줄어요.

---

## 이렇게 하면 5분에 끝나요

### 준비물
- ChatGPT 계정 (무료 버전도 됩니다)
- 진료 중 간략히 적은 메모

---

### Step 1: 진료 중 짧게 메모하기

진료 중 완벽한 기록을 쓰려 하지 마세요.
키워드만 적으면 돼요.

📝 메모 예시:
```
55세 남성
두통 2주, 심해짐
BP 160/100
HA 약 추가, 다음주 재내원
```

---

### Step 2: ChatGPT에 프롬프트 입력

다음 프롬프트를 복사해서 쓰세요:

```
다음 진료 메모를 SOAP 형식 의료 기록으로 정리해줘.
한국어로, 의료 용어를 사용하고, 각 항목별로 간결하게 작성해줘.

[메모]
55세 남성
두통 2주, 심해짐
BP 160/100
HA 약 추가, 다음주 재내원
```

---

### Step 3: 결과 확인 및 수정

ChatGPT 출력:
```
S (주관적): 2주간 지속되는 두통, 점차 심화됨
O (객관적): 혈압 160/100 mmHg
A (평가): 고혈압 연관 두통 가능성
P (계획): 항고혈압제 용량 조정 또는 추가 처방,
          1주 후 외래 추적 관찰 예정
```

→ 이걸 EMR에 복붙하고 환자 이름·날짜만 추가하면 완성!

---

### Step 4: 개인정보 제거 확인

✅ ChatGPT에 입력 전 반드시 확인하세요:
- 환자 이름 제거
- 주민번호 제거
- 전화번호, 주소 제거

"55세 남성" 처럼 나이·성별만 남기면 안전해요.

---

## 더 잘 쓰는 팁

### 💡 팁 1: 전공에 맞는 형식 요청

내과: "SOAP 형식으로"
외과: "수술 전 기록 형식으로"
정신건강의학과: "MSE(Mental Status Exam) 포함해서"
응급의학과: "ABCDEs 체크리스트 형식으로"

### 💡 팁 2: 길이 제한 추가

"각 항목은 2문장 이내로 간결하게 써줘."
→ 더 빠르고 읽기 쉬운 기록이 나와요.

### 💡 팁 3: 여러 환자 한꺼번에

여러 환자 메모를 번호 매겨서 한 번에 입력할 수 있어요:
```
다음 3명의 환자 메모를 각각 SOAP 형식으로 정리해줘.

환자 1:
55세 남성, 두통...

환자 2:
43세 여성, 복통...

환자 3:
...
```

---

## 실수하기 쉬운 부분

⚠️ 실수 1: 결과를 그대로 복붙하면 안 돼요
AI가 만든 기록은 초안입니다.
수치, 처방명, 계획이 맞는지 꼭 검토하세요.

⚠️ 실수 2: 긴 메모일수록 정확도가 떨어져요
핵심 정보만 입력하는 게 결과가 더 좋아요.

⚠️ 실수 3: 법적 책임은 의사에게 있어요
AI가 작성했더라도 최종 기록에 서명하면
그 내용의 책임은 서명한 의사에게 있어요.

---

## 다른 방법도 있어요

🔗 Claude (claude.ai)
ChatGPT보다 긴 텍스트 처리에 강하고,
더 의학적으로 정확한 경향이 있어요.

🔗 Gemini (gemini.google.com)
구글 문서와 연동이 편리해서
기록 관리에 장점이 있어요.

모두 무료 버전으로 시작해볼 수 있어요.

---

## 더 나아가기

이 방법을 마스터했다면 다음을 시도해보세요:

👉 [AI로 환자 교육 자료 만들기](/blog/aerini/ai-patient-education/) — 설명문 자동 생성
👉 [프롬프트 한 줄로 결과 향상시키기](/blog/aerini/better-prompts/) — 프롬프트 최적화
👉 [Claude로 의학 논문 5분 만에 요약하기](/blog/aerini/claude-paper-summary/) — 논문 검색 활용

👉 [모든 애린이 글 보기](/blog/?category=aerini)
