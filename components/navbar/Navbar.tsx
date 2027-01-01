"use client"

import { Box, Flex, Separator, Text } from "@chakra-ui/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { IoHomeOutline } from "react-icons/io5"
import { GiSparkles } from "react-icons/gi"
import { TbCategoryPlus } from "react-icons/tb"
import { GoTag } from "react-icons/go"
import BindleLogo from "../brand/BindleLogo"
import SearchInput from "../searchinput/SearchInput"
import UserPopover from "../userpopover/UserPopover"
import { ColorModeButton } from "../ui/color-mode"
import { AUTH_ROUTES, ROUTES } from "@/constants"

const navOptions = [
  { label: "Home", link: ROUTES.home, icon: IoHomeOutline },
  { label: "Sale", link: ROUTES.discount, icon: GoTag },
  { label: "New Releases", link: ROUTES.releases, icon: GiSparkles },
  {
    label: "Categories",
    link: ROUTES.categories,
    icon: TbCategoryPlus,
  },
]

const Navbar = () => {
  const pathname = usePathname()

  const isAuthRoute = AUTH_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  )

  if (isAuthRoute) return null

  return (
    <Flex
      justify="space-between"
      align="center"
      p={{ base: 3, md: 4 }}
      flexWrap="wrap"
      borderBottom="1px solid"
      borderBottomColor="border.subtle"
      shadow="sm"
    >
      <Flex
        align="center"
        justifyContent="space-between"
        width={{ base: "full", md: "auto" }}
        gap={{ base: 2, md: 4 }}
        fontWeight="semibold"
      >
        <BindleLogo size="sm" fontWeight="semibold" mr={{ base: 2, md: 4 }} />

        {navOptions.map((option) => (
          <Link key={option.label} href={option.link}>
            <Box mx={{ base: 1, md: 2 }} cursor="pointer">
              <Flex
                _hover={{ color: "orange.fg", bg: "bg.subtle" }}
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
                <Text fontSize="sm" fontWeight="medium" display={{ base: "none", lg: "block" }}>
                  {option.label}
                </Text>
              </Flex>
            </Box>
          </Link>
        ))}
      </Flex>
      <Separator
        size="sm"
        orientation="horizontal"
        display={{ base: "block", md: "none" }}
        width="full"
        my={5}
      />
      <Flex
        flex="1"
        align="center"
        gap={{ base: 2, md: 4 }}
        justifyContent={{ base: "space-between", md: "flex-end" }}
      >
        <Box w="100%" maxW={{ base: "280px", md: "400px" }}>
          <SearchInput />
        </Box>
        <ColorModeButton />
        <UserPopover />
      </Flex>
    </Flex>
  )
}

export default Navbar
