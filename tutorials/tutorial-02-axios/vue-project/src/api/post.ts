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
