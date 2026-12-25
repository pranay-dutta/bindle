import { Button } from "@chakra-ui/react"
import { CategoryPillProps } from "./categoriesTypes"

/** A pill shaped button that represents a single category */
const CategoryPill = ({ category, isSelected, onSelect }: CategoryPillProps) => (
  <Button
    rounded="full"
    size="sm"
    variant={isSelected ? "surface" : "outline"}
    colorPalette={isSelected ? "orange" : "gray"}
    fontWeight={isSelected ? "semibold" : "normal"}
    onClick={onSelect}
  >
    {category}
  </Button>
)

export default CategoryPill
