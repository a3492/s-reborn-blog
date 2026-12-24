import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { FORMAT, TOPIC_IDS } from './data/taxonomy';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		title_en: z.string().optional(),
		description: z.string(),
		description_en: z.string().optional(),
		date: z.coerce.date(),
		// Set only when the published content has actually been revised.
		updatedDate: z.union([z.iso.date(), z.date()]).pipe(z.coerce.date()).optional(),
		category: z.string().optional(),
		topic: z.enum(TOPIC_IDS).optional(),
		format: z.enum(FORMAT).optional(),
		subcategory: z.string().optional(),
		tags: z.array(z.string()).optional().default([]),
		// Editorial provenance. Public tags and search indexes use only tags.
		originIds: z.array(z.string()).optional(),
		thumbnail: z.string().optional(),
		draft: z.boolean().optional().default(false),
		read_time: z.number().optional(),
		difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
		difficulty_level: z.number().int().min(1).max(10).optional(),
		primary_audience: z.enum(["general","patient","physician","medical_staff","clinic_manager","professional","developer","researcher","educator","learner"]).optional(),
		audiences: z.array(z.enum(["general","patient","physician","medical_staff","clinic_manager","professional","developer","researcher","educator","learner"])).optional(),
		learning_goals: z.array(z.enum(["understand","compare","apply","solve","implement","optimize","verify"])).optional(),
		freshness_type: z.enum(["evergreen","version_dependent","timely","historical"]).optional(),
		practice_type: z.enum(["reading","prompt","tool","coding","project"]).optional(),
		prerequisites: z.array(z.string()).optional(),
		reviewed_at: z.iso.date().optional(),
		classification_status: z.enum(["unclassified","auto_classified","reviewed","needs_review"]).optional(),
		type: z.string().optional(),
		series: z.string().optional(),
		series_order: z.number().optional(),
		/** 정적 HTML에서 옮긴 초안. 본문 보강 전임을 표시한다. */
		needsExpansion: z.boolean().optional().default(false),
	}).refine(({ date, updatedDate }) => !updatedDate || updatedDate >= date, {
		path: ['updatedDate'],
		message: 'updatedDate cannot be before the publication date',
	}),
});

/**
 * 경영 도구 아카이브.
 * 병원 데이터, 개원 준비, 운영처럼 주제별 JSON을 추가하면 /tools/ 목록에 붙는다.
 * 연구 동기화(src/content/research)와 블로그 컬렉션과는 별도이다.
 */
const toolArchives = defineCollection({
	loader: glob({ base: './src/content/tool-archives', pattern: '**/*.json' }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		topic: z.enum(['hospital-data', 'opening', 'operations']),
		order: z.number(),
		draft: z.boolean().optional().default(false),
		audience: z.string(),
		eventLabel: z.string(),
		sourceTitle: z.string(),
		coreMessage: z.string(),
		closing: z.string(),
		caution: z.string(),
		/** 페이지 안내 문구. 원문과 구분한다. */
		howTo: z.string(),
		sources: z.array(
			z.object({
				label: z.string(),
				url: z.string().url(),
				note: z.string(),
			}),
		),
		items: z.array(
			z.object({
				code: z.string(),
				title: z.string(),
				question: z.string(),
				resolution: z.string(),
				lectureLine: z.string(),
				demoInLecture: z.boolean(),
				detailUrl: z.string().url().optional(),
				/** source면 원문 필드가 채워져 있다. awaiting-source면 본문은 자리표시만 보여 준다. */
				bodyStatus: z.enum(['source', 'awaiting-source']),
			}),
		),
	}),
});


/** Official product changes, separate from the historical blog articles. */
const updates = defineCollection({
	loader: glob({ base: './src/content/updates', pattern: '**/*.json' }),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		date: z.iso.date(),
		updatedDate: z.iso.date().optional(),
		officialDate: z.iso.date(),
		tool: z.string().min(1),
		tool_former_names: z.array(z.string().min(1)),
		change_types: z.array(z.enum(['명칭', '인터페이스', '기능추가', '종료'])).min(1),
		before: z.array(z.string().min(1)).min(1),
		after: z.array(z.string().min(1)).min(1),
		impact: z.array(z.string().min(1)).min(1),
		official_sources: z.array(z.object({
			title: z.string().min(1),
			url: z.string().url().refine(url => new URL(url).protocol === 'https:', 'HTTPS source required'),
			publishedAt: z.iso.date().nullable(),
		})).min(1),
		visual: z.array(z.enum(['claude-dec17-quick-write', 'claude-dec17-data-reports-efs', 'workspace-vids-doc-pdf-options', 'workspace-vids-rollout', 'gemini-notebook-rename', 'gemini-notebook-sync', 'claude-science-access', 'claude-science-surfaces', 'meet-hardware-agenda', 'meet-translate-latency', 'chatgpt-dots-availability', 'chatgpt-dots-activity', 'chatgpt-plugin-edit', 'claude-inference-file-checks', 'chatgpt-plugin-edit-paths', 'claude-file-checks-admin', 'chatgpt-composer-predictions', 'chatgpt-composer-predictions-flow', 'forms-shared-drive-upload', 'forms-shared-drive-folders', 'sheets-canvas-languages', 'sheets-canvas-language-flow', 'gemini-notebook-comics', 'gemini-notebook-comics-steps', 'gemini-nano-banana-3', 'gemini-custom-style-flow', 'pics-nano-banana-3', 'pics-layer-editing', 'meet-notes-languages', 'meet-notes-format-by-language', 'chatgpt-dot-email', 'chatgpt-real-estate-agent', 'claude-slack-tag-ga', 'claude-quickbooks-plugin', 'claude-plugins-page-enterprise', 'claude-tag-github-readonly', 'chatgpt-health-labs-appointments', 'claude-duet-and-dec9-changes', 'gemini-notebook-usage-metrics', 'chatgpt-health-labs-flow', 'claude-duet-status', 'gemini-notebook-metrics-access', 'chatgpt-astra-6-3', 'chatgpt-astra-media-notes', 'chatgpt-voice-retired', 'claude-dispatch-retired', 'claude-dispatch-data-paths', 'chatgpt-images-shop', 'chatgpt-images-shop-scope', 'gemini-plugins-app', 'gemini-plugins-initial-three', 'gemini-agent-tab', 'chatgpt-chat-work-unified', 'claude-chats-into-projects', 'workspace-studio-step-approval', 'gemini-agent-scope', 'chatgpt-skydive-mac', 'claude-admin-home-router', 'workspace-studio-triggers-headers', 'gemini-mac-computer-use-free', 'gemini-mac-apple-apps-files', 'chatgpt-dot-email-plus-flow', 'chatgpt-read-aloud-legacy-window', 'claude-code-dec15-surfaces', 'claude-profiles-salesforce-plans', 'gemini-notebook-immersive-audio-formats', 'gemini-notebook-immersive-audio-examples', 'claude-dec16-plugin-platform', 'claude-dec16-m365-mcp', 'workspace-gemini-business-opt-in', 'workspace-chat-agent-streaming-sessions', 'workspace-antigravity-signin-admin', 'workspace-ai-discovery-hub', 'chatgpt-dec18-voice-live', 'chatgpt-dec18-voice-share', 'chatgpt-dec17-dot-watch', 'chatgpt-dec17-iphone-plugins', 'claude-dec18-browser-credentials', 'claude-dec18-proxy-automode-tags', 'workspace-dec18-helium-vids', 'workspace-dec18-chat-agents-mcp', 'claude-dec19-developer-surfaces', 'claude-dec19-admin-controls', 'claude-dec21-models-3d-duet', 'claude-dec21-api-admin', 'chatgpt-dec22-dot-meeting', 'chatgpt-dec22-dot-meeting-notes', 'claude-dec22-project-messages', 'claude-dec22-platform-resume', 'perplexity-dec22-engineering-helium', 'perplexity-dec22-office-edit', 'chatgpt-dec23-sound-layers', 'chatgpt-dec23-sound-scope'])).min(1),
		related_post_ids: z.array(z.string().min(1)),
		draft: z.boolean().default(false),
	}).refine(d => d.officialDate <= d.date && (!d.updatedDate || d.updatedDate >= d.date), {
		message: 'Invalid announcement/publication/revision chronology',
	}),
});

export const collections = { blog, toolArchives, updates };
