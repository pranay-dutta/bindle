import BookImage from "@/components/bookimage/BookImage"
import BookPrice from "@/components/bookprice/BookPrice"
import AddToCartButton from "@/components/buttons/AddToCartButton"
import { DATE_LOCALE, bookPath } from "@/constants"
import { toNormalCase } from "@/utils"
import { Badge, Box, Flex, Heading, Text } from "@chakra-ui/react"
import Link from "next/link"
import type { ReleaseBook } from "./releasesTypes"

/** A card component that displays information about a recently released book. */
const ReleaseBookCard = ({ book }: { book: ReleaseBook }) => {
  const title = toNormalCase(book.title)
  const releaseDate = book.createdAt ?? book.updatedAt

  return (
    <Flex
      as="article"
      role="group"
      direction="column"
      minW={0}
      w="100%"
      h="100%"
      bg="bg.panel"
      borderWidth="1px"
      borderColor="border.subtle"
      borderRadius={0}
      overflow="hidden"
      boxShadow="0 1px 2px 0 rgb(15 23 42 / 0.04)"
      transition="transform 200ms ease, box-shadow 200ms ease, border-color 200ms ease"
      _hover={{
        transform: "translateY(-4px)",
        borderColor: "orange.400",
        boxShadow: "0 20px 38px -24px rgb(154 52 18 / 0.32)",
      }}
      _focusWithin={{ borderColor: "orange.400" }}
      _motionReduce={{
        transition: "none",
        _hover: { transform: "none" },
      }}
    >
      <Box
        position="relative"
        display="flex"
        justifyContent="center"
        px={6}
        pt={9}
        pb={8}
        bg={{ base: "#FFF7ED", _dark: "whiteAlpha.100" }}
        borderBottomWidth="1px"
        borderColor="border.subtle"
      >
        <Badge
          position="absolute"
          top={4}
          left={4}
          zIndex={1}
          colorPalette="orange"
          variant="solid"
          borderRadius={0}
          px={3}
          py={1}
          fontSize="xs"
          fontWeight="bold"
        >
          New
        </Badge>

        <Box
          borderRadius={0}
          overflow="hidden"
          lineHeight={0}
          w={{ base: "128px", md: "140px" }}
          aspectRatio={2 / 3}
          position="relative"
          flexShrink={0}
          boxShadow="0 16px 25px -18px rgb(15 23 42 / 0.65)"
          transition="transform 220ms ease"
          _groupHover={{ transform: "scale(1.035)" }}
          _motionReduce={{
            transition: "none",
            _groupHover: { transform: "none" },
          }}
        >
          <BookImage src={book.image} alt={title} />
        </Box>
      </Box>

      <Flex direction="column" flex="1" w="100%" p={{ base: 5, md: 6 }}>
        <Link href={bookPath(book.id)}>
          <Heading
            as="h2"
            fontFamily="inherit"
            fontSize={{ base: "md", md: "lg" }}
            fontWeight="bold"
            letterSpacing="-0.025em"
            lineHeight="1.35"
            lineClamp={2}
            transition="color 160ms ease"
            _hover={{ color: "orange.fg" }}
          >
            {title}
          </Heading>
        </Link>
        <Text color="fg.muted" fontSize="sm" lineClamp={1} mt={1.5}>
          {book.author}
        </Text>
        {releaseDate && (
          <Text color="fg.muted" fontSize="xs" mt={2}>
            Added {releaseDate.toLocaleString(DATE_LOCALE)}
          </Text>
        )}
        <Box flex="1" minH={5} aria-hidden="true" />

        <Flex
          align="center"
          justify="space-between"
          flexWrap="wrap"
          gap={3}
          pt={4}
          borderTopWidth="1px"
          borderColor="border.subtle"
        >
          <BookPrice price={book.price} discount={book.discount} fontSize="xl" />
          <AddToCartButton book={book} size="sm" borderRadius={0} px={4} fontWeight="semibold" />
        </Flex>
      </Flex>
    </Flex>
  )
}

export default ReleaseBookCard
