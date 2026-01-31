import { createFileRoute, redirect } from '@tanstack/react-router'

async function getCurrentUserFn() {
  return {
    id: 'user_123',
    email: 'test@example.com',
    name: 'Mock User',
  }
}

export const Route = createFileRoute('/_authed')({
  beforeLoad: async ({ location }) => {
    const user = await getCurrentUserFn()

    if (!user) {
      throw redirect({
        to: '/',
        search: { redirect: location.href },
      })
    }

    return { user }
  },
})
