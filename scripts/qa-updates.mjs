/**
 * Update-record checks, then a pin-free guard for blog and English translation sources.
 *
 * Baseline:
 *   The guard diffs the worktree against the merge-base of HEAD and origin/main.
 *   In CI, GITHUB_BASE_REF names that base branch (pull requests set it to main).
 *   A shallow clone is deepened with `git fetch --deepen` until the merge-base
 *   exists. The last resort is `git fetch --unshallow`.
 *   On main itself (local branch main, or GITHUB_REF=refs/heads/main, or a
 *   detached checkout of origin/main), the baseline is HEAD~1, which is the
 *   previous commit and the first parent of a merge.
 *   `--baseline=<40-hex-sha>` overrides that commit for this run.
 *
 * Blog posts under src/content/blog:
 *   Only these classification keys may change:
 *     difficulty_level, primary_audience, audiences, learning_goals,
 *     freshness_type, practice_type, prerequisites, classification_status,
 *     reviewed_at
 *   Any other change fails: body, dates, tags, title, other existing fields,
 *   additions, deletions, and renames.
 *
 * Translations:
 *   src/translations/en may not change.
 *   src/data/blog-translations-en.json may change sourceSha only. The new value
 *   must equal `git hash-object` of the corresponding Korean source
 *   (src/content/blog/<id>.md or .mdx). Any other manifest change fails.
 *
 * Opt-in for an intentional content edit:
 *   QA_UPDATES_ALLOW_CONTENT=1
 *   or the pull request label `qa-updates-allow-content`.
 *   This script reads that label from the GitHub event file (GITHUB_EVENT_PATH).
 *   A workflow may instead check the label and set the environment variable.
 *   Do not add a `schedule:` trigger for that job. Example:
 *     if: contains(github.event.pull_request.labels.*.name, 'qa-updates-allow-content')
 *     run: echo QA_UPDATES_ALLOW_CONTENT=1 >> "$GITHUB_ENV"
 *   The variable must be the exact string 1. The update-record assertions above
 *   the guard still run when the opt-in is set.
 */
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {load} from 'js-yaml';

const read = (p) => readFileSync(p, 'utf8');
const dir = 'src/content/updates';
const records = readdirSync(dir).filter((p) => p.endsWith('.json')).map((p) => ({id: p.slice(0, -5), data: JSON.parse(read(dir + '/' + p))}));
assert.ok(records.length > 0);
const date = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
const VISUAL_KINDS = ['claude-dec17-quick-write', 'claude-dec17-data-reports-efs', 'workspace-vids-doc-pdf-options', 'workspace-vids-rollout', 'gemini-notebook-rename', 'gemini-notebook-sync', 'claude-science-access', 'claude-science-surfaces', 'meet-hardware-agenda', 'meet-translate-latency', 'chatgpt-dots-availability', 'chatgpt-dots-activity', 'chatgpt-plugin-edit', 'claude-inference-file-checks', 'chatgpt-plugin-edit-paths', 'claude-file-checks-admin', 'chatgpt-composer-predictions', 'chatgpt-composer-predictions-flow', 'forms-shared-drive-upload', 'forms-shared-drive-folders', 'sheets-canvas-languages', 'sheets-canvas-language-flow', 'gemini-notebook-comics', 'gemini-notebook-comics-steps', 'gemini-nano-banana-3', 'gemini-custom-style-flow', 'pics-nano-banana-3', 'pics-layer-editing', 'meet-notes-languages', 'meet-notes-format-by-language', 'chatgpt-dot-email', 'chatgpt-real-estate-agent', 'claude-slack-tag-ga', 'claude-quickbooks-plugin', 'claude-plugins-page-enterprise', 'claude-tag-github-readonly', 'chatgpt-health-labs-appointments', 'claude-duet-and-dec9-changes', 'gemini-notebook-usage-metrics', 'chatgpt-health-labs-flow', 'claude-duet-status', 'gemini-notebook-metrics-access', 'chatgpt-astra-6-3', 'chatgpt-astra-media-notes', 'chatgpt-voice-retired', 'claude-dispatch-retired', 'claude-dispatch-data-paths', 'chatgpt-images-shop', 'chatgpt-images-shop-scope', 'gemini-plugins-app', 'gemini-plugins-initial-three', 'gemini-agent-tab', 'chatgpt-chat-work-unified', 'claude-chats-into-projects', 'workspace-studio-step-approval', 'gemini-agent-scope', 'chatgpt-skydive-mac', 'claude-admin-home-router', 'workspace-studio-triggers-headers', 'gemini-mac-computer-use-free', 'gemini-mac-apple-apps-files', 'chatgpt-dot-email-plus-flow', 'chatgpt-read-aloud-legacy-window', 'claude-code-dec15-surfaces', 'claude-profiles-salesforce-plans', 'gemini-notebook-immersive-audio-formats', 'gemini-notebook-immersive-audio-examples', 'claude-dec16-plugin-platform', 'claude-dec16-m365-mcp', 'workspace-gemini-business-opt-in', 'workspace-chat-agent-streaming-sessions', 'workspace-antigravity-signin-admin', 'workspace-ai-discovery-hub', 'chatgpt-dec18-voice-live', 'chatgpt-dec18-voice-share', 'chatgpt-dec17-dot-watch', 'chatgpt-dec17-iphone-plugins', 'claude-dec18-browser-credentials', 'claude-dec18-proxy-automode-tags', 'workspace-dec18-helium-vids', 'workspace-dec18-chat-agents-mcp', 'claude-dec19-developer-surfaces', 'claude-dec19-admin-controls', 'claude-dec21-models-3d-duet', 'claude-dec21-api-admin', 'chatgpt-dec22-dot-meeting', 'chatgpt-dec22-dot-meeting-notes', 'claude-dec22-project-messages', 'claude-dec22-platform-resume', 'perplexity-dec22-engineering-helium', 'perplexity-dec22-office-edit', 'chatgpt-dec23-sound-layers', 'chatgpt-dec23-sound-scope'];
const hosts = new Set(['blog.google', 'workspaceupdates.googleblog.com', 'workspace.google.com', 'support.google.com', 'support.claude.com', 'help.openai.com', 'gemini.google', 'claude.com', 'platform.claude.com', 'www.perplexity.ai', 'perplexity.ai']);
for (const {id, data: d} of records) {
	assert.ok(/^\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)+$/.test(id) && id.startsWith(d.officialDate + '-'), id);
	for (const k of ['title', 'description', 'tool']) assert.ok(typeof d[k] === 'string' && d[k].trim(), id + ' ' + k);
	assert.ok(date(d.date) && date(d.officialDate) && d.officialDate <= d.date, id);
	if (d.updatedDate !== undefined) assert.ok(date(d.updatedDate) && d.updatedDate >= d.date, id);
	for (const k of ['tool_former_names', 'change_types', 'before', 'after', 'impact', 'visual', 'related_post_ids']) assert.ok(Array.isArray(d[k]) && d[k].every((x) => typeof x === 'string' && x.trim()) && new Set(d[k]).size === d[k].length, id + ' ' + k);
	for (const k of ['change_types', 'before', 'after', 'impact', 'visual']) assert.ok(d[k].length > 0, id + ' ' + k);
	assert.ok(d.change_types.every((x) => ['명칭', '인터페이스', '기능추가', '종료'].includes(x)));
	assert.ok(d.visual.every((x) => VISUAL_KINDS.includes(x)));
	assert.equal(typeof d.draft, 'boolean');
	assert.ok(Array.isArray(d.official_sources) && d.official_sources.length > 0);
	for (const s of d.official_sources) {
		const u = new URL(s.url);
		assert.ok(u.protocol === 'https:' && hosts.has(u.hostname) && !u.username && !u.password && !u.port && typeof s.title === 'string' && s.title.trim() && (s.publishedAt === null || date(s.publishedAt)), id + ' source');
	}
	for (const p of d.related_post_ids) assert.ok(/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(p) && ['md', 'mdx'].some((ext) => existsSync('src/content/blog/' + p + '.' + ext)), id + ' related post');
}
const first = records.find((r) => r.id === '2026-07-16-gemini-notebook-rename');
assert.ok(first && !first.data.draft && first.data.visual.length === 2 && first.data.official_sources.length === 6);
assert.ok(first.data.after.some((x) => x.includes('2026-12-03 15:36(KST)') && x.includes('HTTP 301') && x.includes('notebooklm.google.com은 notebook.google.com') && x.includes('support.google.com/notebooklm은 support.google.com/gemininotebook')));
assert.ok(!first.data.after.some((x) => x.includes('확인 필요')), 'entry must not leave the 301 check unresolved');

const CLASSIFICATION_KEYS = new Set([
	'difficulty_level', 'primary_audience', 'audiences', 'learning_goals',
	'freshness_type', 'practice_type', 'prerequisites', 'classification_status', 'reviewed_at',
]);
const BLOG_PREFIX = 'src/content/blog/';
const EN_PREFIX = 'src/translations/en/';
const MANIFEST = 'src/data/blog-translations-en.json';
const CONTENT_LABEL = 'qa-updates-allow-content';
const WATCHED = ['src/content/blog', 'src/translations/en', MANIFEST];
const GIT_IDENTITY = ['-c', 'user.email=qa-updates@example.com', '-c', 'user.name=qa-updates', '-c', 'commit.gpgsign=false'];

function gitRaw(cwd, args) {
	try {
		return execFileSync('git', args, {
			cwd,
			encoding: 'utf8',
			maxBuffer: 16 * 1024 * 1024,
			env: {...process.env, GIT_TERMINAL_PROMPT: '0'},
			stdio: ['ignore', 'pipe', 'pipe'],
		});
	} catch (error) {
		const stderr = typeof error.stderr === 'string' ? error.stderr : error.stderr?.toString?.() ?? '';
		const failure = new Error(`git ${args.join(' ')} failed${stderr.trim() ? `: ${stderr.trim()}` : ''}`);
		failure.status = error.status;
		throw failure;
	}
}

function gitText(cwd, args) {
	return gitRaw(cwd, args).trim();
}

function gitOptional(cwd, args) {
	try {
		return gitText(cwd, args);
	} catch {
		return null;
	}
}

function canon(value) {
	if (value instanceof Date) {
		const iso = value.toISOString();
		return iso.endsWith('T00:00:00.000Z') ? iso.slice(0, 10) : iso;
	}
	if (Array.isArray(value)) return value.map(canon);
	if (value && typeof value === 'object') {
		const out = {};
		for (const key of Object.keys(value).sort()) out[key] = canon(value[key]);
		return out;
	}
	return value;
}

function splitPost(source) {
	const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
	if (!match) return {data: {}, body: source};
	let data;
	try {
		data = load(match[1]);
	} catch (error) {
		return {error: `frontmatter YAML is invalid (${error.message})`};
	}
	if (!data || typeof data !== 'object' || Array.isArray(data)) return {error: 'frontmatter is not a mapping'};
	return {data, body: source.slice(match[0].length)};
}

function meaningfulFrontmatter(data) {
	const out = {};
	for (const key of Object.keys(data).sort()) {
		if (!CLASSIFICATION_KEYS.has(key)) out[key] = canon(data[key]);
	}
	return out;
}

function postErrors(file, before, after) {
	if (before.error) return [`${file}: baseline ${before.error}`];
	if (after.error) return [`${file}: ${after.error}`];
	const errors = [];
	if (before.body !== after.body) errors.push(`${file}: body changed`);
	const previous = meaningfulFrontmatter(before.data);
	const current = meaningfulFrontmatter(after.data);
	for (const key of [...new Set([...Object.keys(previous), ...Object.keys(current)])].sort()) {
		if (!Object.hasOwn(previous, key)) errors.push(`${file}: frontmatter field "${key}" added`);
		else if (!Object.hasOwn(current, key)) errors.push(`${file}: frontmatter field "${key}" removed`);
		else if (JSON.stringify(previous[key]) !== JSON.stringify(current[key])) errors.push(`${file}: frontmatter field "${key}" changed`);
	}
	return errors;
}

function koHash(cwd, id) {
	if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(id)) return null;
	for (const ext of ['.md', '.mdx']) {
		const file = `src/content/blog/${id}${ext}`;
		if (!existsSync(path.join(cwd, file))) continue;
		const hash = gitOptional(cwd, ['hash-object', '--', file]);
		if (hash) return hash;
	}
	return null;
}

function plainObject(value) {
	return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function manifestErrors(cwd, beforeText, afterText) {
	let before;
	let after;
	try {
		before = JSON.parse(beforeText);
	} catch {
		return ['blog-translations-en.json: baseline JSON is invalid'];
	}
	try {
		after = JSON.parse(afterText);
	} catch {
		return ['blog-translations-en.json: JSON is invalid'];
	}
	if (!plainObject(before) || !plainObject(after)) return ['blog-translations-en.json: expected an object'];
	const errors = [];
	for (const id of [...new Set([...Object.keys(before), ...Object.keys(after)])].sort()) {
		if (!Object.hasOwn(before, id)) {
			errors.push(`blog-translations-en.json: entry added: ${id}`);
			continue;
		}
		if (!Object.hasOwn(after, id)) {
			errors.push(`blog-translations-en.json: entry removed: ${id}`);
			continue;
		}
		if (!plainObject(before[id]) || !plainObject(after[id])) {
			errors.push(`blog-translations-en.json: entry ${id} is not an object`);
			continue;
		}
		for (const key of [...new Set([...Object.keys(before[id]), ...Object.keys(after[id])])].sort()) {
			if (key === 'sourceSha') {
				if (before[id].sourceSha === after[id].sourceSha) continue;
				const expected = koHash(cwd, id);
				if (!expected || after[id].sourceSha !== expected) {
					errors.push(`blog-translations-en.json: sourceSha for ${id} is ${JSON.stringify(after[id].sourceSha)}, expected git hash-object ${expected ?? '(missing Korean source)'}`);
				}
				continue;
			}
			if (!Object.hasOwn(before[id], key)) errors.push(`blog-translations-en.json: ${id} field "${key}" added`);
			else if (!Object.hasOwn(after[id], key)) errors.push(`blog-translations-en.json: ${id} field "${key}" removed`);
			else if (JSON.stringify(before[id][key]) !== JSON.stringify(after[id][key])) errors.push(`blog-translations-en.json: ${id} field "${key}" changed`);
		}
	}
	return errors;
}

function parseNameStatus(raw) {
	const parts = raw.split('\0').filter((part) => part.length > 0);
	const entries = [];
	for (let index = 0; index < parts.length;) {
		const token = parts[index++];
		const kind = token[0];
		if (kind === 'R' || kind === 'C') entries.push({status: kind, from: parts[index++], to: parts[index++]});
		else entries.push({status: kind, file: parts[index++]});
	}
	return entries;
}

function collectContentErrors(cwd, baseline) {
	const entries = parseNameStatus(gitRaw(cwd, ['diff', '-z', '--name-status', '--find-renames', baseline, '--', ...WATCHED]));
	const untracked = gitRaw(cwd, ['ls-files', '-z', '--others', '--exclude-standard', '--', ...WATCHED]).split('\0').filter(Boolean);
	for (const file of untracked) entries.push({status: 'A', file});
	const errors = [];
	for (const entry of entries) {
		if (entry.status === 'R' || entry.status === 'C') {
			errors.push(`rename or copy is not allowed: ${entry.from} -> ${entry.to}`);
			continue;
		}
		const file = entry.file;
		if (!file || entry.status === 'D') {
			errors.push(`deleted: ${file ?? '(unknown path)'}`);
			continue;
		}
		if (entry.status === 'A') {
			errors.push(`added: ${file}`);
			continue;
		}
		if (entry.status !== 'M') {
			errors.push(`unsupported change ${entry.status}: ${file}`);
			continue;
		}
		if (file.startsWith(EN_PREFIX)) {
			errors.push(`${file}: translation file change is not allowed`);
			continue;
		}
		if (file === MANIFEST) {
			errors.push(...manifestErrors(cwd, gitRaw(cwd, ['show', `${baseline}:${file}`]), readFileSync(path.join(cwd, file), 'utf8')));
			continue;
		}
		if (file.startsWith(BLOG_PREFIX) && /\.(md|mdx)$/.test(file)) {
			errors.push(...postErrors(file, splitPost(gitRaw(cwd, ['show', `${baseline}:${file}`])), splitPost(readFileSync(path.join(cwd, file), 'utf8'))));
			continue;
		}
		errors.push(`${file}: change is not allowed`);
	}
	return errors;
}

function applyContentGuard(cwd, baseline, allow) {
	const errors = collectContentErrors(cwd, baseline);
	if (errors.length && !allow) {
		throw new Error(['qa:updates content guard failed:', ...errors.map((error) => `- ${error}`), 'Intentional content edits require QA_UPDATES_ALLOW_CONTENT=1 or the pull request label qa-updates-allow-content.'].join('\n'));
	}
	return errors.length ? 'opt-in' : 'pass';
}

function contentEditAllowed(env = process.env) {
	if (env.QA_UPDATES_ALLOW_CONTENT === '1') return true;
	const eventPath = env.GITHUB_EVENT_PATH;
	if (!eventPath || !existsSync(eventPath)) return false;
	try {
		const event = JSON.parse(readFileSync(eventPath, 'utf8'));
		const labels = event.pull_request?.labels ?? [];
		return labels.some((label) => (typeof label === 'string' ? label : label?.name) === CONTENT_LABEL);
	} catch {
		return false;
	}
}

function contentGuardStatus(cwd, baseline, env) {
	if (contentEditAllowed(env)) return 'opt-in';
	applyContentGuard(cwd, baseline, false);
	return 'pass';
}

function isOnMain(cwd, env) {
	if (env.GITHUB_BASE_REF) return false;
	if (env.GITHUB_REF === 'refs/heads/main') return true;
	const branch = gitOptional(cwd, ['rev-parse', '--abbrev-ref', 'HEAD']);
	if (branch === 'main') return true;
	if (branch === 'HEAD') {
		const head = gitOptional(cwd, ['rev-parse', 'HEAD']);
		const originMain = gitOptional(cwd, ['rev-parse', 'origin/main']);
		return Boolean(head && originMain && head === originMain);
	}
	return false;
}

function ensureRemote(cwd, baseRef) {
	const remote = `origin/${baseRef}`;
	if (gitOptional(cwd, ['rev-parse', '--verify', '--quiet', `${remote}^{commit}`])) return remote;
	gitRaw(cwd, ['fetch', 'origin', `+refs/heads/${baseRef}:refs/remotes/origin/${baseRef}`, '--depth=50']);
	if (!gitOptional(cwd, ['rev-parse', '--verify', '--quiet', `${remote}^{commit}`])) {
		throw new Error(`qa:updates could not fetch origin/${baseRef}. Set GITHUB_BASE_REF to the base branch or fetch it before running.`);
	}
	return remote;
}

function deepen(cwd, baseRef) {
	if (baseRef) gitRaw(cwd, ['fetch', 'origin', `+refs/heads/${baseRef}:refs/remotes/origin/${baseRef}`, '--deepen=200']);
	else gitRaw(cwd, ['fetch', '--deepen=200', 'origin']);
}

function resolveMergeBase(cwd, baseRef) {
	const remote = ensureRemote(cwd, baseRef);
	for (let attempt = 0; attempt < 7; attempt++) {
		const base = gitOptional(cwd, ['merge-base', 'HEAD', remote]);
		if (base) return base;
		if (attempt === 6) break;
		try {
			if (attempt === 5) gitRaw(cwd, ['fetch', '--unshallow', 'origin']);
			else {
				try { deepen(cwd, baseRef); } catch { /* The next probe reports a missing merge-base. */ }
				try { deepen(cwd); } catch { /* HEAD may already contain the fork point. */ }
			}
		} catch { /* An unshallow of a complete clone still falls through to merge-base. */ }
	}
	throw new Error(`qa:updates could not compute the merge-base with origin/${baseRef}. Fetch the base branch history and rerun.`);
}

function ensureRev(cwd, rev) {
	if (gitOptional(cwd, ['rev-parse', '--verify', '--quiet', `${rev}^{commit}`])) return;
	try { deepen(cwd); } catch { /* A non-shallow clone already has the parent. */ }
	if (!gitOptional(cwd, ['rev-parse', '--verify', '--quiet', `${rev}^{commit}`])) {
		throw new Error(`qa:updates could not resolve ${rev} after fetching. A shallow clone of main needs the parent commit.`);
	}
}

function resolveBaseline(cwd = process.cwd(), env = process.env) {
	if (isOnMain(cwd, env)) {
		ensureRev(cwd, 'HEAD~1');
		return gitText(cwd, ['rev-parse', 'HEAD~1']);
	}
	return resolveMergeBase(cwd, env.GITHUB_BASE_REF || 'main');
}

function withTemp(prefix, run) {
	const directory = mkdtempSync(path.join(tmpdir(), prefix));
	try {
		return run(directory);
	} finally {
		rmSync(directory, {recursive: true, force: true});
	}
}

function commitFile(cwd, message) {
	gitRaw(cwd, ['add', '-A']);
	gitRaw(cwd, [...GIT_IDENTITY, 'commit', '-m', message]);
}

function resetWorktree(cwd, baseline) {
	gitRaw(cwd, ['reset', '--hard', baseline]);
	gitRaw(cwd, ['clean', '-fd']);
}

function samplePost() {
	return [
		'---',
		'difficulty_level: 1',
		'primary_audience: "general"',
		'audiences: ["general"]',
		'learning_goals: ["understand"]',
		'freshness_type: "evergreen"',
		'practice_type: "reading"',
		'prerequisites: []',
		'classification_status: "auto_classified"',
		'reviewed_at: "2026-12-01"',
		'title: "Sample"',
		'date: 2026-01-02',
		'updatedDate: 2026-01-03',
		'tags: [one]',
		'description: "Desc"',
		'---',
		'',
		'Body line.',
		'',
	].join('\n');
}

function writeSampleRepo(cwd) {
	gitRaw(cwd, ['init', '-b', 'main']);
	const post = path.join(cwd, 'src/content/blog/sample/post.md');
	const english = path.join(cwd, 'src/translations/en/sample/post.md');
	mkdirSync(path.dirname(post), {recursive: true});
	mkdirSync(path.dirname(english), {recursive: true});
	mkdirSync(path.join(cwd, 'src/data'), {recursive: true});
	writeFileSync(post, samplePost());
	writeFileSync(english, '---\ntranslation: en\n---\n\nEnglish body.\n');
	const hash = gitText(cwd, ['hash-object', '--', 'src/content/blog/sample/post.md']);
	writeFileSync(path.join(cwd, MANIFEST), `${JSON.stringify({'sample/post': {sourceSha: hash, title: 'Sample', description: 'Desc', tags: ['one']}}, null, 2)}\n`);
	commitFile(cwd, 'base');
	return gitText(cwd, ['rev-parse', 'HEAD']);
}

function readRepoFile(cwd, file) {
	return readFileSync(path.join(cwd, file), 'utf8');
}

function writeRepoFile(cwd, file, contents) {
	writeFileSync(path.join(cwd, file), contents);
}

function runContentCases(rows) {
	withTemp('qa-updates-content-', (cwd) => {
		const baseline = writeSampleRepo(cwd);
		const post = 'src/content/blog/sample/post.md';
		const expectOutcome = (name, expected, mutate, pattern) => {
			resetWorktree(cwd, baseline);
			mutate();
			let outcome = 'pass';
			let errors = [];
			try {
				errors = collectContentErrors(cwd, baseline);
				if (errors.length) outcome = 'fail';
			} catch (error) {
				outcome = 'fail';
				errors = [error.message];
			}
			rows.push({name, outcome, expected});
			assert.equal(outcome, expected, `${name}: expected ${expected}, got ${outcome}\n${errors.join('\n')}`);
			if (pattern) assert.match(errors.join('\n'), pattern, `${name}: ${errors.join('\n')}`);
			console.log(`${name}: ${outcome} (expected ${expected})`);
		};

		expectOutcome('classification-only', 'pass', () => {
			writeRepoFile(cwd, post, readRepoFile(cwd, post)
				.replace('difficulty_level: 1', 'difficulty_level: 4')
				.replace('primary_audience: "general"', 'primary_audience: "learner"')
				.replace('reviewed_at: "2026-12-01"\n', ''));
		});
		expectOutcome('body', 'fail', () => {
			writeRepoFile(cwd, post, readRepoFile(cwd, post).replace('Body line.', 'Body line changed.'));
		}, /body changed/);
		expectOutcome('date', 'fail', () => {
			writeRepoFile(cwd, post, readRepoFile(cwd, post).replace(/^date:.*$/m, 'date: 2026-06-01'));
		}, /frontmatter field "date" changed/);
		expectOutcome('updated-date', 'fail', () => {
			writeRepoFile(cwd, post, readRepoFile(cwd, post).replace(/^updatedDate:.*$/m, 'updatedDate: 2026-08-01'));
		}, /frontmatter field "updatedDate" changed/);
		expectOutcome('tags', 'fail', () => {
			writeRepoFile(cwd, post, readRepoFile(cwd, post).replace('tags: [one]', 'tags: [two]'));
		}, /frontmatter field "tags" changed/);
		expectOutcome('title', 'fail', () => {
			writeRepoFile(cwd, post, readRepoFile(cwd, post).replace('title: "Sample"', 'title: "Other"'));
		}, /frontmatter field "title" changed/);
		expectOutcome('matching-sourceSha', 'pass', () => {
			writeRepoFile(cwd, post, readRepoFile(cwd, post).replace('difficulty_level: 1', 'difficulty_level: 3'));
			const hash = gitText(cwd, ['hash-object', '--', post]);
			const manifest = JSON.parse(readRepoFile(cwd, MANIFEST));
			manifest['sample/post'].sourceSha = hash;
			writeRepoFile(cwd, MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
		});
		expectOutcome('wrong-sourceSha', 'fail', () => {
			const manifest = JSON.parse(readRepoFile(cwd, MANIFEST));
			manifest['sample/post'].sourceSha = '0'.repeat(40);
			writeRepoFile(cwd, MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
		}, /sourceSha for sample\/post/);
		expectOutcome('translation-title', 'fail', () => {
			const manifest = JSON.parse(readRepoFile(cwd, MANIFEST));
			manifest['sample/post'].title = 'Changed';
			writeRepoFile(cwd, MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`);
		}, /field "title" changed/);
		expectOutcome('translation-markdown', 'fail', () => {
			writeRepoFile(cwd, 'src/translations/en/sample/post.md', '---\ntranslation: en\n---\n\nEnglish body changed.\n');
		}, /translation file change is not allowed/);
		expectOutcome('delete', 'fail', () => {
			rmSync(path.join(cwd, post));
		}, /deleted: src\/content\/blog\/sample\/post\.md/);
		expectOutcome('rename', 'fail', () => {
			gitRaw(cwd, ['mv', post, 'src/content/blog/sample/renamed.md']);
		}, /rename or copy is not allowed|deleted:|added:/);
		expectOutcome('add', 'fail', () => {
			writeRepoFile(cwd, 'src/content/blog/sample/new.md', samplePost());
		}, /added: src\/content\/blog\/sample\/new\.md/);

		resetWorktree(cwd, baseline);
		writeRepoFile(cwd, post, readRepoFile(cwd, post).replace('Body line.', 'Body line edited on purpose.'));
		const violations = collectContentErrors(cwd, baseline);
		assert.ok(violations.some((error) => error.includes('body changed')), violations.join('\n'));
		assert.equal(contentGuardStatus(cwd, baseline, {QA_UPDATES_ALLOW_CONTENT: '1'}), 'opt-in');
		const eventPath = path.join(cwd, 'event.json');
		writeFileSync(eventPath, JSON.stringify({pull_request: {labels: [{name: CONTENT_LABEL}]}}));
		assert.equal(contentGuardStatus(cwd, baseline, {GITHUB_EVENT_PATH: eventPath}), 'opt-in');
		assert.equal(contentEditAllowed({QA_UPDATES_ALLOW_CONTENT: 'true'}), false);
		assert.equal(contentEditAllowed({QA_UPDATES_ALLOW_CONTENT: '1', GITHUB_EVENT_PATH: path.join(cwd, 'missing-event.json')}), true);
		writeFileSync(eventPath, JSON.stringify({pull_request: {labels: [{name: 'other'}]}}));
		assert.throws(() => contentGuardStatus(cwd, baseline, {GITHUB_EVENT_PATH: eventPath}));
		assert.throws(() => contentGuardStatus(cwd, baseline, {}));
		rows.push({name: 'opt-in', outcome: 'pass', expected: 'pass'});
		console.log('opt-in: pass (expected pass)');
	});
}

function runBaselineCases(rows) {
	withTemp('qa-updates-baseline-', (root) => {
		const bare = path.join(root, 'origin.git');
		const work = path.join(root, 'work');
		gitRaw(root, ['init', '-b', 'main', work]);
		for (let index = 1; index <= 5; index++) {
			writeFileSync(path.join(work, 'note.txt'), `main ${index}\n`);
			commitFile(work, `main ${index}`);
		}
		gitRaw(root, ['init', '--bare', '-b', 'main', bare]);
		gitRaw(work, ['remote', 'add', 'origin', bare]);
		gitRaw(work, ['push', 'origin', 'main']);
		const mainTip = gitText(work, ['rev-parse', 'HEAD']);
		const mainParent = gitText(work, ['rev-parse', 'HEAD~1']);
		gitRaw(work, ['checkout', '-b', 'feature']);
		writeFileSync(path.join(work, 'note.txt'), 'feature 1\n');
		commitFile(work, 'feature 1');
		writeFileSync(path.join(work, 'note.txt'), 'feature 2\n');
		commitFile(work, 'feature 2');
		gitRaw(work, ['push', 'origin', 'feature']);
		const fork = gitText(work, ['merge-base', 'HEAD', 'main']);
		assert.equal(fork, mainTip);

		gitRaw(work, ['checkout', 'main']);
		assert.equal(resolveBaseline(work, {}), mainParent, 'main uses HEAD~1');
		rows.push({name: 'baseline-on-main', outcome: 'pass', expected: 'pass'});
		console.log('baseline-on-main: pass (expected pass)');

		gitRaw(work, ['checkout', 'feature']);
		assert.equal(resolveBaseline(work, {GITHUB_BASE_REF: 'main'}), fork);
		assert.notEqual(resolveBaseline(work, {GITHUB_BASE_REF: 'main'}), gitText(work, ['rev-parse', 'HEAD~1']));
		rows.push({name: 'baseline-merge-base', outcome: 'pass', expected: 'pass'});
		console.log('baseline-merge-base: pass (expected pass)');

		gitRaw(work, ['checkout', 'main']);
		assert.equal(resolveBaseline(work, {GITHUB_BASE_REF: 'main'}), mainTip, 'a PR ref stays on the merge-base even when the branch is main');
		rows.push({name: 'baseline-pr-ref', outcome: 'pass', expected: 'pass'});
		console.log('baseline-pr-ref: pass (expected pass)');

		const shallowMain = path.join(root, 'shallow-main');
		gitRaw(root, ['clone', '--no-local', '--depth', '1', '--branch', 'main', bare, shallowMain]);
		assert.equal(gitOptional(shallowMain, ['rev-parse', '--verify', '--quiet', 'HEAD~1']), null);
		assert.equal(resolveBaseline(shallowMain, {GITHUB_REF: 'refs/heads/main'}), mainParent);
		rows.push({name: 'baseline-shallow-main', outcome: 'pass', expected: 'pass'});
		console.log('baseline-shallow-main: pass (expected pass)');

		const shallowFeature = path.join(root, 'shallow-feature');
		gitRaw(root, ['clone', '--no-local', '--depth', '1', '--branch', 'feature', bare, shallowFeature]);
		assert.equal(resolveBaseline(shallowFeature, {GITHUB_BASE_REF: 'main'}), fork);
		rows.push({name: 'baseline-shallow-feature', outcome: 'pass', expected: 'pass'});
		console.log('baseline-shallow-feature: pass (expected pass)');
	});
}

function runSelfTests() {
	const rows = [];
	runContentCases(rows);
	runBaselineCases(rows);
	console.log(JSON.stringify({qaUpdatesSelfTest: Object.fromEntries(rows.map((row) => [row.name, row.outcome]))}));
	return rows;
}

const selfTestRows = runSelfTests();

const override = process.argv.find((arg) => arg.startsWith('--baseline='))?.slice('--baseline='.length);
const allowContent = contentEditAllowed();
let contentGuard = 'pass';
let baselineCommit = null;
if (allowContent) contentGuard = 'opt-in';
else {
	baselineCommit = override ?? resolveBaseline();
	assert.match(baselineCommit, /^[a-f0-9]{40}$/);
	contentGuard = applyContentGuard(process.cwd(), baselineCommit, false);
}

if (process.argv.includes('--rendered')) {
	const xml = readdirSync('dist').filter((p) => /^sitemap-\d+\.xml$/.test(p)).map((p) => read('dist/' + p)).join('');
	for (const route of ['/updates/', ...records.filter((x) => !x.data.draft).map((x) => '/updates/' + x.id + '/')]) {
		const html = read('dist' + route + 'index.html');
		assert.ok(html.includes('rel="canonical" href="https://sreborn.net' + route + '"') && !html.includes('content="noindex"'), route);
		assert.ok(xml.includes('<loc>https://sreborn.net' + route + '</loc>'), route + ' sitemap');
		assert.ok(!existsSync('dist/en' + route + 'index.html'), route + ' no EN');
		if (route !== '/updates/') assert.ok(html.includes('"@type":"Article"') && html.includes('data-update-article') && (html.match(/data-update-figure=/g) || []).length >= 2, route);
	}
	const post = read('dist/blog/ai-tools-general/notebooklm-source-grounded-notes/index.html');
	assert.ok(post.includes('data-tool-update-link') && post.includes('/updates/2026-07-16-gemini-notebook-rename/') && post.includes('이 글에서 다룬 NotebookLM의 이후 변동사항 보기'));
	const en = read('dist/en/blog/ai-tools-general/notebooklm-source-grounded-notes/index.html');
	assert.ok(en.includes('data-tool-update-link') && en.includes('/updates/2026-07-16-gemini-notebook-rename/') && en.includes('Read subsequent changes to NotebookLM (KO)'));
	assert.ok(!read('dist/blog/aerini/what-is-ai/index.html').includes('data-tool-update-link'));
}
console.log(JSON.stringify({
	updates: records.length,
	sourceValidation: 'pass',
	baseline: 'pass',
	contentGuard,
	baselineCommit,
	selfTest: selfTestRows.length,
	rendered: process.argv.includes('--rendered') ? 'pass' : 'not requested',
}));
