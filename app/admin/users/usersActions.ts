import { auth } from "@/lib/betterauth/auth"
import { headers } from "next/headers"

/** Fetch users and and count using the BetterAuth API */
export const fetchAuthenticatedUsers = async (currentPage: number) => {
  const pageSize = 12

  const { total, users } = await auth.api.listUsers({
    query: {
      limit: pageSize,
      offset: (currentPage - 1) * pageSize,
    },
    headers: await headers(),
  })
  return { total, users }
}
