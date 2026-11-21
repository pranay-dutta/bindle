import { Box, Heading, HStack, Text } from "@chakra-ui/react";
import { FaStar } from "react-icons/fa";

const AdvertisementHeading = () => {
  return (
    <Box px={4} py={{ base: 6, md: 8 }} textAlign="center">
      <Text
        color="orange.600"
        fontSize="xs"
        fontWeight="bold"
        letterSpacing="widest"
        textTransform="uppercase"
        mb={2}
      >
        Celebrating great stories
      </Text>
      <HStack justify="center" align="center" gap={{ base: 3, md: 5 }}>
        <FaStar color="orange.600" aria-hidden="true" />
        <Heading
          as="h2"
          fontFamily="inherit"
          fontSize={{ base: "2xl", md: "3xl" }}
          fontWeight="bold"
          lineHeight="1.05"
          letterSpacing="tight"
          textWrap="balance"
        >
          Discover the Joy of{" "}
          <Box as="span" color="orange.600" fontStyle="italic">
            Reading
          </Box>
        </Heading>
        <FaStar color="orange.600" aria-hidden="true" />
      </HStack>
      <Text color="fg.muted" fontSize={{ base: "sm", md: "md" }} mt={0}>
        Handpicked favorites for your next reading adventure.
      </Text>
    </Box>
  );
};

export default AdvertisementHeading;
