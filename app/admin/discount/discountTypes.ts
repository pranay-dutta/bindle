export type DiscountSubmissionFormProps = {
  bookIds: string[]
  openPanel: boolean
  setOpenPanel: (isOpen: boolean) => void
  setSubmitted: (isSubmitted: boolean) => void
  setSelectedBooks: (selectedBooks: Set<string>) => void
}
