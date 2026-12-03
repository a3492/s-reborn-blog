---
difficulty_level: 4
primary_audience: "researcher"
audiences: ["researcher","learner","professional"]
learning_goals: ["apply","verify"]
freshness_type: "version_dependent"
practice_type: "tool"
prerequisites: []
classification_status: "auto_classified"
title: "NotebookLM으로 논문 PDF 세 편 비교하기 — 표와 인용을 원문에서 확인하는 법"
date: 2026-04-11
updatedDate: 2026-11-22
category: "ai-tools-general"
subcategory: "도구소개"
thumbnail: ""
draft: false
tags: ["NotebookLM", "Google", "연구", "RAG"]
originIds: ["cu"]
description: "NotebookLM에서 논문 PDF의 범위를 지정하고, 비교표의 숫자·단위·인용 위치를 원문과 대조하는 순서입니다."
read_time: 5
difficulty: "beginner"
type: "guide"
key_takeaways:
  - "답변마다 문서명·쪽·표 제목을 받아 클릭해 확인한다."
  - "오디오 개요는 훑어보기, 제출할 수치와 인용은 PDF 원문 대조에 쓴다."
---

아래 사례는 설명을 위한 가상의 상황입니다.

월요일에 논문 비교표를 낼 서연은 주말 아침, NotebookLM이 만든 표의 한 셀에서 멈췄다. 화면에는 ‘30명’이라고 적혀 있었다. 인용을 열어 보니 30명은 분석 대상자였고, 서연이 비교하려던 값은 처음 등록한 참가자 수였다. 숫자는 원문에 있었다. **서연이 물어본 숫자와는 달랐다.**

**한 줄 요약.** NotebookLM은 출처를 오가기 쉽게 해 준다. 제출할 값은 표의 제목, 행, 열, 각주를 원문에서 확인한 뒤 옮긴다.

<figure class="editorial-figure" data-editorial-figure id="notebooklm-cohort-figure">
<svg viewBox="0 0 420 184" role="img" aria-label="가상 논문의 전체 등록 집단 안에 최종 분석에 포함된 30명이 있다. 답변의 30명은 분석 인원이며 전체 등록 인원은 가상 사례에 제시되지 않았다.">
<path class="editorial-ink" d="M12 162V20h396v142z"/>
<text x="29" y="51">등록한 참가자 전체</text>
<path class="editorial-accent" fill="none" d="M29 145V75h227v70z"/>
<text class="editorial-accent" x="44" y="105">최종 분석 30명</text>
<text class="editorial-note" x="44" y="129">인용이 가리킨 집단</text>
<text class="editorial-note" font-size="16" x="268" y="95">등록 인원</text>
<text class="editorial-note" font-size="16" x="268" y="122">별도 확인</text>
</svg>
<figcaption>30명은 등록 참가자 중 분석에 포함된 인원이다. 등록 인원은 방법 절 등에서 별도로 확인한다. 윤곽 크기는 인원수와 무관하다.</figcaption>
</figure>

## 숫자가 맞아도 답이 틀릴 수 있는 이유

‘등록 인원’은 연구에 들어온 사람의 수다. ‘최종 분석 인원’은 논문에서 결과를 계산할 때 실제로 포함한 사람의 수다. 중간에 참여를 그만두거나 자료가 누락되면 두 값이 달라질 수 있다. 표에 찍힌 ‘30’만 복사하면, 사람 수를 정확히 옮겼어도 어떤 집단을 세었는지 달라질 수 있다.

NotebookLM의 인용은 답과 관련된 원문 위치를 여는 출발점이다. 표 셀을 옮길 때는 문서 이름, 표 제목, 행 이름, 열 제목을 함께 보자. 소스에서 찾은 문장을 답에 붙이는 방식이 왜 대조를 쉽게 하는지는 [RAG 입문](/blog/rag-finetuning/what-is-rag/)에서 이어서 읽을 수 있다.

## 범위를 지정하고, 모르면 빈칸으로 둔다

서연은 공개 논문 세 편을 올리고 비교할 항목을 먼저 정했다. 아래 요청의 대괄호는 실제 문서명과 표 제목으로 바꾸면 된다.

> [논문 A·B·C]의 [표 제목]에서 연구 설계, 등록 인원, 최종 분석 인원을 각각 찾아 표로 정리해 줘. 각 셀에 문서명·쪽·표 제목을 붙여 줘. 표나 각주에 정보가 없으면 ‘확인 필요’로 표시해 줘.

[Google 공식 안내](https://support.google.com/gemininotebook/answer/16179559)는 채팅에서 답변에 달린 인용을 열어 출처를 확인하는 방법을 설명합니다.

## 인용을 열고 세 가지를 대조한다

1. **같은 항목인가?** 등록 인원과 분석 인원을 나눈다. 표의 열 제목, 모집단, 시점을 확인한다.
2. **같은 값인가?** 단위와 소수점, 표 아래 각주를 원문에서 읽는다. 스캔본이나 복잡한 표는 PDF를 직접 보는 쪽이 낫다.
3. **원문 위치를 다시 찾을 수 있는가?** 정리표에 문서명과 쪽·표 번호를 적는다. 링크가 열리지 않거나 직접 확인하지 못한 값은 ‘확인 필요’로 남긴다.

오디오 개요는 연구 질문과 읽을 순서를 파악하는 데 쓸 수 있다. 인용할 결과의 표현과 수치는 PDF 본문에서 확인한다. 실습용으로는 공개 문서를 쓰고, 환자 자료나 미공개 연구 자료는 조직의 업로드 정책을 먼저 확인한다.

서연은 제출표에서 등록 인원과 분석 인원 열을 분리했다. 다음 사람이 같은 값을 원문에서 찾을 수 있도록 출처 칸도 남겼다.

## 가상 PDF 한 장으로 확인 순서를 연습한다

서연은 가상 논문 A를 먼저 열었다. 연구 방법에는 “등록 시작”이 나오고, 결과 표에는 “분석에 포함”이 나온다. 먼저 결과 표의 ‘30명’ 옆에 **최종 분석**이라고 적고, 등록 인원 칸은 방법 절이나 참가자 흐름에서 별도로 확인할 때까지 비워 둔다. 표 아래 각주에 특정 하위 집단만 포함했다고 적혀 있다면, ‘전체 분석 인원’으로 옮겨선 안 된다.

논문 B와 C에도 같은 열 이름을 쓴다. 한 논문은 등록 인원만, 다른 논문은 분석 인원만 제공할 수 있다. 그 상태를 메모로 남기면 공란이 누락인지 미보고인지 구별할 수 있다. 검토를 끝낸 뒤 다른 사람이 원문을 열어 같은 셀을 찾아갈 수 있는지 시험한다. 이때 필요한 기록은 ‘논문 A, 결과 절, 표 2, 분석 대상 열, 각주 확인’처럼 **위치와 의미를 함께 담은 한 줄**이다.

## 이어 읽기

- [RAG란 무엇인가](/blog/rag-finetuning/what-is-rag/)에서 검색한 자료가 답변에 들어가는 방식을 살펴보세요.
- [AI 환각이 뭐예요?](/blog/aerini/what-is-hallucination/)에서 출처가 있어도 확인이 필요한 이유를 읽어 보세요.
- [연구·학술 주제 모음](/blog/topics/research/)에서 문헌 비교와 연구 지원 글을 더 볼 수 있어요.
