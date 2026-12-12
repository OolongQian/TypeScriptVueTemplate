export interface HealthResponse {
    status: 'ok' | 'error'
}

export interface Notice { 
    id: number
    title: string
    content: string
    status: 'active' | 'inactive'
    createdAt: Date
}
