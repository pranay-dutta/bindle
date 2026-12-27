import { Flex, Text } from "@chakra-ui/react"
import { TbRotateClockwise, TbShieldCheck, TbTruckDelivery } from "react-icons/tb"

const storeFeatures = [
  {
    icon: TbTruckDelivery,
    label: "Dispatched within 2–3 days",
  },
  {
    icon: TbRotateClockwise,
    label: "Easy returns",
  },
  {
    icon: TbShieldCheck,
    label: "Secure checkout",
  },
]

/** Displays the bookstore features such as shipping, returns, and security */
const BookStoreFeatures = () => (
  <Flex gap={3} flexWrap="wrap" color="fg.muted">
    {storeFeatures.map(({ icon: Icon, label }) => (
      <Flex key={label} align="center" gap={2}>
        <Icon size={16} aria-hidden="true" />
        <Text fontSize="xs">{label}</Text>
      </Flex>
    ))}
  </Flex>
)

export default BookStoreFeatures
