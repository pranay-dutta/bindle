import { Box, DataList, Heading } from "@chakra-ui/react"
import type { BookWithRelations } from "./bookActions"
import { getBookDetails } from "./bookUtils"

/** Display the book details */
const BookDetails = ({ book }: { book: BookWithRelations }) => {
  const details = getBookDetails(book)
  if (details.length === 0) return null

  return (
    <Box
      mt={{ base: 9, md: 12 }}
      borderTopWidth="1px"
      borderColor="border.subtle"
      pt={{ base: 7, md: 8 }}
    >
      <Heading as="h2" fontFamily="body" fontSize="lg" fontWeight="semibold" mb={5}>
        Book details
      </Heading>
      <DataList.Root orientation="horizontal" maxW="2xl" gap={0}>
        {details.map(({ label, value }, index) => (
          <DataList.Item
            key={label}
            py={3}
            borderBottomWidth={index < details.length - 1 ? "1px" : 0}
            borderColor="border.subtle"
            gap={5}
          >
            <DataList.ItemLabel
              minW={{ base: "7rem", sm: "10rem" }}
              color="fg.muted"
              fontSize="sm"
              fontWeight="normal"
            >
              {label}
            </DataList.ItemLabel>
            <DataList.ItemValue flex="1" fontSize="sm" lineHeight="short" overflowWrap="anywhere">
              {value}
            </DataList.ItemValue>
          </DataList.Item>
        ))}
      </DataList.Root>
    </Box>
  )
}

export default BookDetails
