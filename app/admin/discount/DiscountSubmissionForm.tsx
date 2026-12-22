import { API_ROUTES } from "@/constants"
import { discountFormSchema, type DiscountFormData } from "@/zod/discountFormSchema"
import {
    Button,
    FloatingPanel,
    IconButton,
    Input,
    Portal,
    Span,
    Stack,
    Text,
} from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { LuGripHorizontal, LuMaximize2, LuX } from "react-icons/lu"

interface Props {
  bookIds: string[]
  openPanel: boolean
  setOpenPanel: (isOpen: boolean) => void
  setSubmitted: (isSubmitted: boolean) => void
  setSelectedBooks: (selectedBooks: Set<string>) => void
}

/** This form finalizes the discount submission for selected products. */
const DiscountSubmissionForm = ({
  bookIds,
  openPanel,
  setOpenPanel,
  setSubmitted,
  setSelectedBooks,
}: Props) => {
  const router = useRouter()
  const productCount = bookIds.length
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<DiscountFormData>({
    resolver: zodResolver(discountFormSchema),
  })

  /** handle form submission and send data to the backend to apply discount to selected products */
  const onSubmit = async (data: DiscountFormData) => {
    try {
      await axios.post(API_ROUTES.admin.nonDiscountedProducts, {
        bookIds,
        discountPercentage: data.discountPercentage,
      })
      setSubmitted(true)
      setOpenPanel(false)
      setSelectedBooks(new Set())
      router.refresh()
    } catch (error) {
      console.error("Failed to apply discount", error)
    }
  }

  /** Handle panel close event to reset the openPanel state */
  const handlePanelChange = () => {
    if (openPanel) setOpenPanel(false)
  }

  return (
    <FloatingPanel.Root open={openPanel} onOpenChange={handlePanelChange}>
      <Portal>
        <FloatingPanel.Positioner>
          <FloatingPanel.Content>
            <FloatingPanel.Header>
              <FloatingPanel.DragTrigger>
                <LuGripHorizontal />
                <FloatingPanel.Title>Finalize Discount</FloatingPanel.Title>
              </FloatingPanel.DragTrigger>
              <FloatingPanel.Control>
                <FloatingPanel.StageTrigger stage="default" asChild>
                  <IconButton variant="ghost" size="2xs">
                    <LuMaximize2 />
                  </IconButton>
                </FloatingPanel.StageTrigger>
                <FloatingPanel.CloseTrigger asChild>
                  <IconButton variant="ghost" size="2xs">
                    <LuX />
                  </IconButton>
                </FloatingPanel.CloseTrigger>
              </FloatingPanel.Control>
            </FloatingPanel.Header>
            <FloatingPanel.Body>
              <Stack height="100%" justifyContent="space-between">
                <Text my={3} fontSize="md" color="fg.muted" textAlign="center">
                  <Span color="white" fontWeight="semibold">
                    {productCount}
                  </Span>{" "}
                  product(s) selected
                </Text>
                {errors["discountPercentage"] && (
                  <Text color="red.500" fontSize="sm" textAlign="center">
                    {errors["discountPercentage"].message}
                  </Text>
                )}
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    {...register("discountPercentage", { valueAsNumber: true })}
                    placeholder="Enter discount percentage... (1 to 100)"
                    type="number"
                    mb={2}
                  />
                  <Button colorPalette="orange" variant="surface" type="submit" width="full">
                    Submit
                  </Button>
                </form>
              </Stack>
            </FloatingPanel.Body>
            <FloatingPanel.ResizeTriggers />
          </FloatingPanel.Content>
        </FloatingPanel.Positioner>
      </Portal>
    </FloatingPanel.Root>
  )
}
export default DiscountSubmissionForm
