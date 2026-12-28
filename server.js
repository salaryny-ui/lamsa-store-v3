// خادم واحد يقدّم ملفات الموقع ويوفّر REST API عبر JSON Server
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import jsonServer from 'json-server'
import { hydrate } from './js/data/seed.js'

const root = path.dirname(fileURLToPath(import.meta.url))
const seedFile = path.join(root, 'data/db.json')
const dbFile = path.join(root, 'data/db.runtime.json')
const port = Number(process.env.PORT) || 3000

if (process.argv.includes('--reset') || !existsSync(dbFile)) {
  const seed = JSON.parse(readFileSync(seedFile, 'utf8'))
  writeFileSync(dbFile, JSON.stringify(hydrate(seed), null, 2))
}

const server = jsonServer.create()
server.use(jsonServer.defaults({ static: root }))
server.get('/api/health', (_req, res) => res.json({ source: 'json-server' }))
server.use('/api', jsonServer.router(dbFile))

server.listen(port, () => {
  console.log(`\nالمتجر:        http://localhost:${port}/index.html`)
  console.log(`لوحة التحكم:   http://localhost:${port}/admin.html`)
  console.log(`API:           http://localhost:${port}/api/products\n`)
})
