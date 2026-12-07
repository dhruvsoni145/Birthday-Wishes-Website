"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, Heart } from "lucide-react";
import { PhotoAsset } from "@/types/content";

interface ArchivalPhotoProps {
  photo: PhotoAsset;
  className?: string;
  priority?: boolean;
  sizes?: string;
  showSlotBadge?: boolean;
}

const ASPECT_MAP = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export function ArchivalPhoto({
  photo,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  showSlotBadge = true,
}: ArchivalPhotoProps) {
  const [failed, setFailed] = useState(false);
  const aspectClass = ASPECT_MAP[photo.aspectRatio ?? "portrait"];
  const hasRealSrc = Boolean(photo.src && !failed);

  return (
    <div
      className={`relative overflow-hidden bg-cream-soft border border-champagne/45 ${aspectClass} ${className}`}
    >
      {hasRealSrc && photo.src ? (
        photo.src.endsWith(".svg") ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo.src}
            alt={photo.alt}
            loading={priority ? "eager" : "lazy"}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority={priority}
            sizes={sizes}
            onError={() => setFailed(true)}
            style={photo.objectPosition ? { objectPosition: photo.objectPosition } : undefined}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        )
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center select-none"
          style={{
            background:
              "linear-gradient(145deg, #FCF8F3 0%, #F4E9DE 52%, #EEDBD6 100%)",
          }}
        >
          {/* Archival corner photo mounts */}
          <span className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-champagne/75" />
          <span className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-champagne/75" />
          <span className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-champagne/75" />
          <span className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-champagne/75" />

          <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-paper/90 border border-champagne/60 shadow-sm mb-3">
            <Camera className="w-5 h-5 text-dusty-rose" strokeWidth={1.5} />
            <Heart className="w-3 h-3 text-dusty-rose fill-blush absolute -bottom-0.5 -right-0.5" />
          </div>

          <p className="font-cormorant text-base sm:text-lg font-medium text-cocoa leading-snug max-w-[14rem]">
            {photo.alt}
          </p>

          {showSlotBadge && (
            <span className="mt-2 inline-block rounded-full bg-paper/85 border border-champagne/55 px-3 py-1 text-[11px] font-medium tracking-wide text-cocoa-soft max-w-full truncate">
              {photo.slotLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

