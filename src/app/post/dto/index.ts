export interface CreatePostDto {
    title: string
    content: string
    allowComments?: boolean
}

export interface UpdatePostDto {
    title?: string
    content?: string
    allowComments?: boolean
}