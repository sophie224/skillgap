import { createClient } from 'npm:@supabase/supabase-js@2'

const MAX_TEXT_LENGTH = 20000
const REQUIRED_LEVEL = 70
const SENIOR_REQUIRED_LEVEL = 80
const NICE_TO_HAVE_LEVEL = 50

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const ALIASES: Record<string, string[]> = {
  react: ['react', 'react.js', 'reactjs'],
  typescript: ['typescript'],
  javascript: ['javascript', 'js', 'es6', 'ecmascript'],
  'html-css': ['html', 'css', 'html5', 'css3', 'html & css', 'sass', 'scss'],
  tailwind: ['tailwind', 'tailwind css', 'tailwindcss'],
  nextjs: ['next.js', 'nextjs', 'next js'],
  nodejs: ['node.js', 'nodejs'],
  'rest-apis': ['rest api', 'rest apis', 'restful', 'rest-api', 'rest-apis'],
  graphql: ['graphql'],
  sql: ['sql', 'sql queries'],
  postgresql: ['postgresql', 'postgres'],
  'testing-vitest': ['vitest', 'jest', 'unit tests', 'unit testing', 'automated tests', 'automated testing', 'test coverage'],
  'testing-library': ['testing library', 'react testing library'],
  playwright: ['playwright', 'cypress', 'end-to-end tests', 'e2e tests', 'e2e'],
  git: ['git', 'github', 'gitlab'],
  docker: ['docker', 'containerization'],
  'ci-cd': ['ci/cd', 'continuous integration', 'github actions'],
  figma: ['figma'],
  accessibility: ['accessibility', 'a11y', 'wcag'],
  supabase: ['supabase'],
}

const NICE_TO_HAVE_HEADING = /(nice[ -]to[ -]have|bonus|good to have|preferred|would be a plus|is a plus|are a plus)/i
const SENIOR_WORDS = /\b(senior|lead|expert|advanced|deep knowledge|strong experience)\b/i

type Skill = { id: number; name: string; slug: string }
type Mention = { start: number; end: number; skillId: number }

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function aliasPattern(alias: string) {
  return new RegExp(`(?<![\\w.#+-])${escapeRegExp(alias)}(?![\\w#+]|\\.\\w)`, 'gi')
}

function findMentions(text: string, skills: Skill[]) {
  const found: Mention[] = []
  for (const skill of skills) {
    const aliases = new Set([skill.name.toLowerCase(), ...(ALIASES[skill.slug] ?? [])])
    for (const alias of aliases) {
      for (const match of text.matchAll(aliasPattern(alias))) {
        found.push({ start: match.index, end: match.index + match[0].length, skillId: skill.id })
      }
    }
  }

  found.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start))
  const kept: Mention[] = []
  for (const mention of found) {
    const last = kept[kept.length - 1]
    if (last && mention.start < last.end) continue
    kept.push(mention)
  }
  return kept
}

function lineAt(text: string, index: number) {
  const start = text.lastIndexOf('\n', index) + 1
  const end = text.indexOf('\n', index)
  return text.slice(start, end === -1 ? text.length : end)
}

const MAX_EXTRA_HEADING_CHARACTERS = 16

function isNiceToHaveHeading(line: string) {
  const trimmed = line.trim()
  const match = NICE_TO_HAVE_HEADING.exec(trimmed)
  if (!match) return false
  return trimmed.endsWith(':') || trimmed.length - match[0].length <= MAX_EXTRA_HEADING_CHARACTERS
}

function niceToHaveStart(text: string) {
  let offset = 0
  for (const line of text.split('\n')) {
    if (isNiceToHaveHeading(line)) return offset
    offset += line.length + 1
  }
  return Number.POSITIVE_INFINITY
}

function guessTitle(text: string) {
  const firstLine = text
    .split('\n')
    .map((line) => line.trim())
    .find((line) => line.length > 0)
  return firstLine && firstLine.length <= 80 ? firstLine : ''
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })
}

Deno.serve(async (request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (request.method !== 'POST') return json({ error: 'Use POST.' }, 405)

  const authorization = request.headers.get('Authorization')
  const apiKey = request.headers.get('apikey') ?? Deno.env.get('SUPABASE_ANON_KEY')
  if (!authorization || !apiKey) return json({ error: 'Please log in again.' }, 401)

  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, apiKey, {
    global: { headers: { Authorization: authorization } },
  })
  const { data: userData, error: userError } = await supabase.auth.getUser(authorization.replace(/^Bearer\s+/i, ''))
  if (userError || !userData.user) return json({ error: 'Please log in again.' }, 401)

  let text: unknown
  try {
    ;({ text } = await request.json())
  } catch {
    return json({ error: 'Send JSON like { "text": "..." }.' }, 400)
  }
  if (typeof text !== 'string' || text.trim().length === 0) return json({ error: 'The posting text is empty.' }, 400)
  if (text.length > MAX_TEXT_LENGTH) return json({ error: `The posting is too long. The limit is ${MAX_TEXT_LENGTH} characters.` }, 400)

  const { data: skills, error } = await supabase.from('skills').select('id, name, slug')
  if (error) return json({ error: error.message }, 500)

  const mentions = findMentions(text, skills)
  const niceStart = niceToHaveStart(text)
  const title = guessTitle(text)
  const senior = SENIOR_WORDS.test(title)

  const bySkill = new Map<number, Mention[]>()
  for (const mention of mentions) bySkill.set(mention.skillId, [...(bySkill.get(mention.skillId) ?? []), mention])

  const found = skills
    .filter((skill) => bySkill.has(skill.id))
    .map((skill) => {
      const skillMentions = bySkill.get(skill.id)!
      const required = skillMentions.some(
        (mention) => mention.start < niceStart && !NICE_TO_HAVE_HEADING.test(lineAt(text as string, mention.start)),
      )
      return {
        skillId: skill.id,
        name: skill.name,
        importance: required ? 'required' : 'nice_to_have',
        requiredLevel: required ? (senior ? SENIOR_REQUIRED_LEVEL : REQUIRED_LEVEL) : NICE_TO_HAVE_LEVEL,
        firstMention: skillMentions[0].start,
      }
    })
    .sort((a, b) => a.firstMention - b.firstMention)
    .map(({ firstMention: _firstMention, ...skill }) => skill)

  return json({ title, skills: found, mentions })
})
