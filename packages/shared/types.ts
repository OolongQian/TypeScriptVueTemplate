import {z } from 'zod'

export interface HealthResponse {
    status: 'ok' | 'error'
}

// export interface Notice { 
//     id: number
//     title: string
//     content: string
//     status: 'active' | 'inactive'
//     createdAt: Date
// }

export const noticeSchema = z.object({ 
    id: z.number(), 
    title: z.string().min(8), 
    content: z.string().min(1), 
    status: z.enum(['active', 'inactive']), 
    createdAt: z.coerce.date(),
})

export type Notice = z.infer<typeof noticeSchema>; 