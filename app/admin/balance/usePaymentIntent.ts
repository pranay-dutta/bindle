"use client"
import { API_ROUTES } from "@/constants"
import { useEffect, useState } from "react"
import Stripe from "stripe"

type PaymentIntent = {
  data: Stripe.PaymentIntent[]
  hasMore: boolean
}

/** Custom hook to fetch payment intents from the server with pagination support. */
const usePaymentIntent = (limit: number, starting_after?: string) => {
  const [data, setData] = useState<PaymentIntent>({ data: [], hasMore: false })

  useEffect(() => {
    const fetchPaymentIntents = async () => {
      try {
        const response = await fetch(
          `${API_ROUTES.admin.paymentIntents}?limit=${limit}&starting_after=${starting_after || ""}`
        )
        const result = await response.json()
        setData({ data: result.data, hasMore: result.has_more })
      } catch (error) {
        console.error("Error fetching payment intents:", error)
      }
    }
    fetchPaymentIntents()
  }, [limit, starting_after])

  return data
}

export default usePaymentIntent
