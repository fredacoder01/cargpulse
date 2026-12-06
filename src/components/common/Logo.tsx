import Image from "next/image";
import Link from "next/link";
import React from "react";

type LogoProps = {
  size?: "small" | "medium" | "large" | "xlarge" | "xxlarge";
  showText?: boolean;
  /** Background the logo sits on. Kept for API compatibility; one asset serves both. */
  tone?: "onDark" | "onLight";
  /** Set false when the caller already wraps the logo in a link (avoids nested <a>). */
  asLink?: boolean;
  /** Override the display-size classes. */
  className?: string;
};

const sizeClasses = {
  small: {
    width: 40,
    height: 40,
    textSize: "text-sm",
    gap: "space-x-2",
  },
  medium: {
    width: 52,
    height: 52,
    textSize: "text-base",
    gap: "space-x-2",
  },
  large: {
    width: 96,
    height: 96,
    textSize: "text-xl",
    gap: "space-x-3",
  },
  xlarge: {
    width: 192,
    height: 192,
    textSize: "text-2xl",
    gap: "space-x-3",
  },
  xxlarge: {
    width: 280,
    height: 280,
    textSize: "text-5xl",
    gap: "space-x-4",
  },
};

/** Max display height per size (width follows aspect ratio). */
const sizeDisplayClass: Record<NonNullable<LogoProps["size"]>, string> = {
  small: "max-h-10",
  medium: "max-h-12",
  large:
    "h-14 max-w-[min(100%,13rem)] sm:h-16 md:h-[4.5rem] md:max-w-[min(100%,16rem)]",
  xlarge: "max-h-48 sm:max-h-56",
  xxlarge: "max-h-72 sm:max-h-80",
};

const Logo: React.FC<LogoProps> = ({
  size = "medium",
  tone = "onDark",
  asLink = true,
  className,
}) => {
  const currentSize = sizeClasses[size];

  // The orange Cargo Pulse wordmark reads on both light and dark backgrounds,
  // so both tones share one tightly-cropped asset (logo2.png is the padded square icon).
  void tone;
  const img = (
    <Image
      src="/images/logo.png"
      alt="Cargo Pulse Logo"
      // Intrinsic 339×157 wordmark; size via CSS.
      width={339}
      height={157}
      priority
      className={`w-auto object-contain ${className ?? sizeDisplayClass[size]}`}
    />
  );

  if (!asLink) return img;

  return (
    <Link href="/" className={`flex items-center ${currentSize.gap}`}>
      {img}
    </Link>
  );
};

export default Logo;
