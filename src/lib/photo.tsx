import { useEffect, useState } from "react";
import { previewPathPrefix } from "@/lib/preview-path-prefix";

export function Photo({
  path,
  alt,
  className,
}: {
  path: string;
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    const prefix = previewPathPrefix(window.location.hostname, window.location.pathname) ?? "";
    setSrc(`${prefix}${path}`);
  }, [path]);

  if (!src) return <div className={className} aria-hidden />;
  return <img src={src} alt={alt} className={className} />;
}
