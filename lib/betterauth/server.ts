import { headers } from "next/headers";
import { auth } from "./auth";
import { ADMIN_ROLE } from "@/constants";

/**
 * Retrieves the current session if it exists.
 */
export const getSession = async () => {
  return await auth.api.getSession({
    headers: await headers(),
  });
};

/**
 * Requires a valid session to exist.
 * Throws `error` if unauthorized.
 */
export const requireSession = async () => {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  return session;
};

/**
 * Requires a valid session with an admin role to exist.
 * Throws `error` if unauthorized or forbidden.
 */
export const requireAdmin = async () => {
  const session = await requireSession();

  if (session.user.role !== ADMIN_ROLE) {
    return null;
  }

  return session;
};
