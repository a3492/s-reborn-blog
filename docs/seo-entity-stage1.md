# 검색·AI 노출 1단계: 사이트 신원 정보 (2026-12-15)

목표: 검색엔진과 생성형 AI가 "김도위 = 에스리본의원 홍대점(S-Reborn Clinic Hongdae) 대표원장 = sreborn.net 저자"를 하나로 읽게 한다.

## 바꾼 것
- `src/data/site-entity.ts`: 신원 단일 소스. WebSite `https://sreborn.net/#website`, Person `https://sreborn.net/about/#kimdowi`, MedicalClinic `https://www.s-reborn.com/#clinic`.
- `src/components/SiteEntityJsonLd.astro`: 위 그래프를 JSON-LD로 출력. `BaseHead.astro`, 홈(`index.astro`), 소개(`about.astro`)에 들어감.
- 홈·소개: canonical, Open Graph 추가. 홈 제목·설명에 "김도위", "에스리본의원 홍대점 대표원장" 포함. 소개에는 ProfilePage 노드.
- 글(`BlogPost.astro`) BlogPosting: author·publisher(원장 @id), inLanguage, image, isPartOf 추가.
- 바닥글(`Footer.astro`, 홈·소개 footer): "운영 김도위 · 에스리본의원 홍대점 (S-Reborn Clinic Hongdae) 대표원장" + 병원 홈페이지 링크.
- 가상 상담 기록(`/tools/consult-archive/view/*`, guide 제외)과 가상 시술 기록(`/tools/procedure-archive/view/*`): noindex + 사이트맵 제외. 페이지와 주소, 내려받기는 그대로.

## 아직 안 한 것 (원장님 확인 후)
- 원장 개인 계정 sameAs, knowsAbout
- 사이트 이름 통일(S—REBORN), 병원 대표 주소(www 여부) 확정
- 사이트맵 전 주소 lastmod, llms.txt, s-reborn.com 쪽 구조화 데이터와 상호 링크

## 확인 방법
- 빌드 후 `dist/index.html`, `dist/about/index.html`, 아무 글 하나에서 `site-entity-json-ld` 스크립트 확인
- Google 리치 결과 테스트 / Schema Markup Validator에 미리보기 주소 넣기
- `dist/sitemap-0.xml`에 `/tools/consult-archive/view/B01-` 주소가 없어야 함
