"use client";

import { useState } from "react";
import InchesConverter from "../InchesConverter";
import { clampDpi } from "../../lib/units";

/** The homepage converter in single-length mode, for topic pages such as the chart page. */
export default function SingleLengthConverter({ length, dpi }: { length: number; dpi: number }) {
  const [currentDpi, setDpi] = useState(dpi);
  // The width × height values are not shown in single-length mode but the converter still needs them.
  const [size, setSize] = useState({ w: length, h: length });

  return (
    <InchesConverter
      singleOnly
      dpiOnly
      initialSingle={length}
      currentDpi={currentDpi}
      onDpiChange={(next) => setDpi(clampDpi(next))}
      widthInches={size.w}
      heightInches={size.h}
      onDimensionsChange={(w, h) => setSize({ w, h })}
    />
  );
}
