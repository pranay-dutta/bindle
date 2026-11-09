"use client";

import { Box, Flex, Text } from "@chakra-ui/react";
import Link from "next/link";
import { IoHomeOutline } from "react-icons/io5";
import { GiSparkles } from "react-icons/gi";
import { TbCategoryPlus } from "react-icons/tb";
import { GoTag } from "react-icons/go";
import SearchInput from "../searchinput/SearchInput";
import UserPopover from "../userpopover/UserPopover";

const navOptions = [
  { label: "Home", link: "/", icon: IoHomeOutline },
  { label: "Sale", link: "/discount", icon: GoTag },
  { label: "New Releases", link: "/releases", icon: GiSparkles },
  {
    label: "Categories",
    link: "/categories",
    icon: TbCategoryPlus,
  },
];

const Navbar = () => {
  return (
    <Flex
      justify="space-between"
      align="center"
      p={{ base: 3, md: 4 }}
      py={3}
      flexWrap="wrap"
      borderBottom="1px solid"
      borderBottomColor="border.subtle"
      bg="bg.canvas"
      shadow="sm"
    >
      <Flex align="center" gap={{ base: 2, md: 4 }} fontWeight="semibold">
        <Text fontSize={{ base: "lg", md: "xl" }} mr={{ base: 2, md: 4 }}>
          Bin<Text as="span" color="orange.500">dle</Text>
        </Text>

        {navOptions.map((option) => (
          <Link key={option.label} href={option.link}>
            <Box mx={{ base: 1, md: 2 }} cursor="pointer">
              <Flex
                _hover={{ color: "orange.600", bg: "bg.subtle" }}
                color="fg.muted"
                alignItems="center"
                justifyContent="center"
                gap={2}
                py={2}
                px={3}
                borderRadius="md"
                transition="all 0.2s ease-in-out"
              >
                <Box fontSize="lg" as={option.icon} />
                <Text 
                  fontSize="sm"
                  fontWeight="medium"
                  display={{ base: "none", md: "block" }}
                >
                  {option.label}
                </Text>
              </Flex>
            </Box>
          </Link>
        ))}
      </Flex>

      <Flex align="center" gap={{ base: 2, md: 4 }} flex="1" justify="flex-end">
        <Box w="100%" maxW={{ base: "280px", md: "400px" }}>
          <SearchInput />
        </Box>
        <UserPopover />
      </Flex>
    </Flex>
  );
};

export default Navbar;