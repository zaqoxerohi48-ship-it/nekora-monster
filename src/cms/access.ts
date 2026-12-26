import type { Access } from 'payload'

export const isAdmin = (({ req }) => req.user?.collection === 'users') satisfies Access
