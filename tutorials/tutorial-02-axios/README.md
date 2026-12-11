# Axios 极简教程

Axios 负责一件事：帮页面向服务器要数据、交数据。

这个示例打开就会拉取帖子，也可以发表一篇。数据来自同目录的本地服务 `server/index.js`，地址是 `http://127.0.0.1:3000`。新帖子记在服务的内存里，刷新页面还在；关掉服务再打开，就回到最初的两条。

页面代码在 `vue-project` 里。建议先跑起来，再按文件往下读。

## 跑起来

开两个终端。

先启动后端：

```sh
cd tutorials/tutorial-02-axios
node server/index.js
```

终端打印 `http://127.0.0.1:3000` 之后，再启动页面：

```sh
cd tutorials/tutorial-02-axios/vue-project
npm install
npm run dev
```

浏览器打开页面终端里的地址。看到「本地服务已接通」，说明获取成功。输入标题，点「发表」，新帖子出现在最上面，说明提交成功。再点「重新加载」，新帖子还在。

页面跑在 5173，服务跑在 3000，浏览器默认会拦住这种跨端口请求。`server/index.js` 里的 `Access-Control-Allow-Origin` 就是在告诉浏览器：允许页面来访问。

## 本地服务做了什么

`server/index.js` 只用 Node 自带的 `http`，没有额外依赖。它只认两个接口，和页面里的函数一一对应：

- `GET /posts?_limit=5`：返回内存里的帖子，最多 5 条
- `POST /posts`：把请求体收成一篇新帖子，插到最前面，再把这篇返回

服务关掉再开，内存清空，列表回到文件里写死的那两条。

## 请求是怎么走的

```
App.vue          页面：什么时候请求，拿到之后显示什么
    │
    ▼
api/post.ts      接口：网址、参数、返回哪一段数据
    │
    ▼
api/http.ts      Axios 实例：服务器地址、超时、统一报错
```

页面里不写网址。网址只放在 `api` 里。

## 第 1 步：安装 Axios

`vue-project/package.json` 里已经写了依赖：

```json
"axios": "^1.13.2"
```

`npm install` 会把它装进 `node_modules`。换到一个新项目时，在那个项目目录执行：

```sh
npm install axios
```

## 第 2 步：全项目共用一个 Axios

打开 `vue-project/src/api/http.ts`。

```ts
import axios from 'axios'

export const http = axios.create({
  baseURL: 'http://127.0.0.1:3000',
  timeout: 8000,
})

http.interceptors.request.use((config) => {
  // 登录后把 token 放在这里，每个请求都会带上：
  // config.headers.Authorization = `Bearer ${token}`
  return config
})

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response) {
      return Promise.reject(new Error(`服务器返回 ${error.response.status}`))
    }
    return Promise.reject(new Error('网络异常或超时'))
  },
)
```

就看这三处：

- `axios.create` 做出一个实例。后面的接口都 `import { http }`，地址和超时只写这一次。
- `baseURL` 是公共前缀。接口函数里写 `/posts`，真实地址是 `baseURL + /posts`。
- `timeout: 8000` 表示超过 8 秒就算失败，页面不会一直停在「请求中」。

下面两个拦截器是请求出门、响应进门时的关卡。

请求拦截器现在什么都没加，只是把位置留好。登录做完之后，把 `Authorization` 那一行放开，所有请求都会带上 token。

响应拦截器分两条路。成功时原样返回 `response`，好让下一步还能写出 `const { data }`，TypeScript 也知道 `data` 是帖子。失败时收成一句中文：服务器有回应就带上状态码（例如 `服务器返回 404`），连不上或超时就是 `网络异常或超时`。

## 第 3 步：先写明帖子长什么样

打开 `vue-project/src/types/post.ts`。

```ts
export interface Post {
  id: number
  userId: number
  title: string
  body: string
}
```

服务器返回的是 JSON。这里告诉 TypeScript 每个字段的类型，写 `post.title` 时编辑器才有提示。字段要和接口实际返回的一致。

## 第 4 步：一个接口一个函数

打开 `vue-project/src/api/post.ts`。

```ts
import { http } from './http'
import type { Post } from '@/types/post'

export async function listPosts() {
  const { data } = await http.get<Post[]>('/posts', {
    params: { _limit: 5 },
  })
  return data
}

export async function createPost(title: string) {
  const { data } = await http.post<Post>('/posts', {
    title,
    body: '来自 Axios 教程的一篇帖子',
    userId: 1,
  })
  return data
}
```

`@` 就是 `src` 目录，在 `vite.config.ts` 里配的。

`listPosts` 是获取。`params` 会变成网址上的查询参数，所以实际请求是：

```
GET http://127.0.0.1:3000/posts?_limit=5
```

`_limit=5` 让本地服务最多回 5 条。

`createPost` 是提交。`post` 的第二个参数是请求体，Axios 会把它转成 JSON 发出去：

```
POST http://127.0.0.1:3000/posts
{ "title": "你写的标题", "body": "来自 Axios 教程的一篇帖子", "userId": 1 }
```

两个函数都有这三行，记住这个形状就行：

```ts
const { data } = await http.get(...)
return data
```

`await` 会等请求回来再往下走。Axios 把服务器给的内容放在 `response.data` 里。页面要的是帖子，所以函数只把 `data` 交出去。

`http.get<Post[]>` 里的 `<Post[]>` 表示：这次 `data` 是帖子数组。`http.post<Post>` 表示 `data` 是一篇帖子。

## 第 5 步：在页面里调用

打开 `vue-project/src/App.vue` 的 `<script setup>`。

```ts
import { onMounted, ref } from 'vue'
import { createPost, listPosts } from '@/api/post'
import type { Post } from '@/types/post'

const posts = ref<Post[]>([])
const title = ref('')
const loading = ref(false)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    posts.value = await listPosts()
  } catch (e) {
    error.value = e instanceof Error ? e.message : '请求失败'
  } finally {
    loading.value = false
  }
}

async function submit() {
  const text = title.value.trim()
  if (!text) {
    error.value = '先写一个标题'
    return
  }

  loading.value = true
  error.value = ''
  try {
    const created = await createPost(text)
    posts.value = [created, ...posts.value]
    title.value = ''
  } catch (e) {
    error.value = e instanceof Error ? e.message : '请求失败'
  } finally {
    loading.value = false
  }
}

onMounted(load)
```

页面上会变的数据用 `ref` 包起来，模板里直接写 `posts`、`loading`、`error`，Vue 会自动取 `.value`。

`onMounted(load)` 表示页面挂上之后立刻拉列表。

每次请求都是同一套：

1. `loading = true`，按钮禁用，并显示「请求中…」
2. `try` 里等待接口
3. `catch` 里把第 2 步收好的那句中文放到 `error`
4. `finally` 里无论成败都把 `loading` 设回 `false`

发表成功后，把新帖子接到数组最前面，输入框清空。

模板只做三件事：输入框交给 `submit`，按钮调用 `load`，用 `v-for` 把 `posts` 画出来。

```vue
<li v-for="post in posts" :key="post.id">
```

本地服务给每篇新帖子一个递增的 `id`，所以这里直接用 `post.id`。

## 换成别的后端

改 `http.ts` 里的 `baseURL`。接口函数继续写 `/posts` 这种相对路径。

需要登录时，在请求拦截器里加上：

```ts
config.headers.Authorization = `Bearer ${token}`
```

新业务就再加一个文件，例如 `src/api/user.ts`，继续 `import { http }`，仍然是 `const { data } = await http.get(...)` 然后 `return data`。
