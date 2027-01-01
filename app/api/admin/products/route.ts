import { requireAdmin } from "@/lib/betterauth/server"
import { prisma } from "@/lib/prisma"
import { productEditFormSchema } from "@/zod/productEditFormSchema"
import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

const updateProductSchema = productEditFormSchema.extend({
  bookId: z.string().trim().min(1, { error: "bookId is required" }),
})

const PATCH = async (req: NextRequest) => {
  try {
    const session = await requireAdmin()
    if (!session) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    let body: unknown
    try {
      body = await req.json()
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
    }

    const parsed = updateProductSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 })
    }

    const { bookId, price, discount } = parsed.data

    const existing = await prisma.book.findUnique({
      where: { id: bookId },
      select: { id: true },
    })
    if (!existing) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 })
    }

    const book = await prisma.book.update({
      where: { id: bookId },
      data: { price, discount },
      select: { id: true, price: true, discount: true },
    })

    return NextResponse.json({ book }, { status: 200 })
  } catch (error) {
    console.error("Failed to update product:", error)
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 })
  }
}

export { PATCH }
