---
difficulty_level: 4
primary_audience: "researcher"
audiences: ["researcher","learner","professional"]
learning_goals: ["apply","verify"]
freshness_type: "version_dependent"
practice_type: "tool"
prerequisites: []
classification_status: "auto_classified"
title: "Perplexity로 논문 출처 찾기 — 각주에서 원문까지 확인하는 순서"
date: 2026-04-09
updatedDate: 2026-11-22
category: "ai-tools-general"
subcategory: "도구소개"
thumbnail: ""
draft: false
tags: ["Perplexity", "검색", "연구", "출처"]
originIds: ["cu"]
description: "Perplexity가 찾은 출처를 열어 문맥·개정판·표 번호를 대조하고, 논문 초안에 쓸 인용을 가려냅니다."
read_time: 5
difficulty: "beginner"
type: "guide"
key_takeaways:
  - "검색 결과의 각주는 원문 후보로 쓰고 대상, 조건, 문장 위치를 직접 검사한다."
  - "원문이 열리지 않거나 해석이 불확실하면 확인 필요로 둔다."
---

아래 사례는 설명을 위한 가상의 상황입니다.

지도교수가 해인의 슬라이드에서 각주 하나를 가리켰다. “이 등급은 어느 표에 있어요?” 링크는 열렸다. 같은 문서에 같은 등급도 있었다. 다만 해인이 발표하는 항목의 행이 아니었다. 해인은 문장을 지우고, 각주 옆에 ‘다른 대상’이라고 적었다.

**한 줄 요약.** Perplexity를 출처 후보를 찾는 데 쓰고, 인용 문장은 대상·조건·원문 위치를 확인한 뒤 적는다.

<figure class="editorial-figure" data-editorial-figure id="perplexity-citation-figure">
<svg viewBox="0 0 420 176" role="img" aria-label="가상 슬라이드는 대상 가에 적용되는 등급을 인용했다. 각주가 가리킨 원문 행에는 대상 나가 적혀 있어 슬라이드의 문장을 뒷받침하지 않는다.">
<text class="editorial-note" x="12" y="31">슬라이드에서 인용한 대상</text>
<text x="301" y="31">대상 가</text>
<path class="editorial-rule" d="M12 47h396 M329 50v37 M12 110h396"/>
<text class="editorial-note" x="12" y="100">실제 원문 행의 대상</text>
<text class="editorial-accent" x="301" y="100">대상 나</text>
<path class="editorial-accent" fill="none" d="M301 122h63"/>
<text x="12" y="153">적용 대상 불일치</text>
<text class="editorial-accent" x="301" y="153">인용 제외</text>
</svg>
<figcaption>가상 원문의 같은 등급이 대상 나에게 붙어 있다. 대상 가를 설명하는 슬라이드에는 이 행을 근거로 쓰지 않는다.</figcaption>
</figure>

## 링크가 같아도 근거가 달라지는 이유

검색 결과에 붙은 각주는 **어디를 확인할지** 알려 준다. 같은 문서 안에서도 대상, 조건과 시점이 다른 문장이 나란히 실릴 수 있다. 해인이 찾았던 표현도 문서에는 있었지만, 해당 내용을 설명하는 행에 있었는지가 기준이었다. 슬라이드의 주장을 먼저 한 줄로 적어 두면 링크를 열고 무엇을 읽어야 할지 선명해진다.

예를 들어 “대상 가에는 등급이 있다”라는 슬라이드에서 인용한 표의 같은 등급 옆에 ‘대상 나’가 적혀 있다면, ‘있다’라는 문장을 입증할 수 없다. ‘등급’이나 문서 제목만 찾지 말고 **그 행의 대상과 조건**을 같이 확인한다.

## 검색창에는 답보다 문서 목록을 요청한다

[Perplexity 공식 소개](https://www.perplexity.ai/hub)는 웹에서 찾은 자료를 답변과 함께 인용하는 방식을 소개한다. 해인은 요약을 바로 받는 대신 **공식 발행처와 원문 후보**를 찾아 달라고 요청했다.

> [주제]에 관한 원문 후보를 찾아 줘. 문서명, 발행기관, 발행 또는 개정 연도, 원문 주소를 분리해 표로 보여 줘. 원문을 확인하지 못한 자료는 그 상태를 표시하고, 서로 다른 판본의 문장을 섞지 말아 줘.

위 사례에서 등장하는 등급은 가상 설정이다.

## 인용을 승인하기 전 세 칸을 채운다

| 기록할 항목 | 확인할 내용 |
| --- | --- |
| 문서 | 제목, 발행기관, 발행·개정일이 맞는가? 같은 제목의 이전 판본은 아닌가? |
| 위치 | 제목, 페이지, 표·행, 문장 전후를 다시 찾을 수 있는가? |
| 조건 | 대상과 적용 범위가 내 문장과 맞는가? 예외나 제한이 빠지지 않았는가? |

PDF를 첨부할 수 있는 환경에서는 확인하려는 파일과 표를 분명히 지정한다. 첨부해도 답변의 범위나 정확성이 보장되지는 않는다. 스캔본이나 표가 복잡한 자료는 원문 화면에서 직접 대조한다. 인용 후보를 직접 열 수 없거나 대상이 맞지 않으면 슬라이드에 넣지 않고 ‘확인 필요’로 남긴다.

다음 미팅에서 해인은 문서명과 표 번호만 보고도 정확한 행을 열었다. 각주는 답변 끝에서 복사해 온 숫자가 아니라, 질문을 받았을 때 돌아갈 수 있는 주소가 됐다.

## 발행처에서 원문을 다시 찾고 기록한다

1. 검색 답변에서 발행기관과 문서 제목을 적는다. 요약 기사만 열리면 제목으로 발행처의 원문을 다시 찾는다. 제목이 같아도 개정일이나 판 번호를 대조한다.
2. PDF나 문서에서 표현을 찾았으면 한 줄 위와 아래를 읽고 표 제목, 행 이름, 각주를 확인한다. 표의 다른 행으로 옮겨가면 의미가 바뀌는지 특히 살핀다.
3. 메모 한 줄에 **내가 쓸 문장, 문서 제목과 판본, 원문 페이지 또는 표의 행, 판정**을 남긴다. 페이지가 없으면 공개 링크와 절 제목을 남긴다. 원문을 열 수 없거나 해당 문장을 찾지 못하면 확인 필요로 표시한다.

가상 사례의 기록은 ‘대상 가에 적용 / 가상 문서의 표 2 / 원문은 대상 나 / 인용 제외’다. 근거에 맞춰 슬라이드를 수정할 수는 있지만, 빠진 근거를 AI에게 만들어 달라고 하지는 않는다. 여러 원문을 확보했다면 [NotebookLM 비교 절차](/blog/ai-tools-general/notebooklm-source-grounded-notes/)로 이어서 서로 같은 항목을 대조한다.

## 이어 읽기

- [NotebookLM으로 논문 PDF 세 편 비교하기](/blog/ai-tools-general/notebooklm-source-grounded-notes/)에서 확보한 원문을 문서 단위로 비교하세요.
- [AI 환각이 뭐예요?](/blog/aerini/what-is-hallucination/)에서 근거와 표현이 어긋나는 이유를 읽어 보세요.
- [연구·학술 주제 모음](/blog/topics/research/)에서 문헌을 읽고 정리하는 절차를 더 찾아보세요.
