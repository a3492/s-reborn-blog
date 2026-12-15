/**
 * 사이트 신원(엔티티) 단일 소스.
 * 검색엔진과 생성형 AI가 "김도위 = 에스리본의원 홍대점 대표원장 = sreborn.net 저자"를
 * 하나로 묶어 읽도록, 모든 페이지가 같은 @id를 가리킨다.
 * - 원장 @id는 소개 페이지(/about/)에 둔다.
 * - 병원 상세(주소·전화·진료시간)는 병원 공식 홈페이지(s-reborn.com)에만 둔다. 여기서는 @id로 가리키기만 한다.
 * - 원장 개인 계정 sameAs, knowsAbout은 원장님 확인 뒤 추가한다.
 * 설계: sns-branding/sreborn.net_검색·AI노출_장기설계안_v1.md (2026-12-15)
 */
export const SITE_ORIGIN = 'https://sreborn.net';
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const PERSON_ID = `${SITE_ORIGIN}/about/#kimdowi`;
export const CLINIC_URL = 'https://www.s-reborn.com/';
export const CLINIC_ID = `${CLINIC_URL}#clinic`;

export const CLINIC_NAME_KO = '에스리본의원 홍대점';
export const CLINIC_NAME_EN = 'S-Reborn Clinic Hongdae';
export const PERSON_NAME_KO = '김도위';

export const personRef = { '@id': PERSON_ID } as const;
export const websiteRef = { '@id': WEBSITE_ID } as const;

export const websiteNode = {
	'@type': 'WebSite',
	'@id': WEBSITE_ID,
	url: `${SITE_ORIGIN}/`,
	name: 'S—REBORN',
	alternateName: ['S-reborn MD AI HUB', 'S-REBORN'],
	inLanguage: ['ko-KR', 'en'],
	publisher: personRef,
};

export const personNode = {
	'@type': 'Person',
	'@id': PERSON_ID,
	name: PERSON_NAME_KO,
	alternateName: ['Dowi Kim', 'Kim Dowi', 'Dowi Kim, MD'],
	url: `${SITE_ORIGIN}/about/`,
	image: `${SITE_ORIGIN}/preview/profile-figure-v2.jpg`,
	jobTitle: '대표원장',
	description: `가정의학과 전문의. ${CLINIC_NAME_KO}(${CLINIC_NAME_EN}) 대표원장. 의료 AI 교육자.`,
	worksFor: { '@id': CLINIC_ID },
	alumniOf: { '@type': 'CollegeOrUniversity', name: '한양대학교 의과대학' },
	hasCredential: {
		'@type': 'EducationalOccupationalCredential',
		credentialCategory: '전문의 자격',
		name: '가정의학과 전문의',
	},
	memberOf: [
		{ '@type': 'Organization', name: '대한필러학회' },
		{ '@type': 'Organization', name: '한국피부비만성형학회' },
		{ '@type': 'Organization', name: '한국AI리터러시협회' },
	],
};

export const clinicNode = {
	'@type': 'MedicalClinic',
	'@id': CLINIC_ID,
	name: CLINIC_NAME_KO,
	alternateName: [CLINIC_NAME_EN, '에스리본의원'],
	url: CLINIC_URL,
	founder: personRef,
	sameAs: [
		'https://www.instagram.com/sreborn_clinic/',
		'https://www.threads.com/@sreborn_clinic',
		'https://www.youtube.com/@에스리본의원홍대점',
	],
};

/** 모든 페이지 공통 그래프. extra로 페이지별 노드(ProfilePage 등)를 더한다. */
export function siteEntityGraph(extra: Record<string, unknown>[] = []) {
	return {
		'@context': 'https://schema.org',
		'@graph': [websiteNode, personNode, clinicNode, ...extra],
	};
}

/** <script type="application/ld+json">에 넣을 안전한 문자열. */
export function toJsonLd(value: unknown) {
	return JSON.stringify(value).replaceAll('<', '\\u003c');
}
