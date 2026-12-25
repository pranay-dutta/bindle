export type Category = {
  name: string
  encodedName: string
}
export type CategoryPillsProps = {
  categories: Category[]
}

export type CategoryPillProps = {
  category: string
  isSelected: boolean
  onSelect: () => void
}
