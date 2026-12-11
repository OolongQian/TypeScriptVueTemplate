import { createServer } from 'node:http'

const server = createServer((req, res) => {
  if (req.url === '/hello') {
    const body = JSON.stringify({
      message: '你好',
      token: req.headers.authorization ?? '',
    })
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
    res.end(body)
    return
  }
  res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify({ message: '没有这个接口' }))
})

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error('3010 端口已被占用。先关掉上一步的 server.js，再启动这一步。')
    process.exit(1)
  }
  throw error
})

server.listen(3010, '127.0.0.1', () => {
  console.log('http://127.0.0.1:3010')
})
