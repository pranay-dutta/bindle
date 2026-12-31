"use client"
import { Book } from "@/interfaces"
import { Button } from "@chakra-ui/react"
import { ButtonProps } from "@chakra-ui/react"
import { Stack } from "@chakra-ui/react"

import axios, { AxiosError } from "axios"
import { useState } from "react"
import { API_ROUTES } from "@/constants"

const AddToCartButton = ({ book, ...props }: { book: Book } & ButtonProps) => {
  const [isAdded, setIsAdded] = useState(false)
  const [limitReached, setLimitReached] = useState(false)

  const onAddToCart = async () => {
    if (isAdded) return

    try {
      await axios.post(API_ROUTES.cartItem, { bookId: book.id })
      setIsAdded(true)
    } catch (error) {
      if (error instanceof AxiosError && error.response?.status === 400) {
        setLimitReached(true)
      }
      setIsAdded(false)
    }
  }
  return (
    <Stack>
      <Button
        onClick={onAddToCart}
        size="xs"
        colorPalette="orange"
        variant={isAdded ? "solid" : "subtle"}
        bg={isAdded ? "orange.700" : limitReached ? "fg.muted/10" : undefined}
        color={isAdded ? "white" : limitReached ? "fg.muted" : undefined}
        _hover={isAdded ? { bg: "orange.800" } : limitReached ? { bg: "fg.muted/10" } : undefined}
        w="max-content"
        borderRadius={0}
        {...props}
      >
        {isAdded ? "Added to Cart" : limitReached ? "Limit Reached" : "Add to Cart"}
      </Button>
    </Stack>
  )
}

export default AddToCartButton
