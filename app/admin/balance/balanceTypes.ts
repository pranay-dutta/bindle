export type PaymentIntentPaginationProps = {
  page: number
  hasMore: boolean
  onPageChange: (direction: "prev" | "next") => void
}
