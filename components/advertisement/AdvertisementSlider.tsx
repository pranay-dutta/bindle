"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { IconButton } from "@chakra-ui/react";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";
import { Book } from "@/interfaces";
import RectangleCard from "../rectanglecard/RectangleCard";
import AdvertisementTrack, {
  AdvertisementSlide,
} from "./AdvertisementTrack";

const TRACK_GAP = 10;

type Props = {
  books: Book[];
};

const arrowStyles = {
  position: "absolute",
  top: "50%",
  transform: "translateY(-50%)",
  zIndex: 1,
  rounded: "full",
  size: "sm",
  bg: "bg.subtle",
  color: "fg.muted",
  shadow: "sm",
  transition: "opacity 0.15s ease, visibility 0.15s ease, background-color 0.15s ease",
  _hover: { bg: "bg.emphasized", color: "fg" },
} as const;

const AdvertisementSlider = ({ books }: Props) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [isPointerOver, setIsPointerOver] = useState(false);

  const syncArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    setCanScrollPrev(track.scrollLeft > 1);
    setCanScrollNext(track.scrollLeft < maxScrollLeft - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    syncArrows();
    track.addEventListener("scroll", syncArrows, { passive: true });

    const resizeObserver = new ResizeObserver(syncArrows);
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener("scroll", syncArrows);
      resizeObserver.disconnect();
    };
  }, [syncArrows]);

  const scrollBySlide = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;

    const firstSlide = track.firstElementChild as HTMLElement | null;
    const amount = firstSlide
      ? firstSlide.offsetWidth + TRACK_GAP
      : track.clientWidth;

    track.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  const showPrev = isPointerOver && canScrollPrev;
  const showNext = isPointerOver && canScrollNext;

  return (
    <AdvertisementTrack
      label="Advertisement books"
      trackRef={trackRef}
      onMouseEnter={() => setIsPointerOver(true)}
      onMouseLeave={() => setIsPointerOver(false)}
      overlay={
        <>
          <IconButton
            aria-label="Scroll to previous books"
            onClick={() => scrollBySlide(-1)}
            left={1}
            visibility={showPrev ? "visible" : "hidden"}
            opacity={showPrev ? 1 : 0}
            {...arrowStyles}
          >
            <IoChevronBack />
          </IconButton>

          <IconButton
            aria-label="Scroll to next books"
            onClick={() => scrollBySlide(1)}
            right={1}
            visibility={showNext ? "visible" : "hidden"}
            opacity={showNext ? 1 : 0}
            {...arrowStyles}
          >
            <IoChevronForward />
          </IconButton>
        </>
      }
    >
      {books.map((book) => (
        <AdvertisementSlide key={book.id}>
          <RectangleCard book={book} />
        </AdvertisementSlide>
      ))}
    </AdvertisementTrack>
  );
};

export default AdvertisementSlider;
