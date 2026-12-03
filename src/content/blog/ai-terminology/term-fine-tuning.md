---
difficulty_level: 3
primary_audience: "learner"
audiences: ["learner","researcher","physician"]
learning_goals: ["understand"]
freshness_type: "historical"
practice_type: "reading"
prerequisites: ["blog:aerini/what-is-fine-tuning"]
classification_status: "auto_classified"
title: "파인튜닝(Fine-tuning) — '미세조정'이라는 이름의 정확성"
date: 2026-03-31
category: ai-terminology
tags:
  - "AI용어"
  - "용어사전"
  - "term-fine-tuning"
originIds: ["cu2604021805"]

description: "\"파인튜닝\"은 악기 조율에서 온 은유로, 거친 조율 이후의 세밀한 조정을 뜻하며 — AI에서도 사전학습된 모델을 특정 목적에 맞게 정밀하게 조정하는 과정을 정확히 묘사한다."
thumbnail: ""
draft: false
---


## 한줄 요약

"파인튜닝"은 악기 조율에서 온 은유로, 거친 조율 이후의 세밀한 조정을 뜻하며 — AI에서도 사전학습된 모델을 특정 목적에 맞게 정밀하게 조정하는 과정을 정확히 묘사한다.

## "tuning"의 어원과 악기 은유

"tune"은 고대 프랑스어 ton (음조)에서 왔고, 라틴어 tonus, 그리스어 tonos (긴장, 음조)로 거슬러 올라간다. "tone"과 같은 어원이다.

악기를 "tune"한다는 것은 원하는 음높이에 맞게 현의 장력이나 관의 길이를 조정하는 것이다. 피아노 조율사는 먼저 크게 틀린 음을 잡고(coarse tuning), 그다음 정밀하게 맞춘다(fine tuning).

이 비유에서 "coarse(거친)"와 "fine(세밀한)"의 대비가 핵심이다. Fine은 "좋은"이 아니라 "세밀한, 정밀한"의 의미다 — "fine motor skill(세밀한 운동기능)", "fine print(작은 글씨의 세부 조항)"처럼.

## 전이학습에서 파인튜닝의 위치

기계학습에서 "transfer learning(전이학습)"은 한 과제에서 학습한 지식을 다른 과제에 적용하는 방법이다. 이미지 분류에서 배운 에지 감지 능력을 의료 영상 분석에 재사용하는 식이다.

파인튜닝은 전이학습의 한 방법이다. 사전학습(pre-training)으로 대규모 데이터에서 범용 능력을 획득한 모델에 — 소규모의 특화 데이터로 추가 학습을 시켜 — 특정 분야나 목적에 맞게 조정한다.

비유하면: 10년간 음악을 공부한 연주자(사전학습)를 특정 곡의 연주자로 훈련(파인튜닝)하는 것. 처음부터 새로 훈련하는 것보다 훨씬 효율적이다.

## 왜 이 이름인가

파인튜닝이라는 이름의 적확함은 세 가지 지점에서 나온다.

Fine = 조금, 세밀하게. 파인튜닝은 모든 파라미터를 크게 바꾸지 않는다. 사전학습에서 얻은 구조를 유지하면서 세밀하게 조정한다. "거대한 리모델링"이 아닌 "인테리어 마감 작업"이다.

Tuning = 원하는 음으로 맞추기. 특정 데이터셋의 분포, 특정 과제의 요구사항에 모델을 맞추는 것이 파인튜닝이다. 기타를 "라" 음에 맞추듯, 모델을 "의료 질문 답변"에 맞춘다.

Coarse vs Fine의 대비. 사전학습이 coarse tuning이라면 파인튜닝은 fine tuning이다. 거친 세계 지식을 먼저, 정밀한 과제 적합성은 나중에.

## 의학의 "fine motor"와 같은 단어

의학에서 "fine motor skill(세밀 운동기능)"은 손가락, 손목 등 소근육을 이용한 정밀한 움직임이다. "gross motor skill(대근육 운동기능)"과 대비된다.

두 단어의 fine은 같은 의미다 — 정밀하고 세밀하며 작은 단위의 조정. AI의 fine-tuning과 의학의 fine motor skill은 "섬세한 조정"이라는 같은 개념을 공유한다.

## LoRA와 PEFT — "더 세밀한" 파인튜닝

2022년 이후 "전체 파라미터를 다 조정하지 않는" 효율적 파인튜닝 방법들이 등장했다.

LoRA(Low-Rank Adaptation): 전체 파라미터 행렬을 직접 조정하는 대신, 낮은 랭크의 보조 행렬을 추가해 이것만 학습한다. 원본 파라미터는 고정.

PEFT(Parameter-Efficient Fine-Tuning): LoRA를 포함한 여러 파라미터 효율적 파인튜닝 방법들의 총칭.

이 방법들은 파인튜닝을 "더욱 fine"하게 만든다 — 아주 작은 변화로 큰 적응을 이끌어낸다.

## 한국어 "미세조정" vs "파인튜닝"

"fine-tuning"의 공식 한국어 번역은 미세조정(微細調整) 이다. "미세(微細)"는 아주 작고 세밀한, "조정(調整)"은 맞춰 고침. 번역이 원어의 의미를 잘 살린다.

그러나 실제 사용에서는 "파인튜닝"이 압도적으로 많이 쓰인다. 이유는 간단하다 — "파인튜닝했다", "파인튜닝하다"가 발화와 타이핑이 편하다. "미세조정했다"는 어색하게 느껴진다.

학술 논문에서는 "미세조정"을 쓰고 괄호에 "fine-tuning"을 병기하는 것이 관례다.

## 핵심 정리

- "fine-tuning" — 악기 조율에서 coarse tuning 이후의 정밀 조정
- 라틴어·그리스어 "tonos(긴장, 음조)" — "tone", "tune"의 공통 어원
- AI에서: 사전학습된 범용 모델을 특정 과제에 맞게 세밀하게 재학습
- "fine" = 세밀하고 정밀한 — 의학의 "fine motor skill"과 같은 의미
- 한국어 "미세조정"은 정확하지만 현장에서는 "파인튜닝"이 우세

## 관련 글

- [파라미터 — 175B 파라미터는 무엇을 세는 숫자인가](/blog/ai-terminology/term-parameter)
- [프롬프트 — 연극 무대에서 AI로 온 단어의 여정](/blog/ai-terminology/term-prompt)
- [RAG — Retrieval-Augmented Generation이라는 이름에 담긴 아이디어](/blog/ai-terminology/term-rag)
