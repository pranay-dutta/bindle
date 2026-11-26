import { Badge, Box } from "@chakra-ui/react";
import Image from "next/image";
import type { BookWithRelations } from "./book-data";

interface Props {
  book: BookWithRelations;
  title: string;
}

const BookCover = ({ book, title }: Props) => (
  <Box position={{ lg: "sticky" }} top={{ lg: 6 }}>
    <Box
      position="relative"
      bg="bg"
      borderWidth="1px"
      borderColor="border.subtle"
      shadow="sm"
      p={4}
    >
      {book.discount > 0 && (
        <Badge
          position="absolute"
          top={4}
          right={4}
          zIndex={1}
          colorPalette="orange"
          fontSize="sm"
          px={2}
          py={1}
        >
          {book.discount}% off
        </Badge>
      )}
      <Box
        position="relative"
        aspectRatio={2 / 3}
        w="full"
        bg="bg.muted"
        overflow="hidden"
      >
        <Image
          src={book.image}
          alt={`Cover of ${title}`}
          fill
          sizes="(max-width: 1024px) 90vw, 320px"
          loading="eager"
          style={{ objectFit: "contain" }}
        />
      </Box>
    </Box>
  </Box>
);

export default BookCover;
