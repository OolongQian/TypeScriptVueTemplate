import { createServer } from 'node:http'

const posts = [
  { id: 1, userId: 1, title: '本地服务已接通', body: '这条来自本机的 server' },
  { id: 2, userId: 1, title: '第二条', body: '刷新页面后还在' },
]
let nextId = 3

function send(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  })
  res.end(body === undefined ? '' : JSON.stringify(body))
}

const server = createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    send(res, 204)
    return
  }

  const url = new URL(req.url ?? '/', 'http://127.0.0.1')

  if (req.method === 'GET' && url.pathname === '/posts') {
    const limit = Number(url.searchParams.get('_limit'))
    const list = Number.isInteger(limit) && limit > 0 ? posts.slice(0, limit) : posts
    send(res, 200, list)
    return
  }

  if (req.method === 'POST' && url.pathname === '/posts') {
    const chunks = []
    for await (const chunk of req) chunks.push(chunk)
    let body = {}
    try {
      body = JSON.parse(Buffer.concat(chunks).toString() || '{}')
    } catch {
      send(res, 400, { message: '请求体不是 JSON' })
      return
    }
    const post = {
      id: nextId++,
      userId: Number(body.userId) || 1,
      title: String(body.title ?? ''),
      body: String(body.body ?? ''),
    }
    posts.unshift(post)
    send(res, 200, post)
    return
  }

  send(res, 404, { message: '没有这个接口' })
})

server.listen(3000, '127.0.0.1', () => {
  console.log('http://127.0.0.1:3000')
})
