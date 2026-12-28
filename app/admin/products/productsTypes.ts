export type ProductsPageProps = {
  searchParams: Promise<{
    page: string
    sort_by?: "title" | "price" | "author"
    order?: "asc" | "desc"
  }>
}
