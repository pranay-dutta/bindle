import { Box, Flex, Span } from "@chakra-ui/react";
import { IoHomeOutline } from "react-icons/io5";
import { GiSparkles } from "react-icons/gi";
import { TbCategoryPlus } from "react-icons/tb";
import { GoTag } from "react-icons/go";
import Link from "next/link";

const navOptions = [
  { label: "Home", link: "/", icon: IoHomeOutline },
  { label: "Sale", link: "/discount", icon: GoTag },
  { label: "New Releases", link: "/new-releases", icon: GiSparkles },
  {
    label: "Categories",
    link: "/categories",
    icon: TbCategoryPlus,
  },
];
const NavOptions = () => {
  return (
    <Flex
      p={3}
      minH="10"
      justifyContent="space-between"
      alignItems="center"
      boxShadow="xs"
      fontWeight="semibold"
    >
      {navOptions.map((option) => (
        <Link key={option.label} href={option.link}>
          <Box key={option.label} mx={3} cursor="pointer">
            <Flex
              _hover={{ color: "orange.700" }}
              color="gray.600"
              alignItems="center"
              justifyContent="center"
              gap={1}
            >
              {option.icon && <option.icon />}
              <Span display={{ base: "none", md: "block" }}>
                {option.label}
              </Span>
            </Flex>
          </Box>
        </Link>
      ))}
    </Flex>
  );
};

export default NavOptions;
