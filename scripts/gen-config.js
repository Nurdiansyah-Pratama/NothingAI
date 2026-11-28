const fs = require('fs')
const path = require('path')

const rootDir = path.resolve(__dirname, '..')
const envPath = path.join(rootDir, '.env')
const outPath = path.join(rootDir, 'src', 'config.js')

function parseEnv(content) {
  const result = {}
  const lines = content.split(/\r?\n/)
  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const idx = line.indexOf('=')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    let val = line.slice(idx + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    result[key] = val
  }
  return result
}

const env = fs.existsSync(envPath) ? parseEnv(fs.readFileSync(envPath, 'utf8')) : {}
const baseUrl = env.AI_BASE_URL || 'https://text.pollinations.ai/'
const sysPrompt = env.AI_SYSTEM_PROMPT || 'Jawab singkat jelas maksimal 3 kalimat dalam Bahasa Indonesia tanpa markdown: '

const output = `// AUTO-GENERATED oleh scripts/gen-config.js — JANGAN di-commit ke Git!
export const AI_BASE_URL = ${JSON.stringify(baseUrl)}
export const AI_SYSTEM_PROMPT = ${JSON.stringify(sysPrompt)}
`

fs.writeFileSync(outPath, output, 'utf8')
console.log('[gen-config] src/config.js berhasil dibuat')
