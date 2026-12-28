"use client"

import { ButtonGroup, IconButton, Text } from "@chakra-ui/react"
import { LuChevronLeft, LuChevronRight } from "react-icons/lu"
import { PaymentIntentPaginationProps } from "./balanceTypes"

/** Component to display pagination controls for the payment intents table. */
const PaymentIntentPagination = ({ page, hasMore, onPageChange }: PaymentIntentPaginationProps) => {
  return (
    <ButtonGroup variant="ghost" size="sm" w="full">
      <IconButton
        aria-label="Previous page"
        disabled={page === 1}
        onClick={() => onPageChange("prev")}
      >
        <LuChevronLeft />
      </IconButton>
      <Text flex="1" textAlign="center" alignSelf="center" fontFamily="monospace" fontWeight="bold">
        Page {page}
      </Text>
      <IconButton aria-label="Next page" disabled={!hasMore} onClick={() => onPageChange("next")}>
        <LuChevronRight />
      </IconButton>
    </ButtonGroup>
  )
}

export default PaymentIntentPagination
