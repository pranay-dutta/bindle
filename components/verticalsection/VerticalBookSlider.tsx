"use client";

import dynamic from "next/dynamic";

const VerticalBookSlider = dynamic(() => import("./VerticalBookSliderClient"), {
  ssr: false,
  loading: () => <div>Loading...</div>,
});

export default VerticalBookSlider;
