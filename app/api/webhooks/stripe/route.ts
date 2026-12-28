import { createOrder } from "@/app/cart/cartActions"
import { clearCart } from "@/lib/cart"
import { stripe } from "@/lib/stripe"
import { NextRequest, NextResponse } from "next/server"

const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET as string

const POST = async (request: NextRequest) => {
  if (endpointSecret && request.body) {
    const signature = request.headers.get("stripe-signature")
    try {
      const event = stripe.webhooks.constructEvent(
        await request.text(),
        signature as string,
        endpointSecret
      )
      switch (event.type) {
        case "payment_intent.succeeded":
          const { userId, cartId } = event.data.object.metadata
          const order = await createOrder(userId)
          if (!order) {
            throw new Error("Order creation failed")
          }
          await clearCart(cartId)
          console.log(`Payment for user ${userId} succeeded and order created.`)
          break
        default:
          console.log(`Unhandled event type ${event.type}.`)
      }
      return NextResponse.json("success", { status: 200 }) // Return a 200 response to acknowledge receipt of the event
    } catch (error) {
      console.error("Webhook error:", error)
      return NextResponse.json(
        { error: error instanceof Error ? error.message : "Unknown error" },
        { status: 400 }
      )
    }
  }
}
export { POST }
