import { Box } from "@chakra-ui/react";
import type { RefObject } from "react";

/**
 * Horizontal scroll-snap track used by both the real advertisement row and its
 * skeleton. Keep the responsive sizing here only: because the slide widths come
 * from CSS (not from JS measuring the viewport), the server HTML and the
 * hydrated client render exactly the same layout, so nothing jumps on load.
 */
export const advertisementTrackCss = {
  display: "flex",
  gap: "10px",
  overflowX: "auto",
  overscrollBehaviorX: "contain",
  scrollSnapType: "x mandatory",
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": { display: "none" },
};

const AdvertisementTrack = ({
  children,
  label,
  trackRef,
  overlay,
  onMouseEnter,
  onMouseLeave,
}: {
  children: React.ReactNode;
  label: string;
  trackRef?: RefObject<HTMLDivElement | null>;
  overlay?: React.ReactNode;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) => {
  return (
    <Box pt={2} pb={8} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      {/* Positioned anchor wraps the track only, so overlays centre on the cards. */}
      <Box position="relative">
        <Box
          ref={trackRef}
          role="region"
          aria-label={label}
          tabIndex={0}
          css={advertisementTrackCss}
          _focusVisible={{
            outline: "2px solid",
            outlineColor: "orange.focusRing",
            outlineOffset: "2px",
          }}
        >
          {children}
        </Box>
        {overlay}
      </Box>
    </Box>
  );
};

export const AdvertisementSlide = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <Box
      minW={0}
      scrollSnapAlign="start"
      flex={{
        base: "0 0 100%",
        sm: "0 0 calc(50% - 5px)",
        xl: "0 0 calc(33.3333% - 6.667px)",
      }}
    >
      {children}
    </Box>
  );
};

export default AdvertisementTrack;
