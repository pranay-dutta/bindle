import HorizontalBookSlider from "@/components/horizontalsection/HorizontalBookSlider"
import { Box, Heading } from "@chakra-ui/react"
import type { RelatedBooksProps } from "./bookTypes"

/** Displays a horizontal slider of related books */
const RelatedBooks = ({ title, books }: RelatedBooksProps) => {
  if (books.length === 0) return null

  return (
    <Box
      as="section"
      mt={{ base: 10, md: 12 }}
      borderTopWidth="1px"
      borderColor="border.subtle"
      pt={{ base: 7, md: 8 }}
    >
      <Heading
        as="h2"
        fontSize={{ base: "2xl", md: "3xl" }}
        fontWeight="medium"
        letterSpacing="-0.025em"
        lineHeight="shorter"
        textWrap="balance"
        mb={7}
      >
        {title}
      </Heading>
      <HorizontalBookSlider books={books} />
    </Box>
  )
}

export default RelatedBooks
