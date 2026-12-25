"use server"

import { API_ROUTES } from "@/constants"
import axios from "axios"
import { headers } from "next/headers"
import type { ReleasesResponse } from "./releasesTypes"

/** Fetches a page of releases using an absolute URL during server rendering. */
export const getRecentReleasesPage = async (page: number): Promise<ReleasesResponse> => {
  const requestHeaders = await headers()

  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host")
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http"

  if (!host || !protocol) {
    throw new Error("Unable to determine host or protocol for server-side request.")
  }

  const response = await axios.get<ReleasesResponse>(
    `${protocol}://${host}${API_ROUTES.releases}`,
    { params: { page } }
  )

  return response.data
}
