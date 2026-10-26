import { renderOgImage, ogSize } from "@/lib/ogImage";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "MartSupport: independent, paid shopping assistance";

export default function Image() {
  return renderOgImage();
}

export const dynamic = "force-static";
