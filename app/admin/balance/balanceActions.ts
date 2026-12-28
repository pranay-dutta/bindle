const statusToColorMap: Record<string, string> = {
  succeeded: "green",
  processing: "yellow",
  canceled: "red",
  requires_action: "red",
  requires_payment_method: "red",
  requires_capture: "yellow",
  requires_confirmation: "yellow",
}

/** Returns the color associated with a given payment intent status. */
const getStatusColor = (status: string) => {
  return statusToColorMap[status] || "gray"
}

/** Formats a timestamp into a readable date string. */
const getFormattedDate = (timestamp: number) => {
  const date = new Date(timestamp * 1000)
  return date.toLocaleDateString("en-GB")
}

export { getStatusColor, getFormattedDate }
