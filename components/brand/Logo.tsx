import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
}

/**
 * The supplied JASTRZAB logo, used without alteration.
 * The black mark is shown in light theme, the white mark in dark theme.
 */
export function Logo({
  className,
  imageClassName = "w-[104px] md:w-[122px]",
  priority = false,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <Image
        src="/logo/blacklogo.png"
        alt="JASTRZAB"
        width={2000}
        height={614}
        priority={priority}
        sizes="244px"
        className={cn("h-auto dark:hidden", imageClassName)}
      />
      <Image
        src="/logo/whitelogo.png"
        alt=""
        aria-hidden
        width={2000}
        height={614}
        priority={priority}
        sizes="244px"
        className={cn("hidden h-auto dark:block", imageClassName)}
      />
    </span>
  );
}
