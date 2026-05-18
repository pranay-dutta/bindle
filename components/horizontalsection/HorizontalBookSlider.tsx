"use client";

import dynamic from "next/dynamic";

const HorizontalBookSlider = dynamic(
  () => import("./HorizontalBookSliderClient"),
  {
    loading: () => <div>Loading</div>,
  },
);

export default HorizontalBookSlider;
