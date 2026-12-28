export type AdminOrdersPageProps = {
  searchParams: Promise<{
    page?: string
    sort_by?: "createdAt" | "totalPrice" | "userId"
    order?: "asc" | "desc"
  }>
}
