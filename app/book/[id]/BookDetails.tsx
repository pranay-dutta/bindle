import { Box, DataList, Heading } from "@chakra-ui/react";
import { getBookDetails } from "./book-utils";
import type { BookWithRelations } from "./book-data";

const BookDetails = ({ book }: { book: BookWithRelations }) => {
  const details = getBookDetails(book);

  if (details.length === 0) return null;

  return (
    <Box
      bg="bg"
      borderWidth="1px"
      borderColor="border.subtle"
      shadow="sm"
      p={{ base: 5, md: 6 }}
    >
      <Heading as="h2" fontFamily="inherit" fontSize="xl" mb={4}>
        Book details
      </Heading>
      <DataList.Root orientation="horizontal">
        {details.map(({ label, value }) => (
          <DataList.Item key={label}>
            <DataList.ItemLabel>{label}</DataList.ItemLabel>
            <DataList.ItemValue>{value}</DataList.ItemValue>
          </DataList.Item>
        ))}
      </DataList.Root>
    </Box>
  );
};

export default BookDetails;
