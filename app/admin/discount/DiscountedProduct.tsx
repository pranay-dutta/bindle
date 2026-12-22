"use client"

import { API_ROUTES } from "@/constants"
import { Book } from "@/generated/prisma/client"
import { toNormalCase } from "@/utils"
import { formatPrice, getDiscountedPrice } from "@/utils/price"
import { Box, Button, DataList, HStack, Stack } from "@chakra-ui/react"
import axios from "axios"
import Image from "next/image"
import { useRouter } from "next/navigation"

/**This component shows discounted products */
const DiscountedProduct = ({ book }: { book: Book }) => {
  const router = useRouter()
  const discountedPrice = getDiscountedPrice(book.price, book.discount)

  const stats = [
    { label: "Title", value: toNormalCase(book.title) },
    { label: "Price", value: formatPrice(book.price) },
    { label: "Discount", value: `${book.discount} %` },
    { label: "Discounted Price", value: formatPrice(discountedPrice) },
  ]

  // removes the discounted product from discount table
  const handleRevokeItem = async () => {
    try {
      await axios.post(API_ROUTES.admin.discountedProducts, {
        bookId: book.id,
      })
      router.refresh()
    } catch (error) {
      console.error("Failed to revoke item", error)
    }
  }

  return (
    <HStack gap={4}>
      <Box position="relative" width={100} height={150}>
        <Image src={book.image} alt={book.title} fill sizes="33vw" />
      </Box>
      <Stack>
        <DataList.Root
          orientation="horizontal"
          variant="bold"
          size={{ base: "sm" }}
          alignSelf="flex-start"
          gap={1}
        >
          {stats.map((item) => (
            <DataList.Item key={item.label}>
              <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
              <DataList.ItemValue>{item.value}</DataList.ItemValue>
            </DataList.Item>
          ))}
        </DataList.Root>
        <Button
          width="fit-content"
          size="sm"
          variant="subtle"
          colorPalette="red"
          borderRadius="none"
          onClick={handleRevokeItem}
        >
          Revoke discount
        </Button>
      </Stack>
    </HStack>
  )
}

export default DiscountedProduct
