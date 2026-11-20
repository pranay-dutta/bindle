"use client";
import { useEffect, useState } from "react";
import Stripe from "stripe";
import { API_ROUTES } from "@/constants";

type PaymentIntent = {
  data: Stripe.PaymentIntent[];
  hasMore: boolean;
};

const usePaymentIntent = (limit: number, starting_after?: string) => {
  const [data, setData] = useState<PaymentIntent>({ data: [], hasMore: false });

  useEffect(() => {
    const fetchPaymentIntents = async () => {
      try {
        const response = await fetch(
          `${API_ROUTES.admin.paymentIntents}?limit=${limit}&starting_after=${starting_after || ""}`,
        );
        const result = await response.json();
        setData({ data: result.data, hasMore: result.has_more });
      } catch (error) {
        console.error("Error fetching payment intents:", error);
      }
    };
    fetchPaymentIntents();
  }, [limit, starting_after]);

  return data;
};

export default usePaymentIntent;
