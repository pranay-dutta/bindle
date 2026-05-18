"use client";

import dynamic from "next/dynamic";

const AdvertisementSlider = dynamic(
  () => import("./AdvertisementSliderClient"),
  {
    ssr: false,
    loading: () => <div>Loading...</div>,
  },
);

export default AdvertisementSlider;
