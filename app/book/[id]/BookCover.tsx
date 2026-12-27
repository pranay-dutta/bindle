import { Badge, Box } from "@chakra-ui/react"
import Image from "next/image"
import { BookOverview } from "./bookTypes"

const BookCover = ({ book, title }: BookOverview) => (
  <Box
    position={{ lg: "sticky" }}
    top={{ lg: 8 }}
    display="grid"
    placeItems="center"
    w="full"
    maxW={{ base: "18rem", sm: "20rem", lg: "22rem" }}
    aspectRatio={4 / 5}
    bg={{ base: "#f0f0ed", _dark: "#252525" }}
    borderWidth="1px"
    borderColor={{ base: "#e3e3df", _dark: "#363636" }}
    borderRadius="xl"
    overflow="hidden"
  >
    {book.discount > 0 && (
      <Badge
        position="absolute"
        top={4}
        right={4}
        zIndex={1}
        colorPalette="orange"
        variant="solid"
        size="sm"
        borderRadius="full"
        px={3}
        py={1}
      >
        {book.discount}% off
      </Badge>
    )}

    <Box
      position="relative"
      w="60%"
      bg="bg"
      maxW="13rem"
      aspectRatio={2 / 3}
      borderRadius="md"
      overflow="hidden"
      shadow="md"
      outline={{
        base: "1px solid gray/20",
        _dark: "1px solid white/20",
      }}
    >
      <Image
        src={book.image}
        alt={`Cover of ${title}`}
        fill
        loading="eager"
        sizes="(max-width: 640px) 173px, (max-width: 1024px) 192px, 208px"
      />
    </Box>
  </Box>
)

export default BookCover
