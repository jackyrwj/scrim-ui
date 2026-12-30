import React from "react";

type NextImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  priority?: boolean;
  quality?: number;
  placeholder?: string;
  blurDataURL?: string;
  unoptimized?: boolean;
};

export default function Image({
  fill,
  priority: _p,
  quality: _q,
  placeholder: _ph,
  blurDataURL: _b,
  unoptimized: _u,
  style,
  src,
  alt = "",
  ...rest
}: NextImageProps) {
  const fillStyle: React.CSSProperties = fill
    ? { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", ...style }
    : style || {};
  const resolvedSrc = typeof src === "object" && src !== null && "src" in src ? (src as { src: string }).src : src;
  return <img src={resolvedSrc} alt={alt} style={fillStyle} {...rest} />;
}
