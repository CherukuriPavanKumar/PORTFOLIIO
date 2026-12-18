import { cn } from "@/lib/utils";
import type { ImgHTMLAttributes, SVGProps } from "react";

export function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      {...props}
    >
      <path
        fill="currentColor"
        d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"
      />
    </svg>
  );
}

export function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      fill="currentColor"
      width="1em"
      height="1em"
      viewBox="0 0 32 32"
      aria-hidden="true"
      {...props}
    >
      <path d="M10 6 10 8 22.59 8 6 24.59 7.41 26 24 9.41 24 22 26 22 26 6 10 6z" />
    </svg>
  );
}

export function ReturnIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="10"
      height="10"
      viewBox="0 0 14 14"
      fill="none"
      {...props}
    >
      <path
        d="M5.5 4L1.5 8M1.5 8L5.5 12M1.5 8H10C11.3807 8 12.5 6.88071 12.5 5.5V5.5C12.5 4.11929 11.3807 3 10 3H8.5"
        className="stroke-current"
      />
    </svg>
  );
}

export function TrophyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      width="1em"
      height="1em"
      aria-hidden="true"
      {...props}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Zm0 2.629c0 1.196.312 2.32.857 3.294A5.266 5.266 0 0 1 3.16 5.337a45.6 45.6 0 0 1 2.006-.343v.256Zm13.5 0v-.256c.674.1 1.343.214 2.006.343a5.265 5.265 0 0 1-2.863 3.207 6.72 6.72 0 0 0 .857-3.294Z"
      />
    </svg>
  );
}

export function KeychainIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <rect width="64" height="64" rx="8" fill="#FFEC44" />
      <g clipPath="url(#clip0_16_6)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M43.6173 24.5914H32.7588V35.45C38.7565 35.45 43.6173 30.5891 43.6173 24.5914ZM26.1463 10H16.831V54H26.1463V10ZM32.7556 36.7755L47.1485 54H35.049L27.4671 44.9081L32.7556 36.7755Z"
          fill="black"
        />
      </g>
      <defs>
        <clipPath id="clip0_16_6">
          <rect
            width="30.338"
            height="44"
            fill="white"
            transform="translate(16.831 10)"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

export function WebbHeadsIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/webbheads_logo.jpg" alt="WebbHeads" {...props} />;
}

export function FlashinStudioIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/Flashin%20Studio%20Logo.png" alt="Flashin Studio" {...props} />;
}

export function XentroIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/XentroLogo.png" alt="Xentro" {...props} />;
}

export function InducedAIIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 25 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M14.887 5.04053H10.113V5.83619H14.887V5.04053Z" fill="white" />
      <path d="M14.887 6.14404H10.113V6.91981H14.887V6.14404Z" fill="white" />
      <path d="M14.887 7.22803H10.113V8.02369H14.887V7.22803Z" fill="white" />
      <path d="M14.887 9.41553H10.113V10.1515H14.887V9.41553Z" fill="white" />
      <path d="M14.887 10.7222H10.113V11.3986H14.887V10.7222Z" fill="white" />
      <path d="M14.887 11.9663H10.113V12.5829H14.887V11.9663Z" fill="white" />
      <path d="M14.887 13.1519H10.113V13.7089H14.887V13.1519Z" fill="white" />
      <path d="M14.887 14.2769H10.113V14.7742H14.887V14.2769Z" fill="white" />
      <path d="M14.887 15.3452H10.113V15.7828H14.887V15.3452Z" fill="white" />
      <path d="M14.887 16.3511H10.113V16.7291H14.887V16.3511Z" fill="white" />
      <path d="M14.887 17.2983H10.113V17.6166H14.887V17.2983Z" fill="white" />
      <path d="M14.887 18.1851H10.113V18.4437H14.887V18.1851Z" fill="white" />
      <path d="M14.887 19.0112H10.113V19.23H14.887V19.0112Z" fill="white" />
      <path d="M14.887 19.8003H10.113V19.9594H14.887V19.8003Z" fill="white" />
    </svg>
  );
}

export function UnoloIcon(props: ImgHTMLAttributes<HTMLImageElement>) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/experience/unolo.png" alt="Unolo" {...props} />;
}

export function SnipeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m12 3 7 4v10l-7 4-7-4V7l7-4Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function HBIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-[#2C8956]", props.className)}
      aria-hidden="true"
    >
      <rect x="0" y="0" width="30" height="100" fill="currentColor" />
      <rect x="35" y="0" width="30" height="100" fill="currentColor" />
      <rect x="70" y="0" width="30" height="47.5" fill="currentColor" />
      <rect x="70" y="53" width="30" height="47.5" fill="currentColor" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 14 14"
      width="1em"
      height="1em"
      {...props}
    >
      <g fill="none">
        <g clipPath="url(#primeTwitter0)">
          <path
            fill="currentColor"
            d="M11.025.656h2.147L8.482 6.03L14 13.344H9.68L6.294 8.909l-3.87 4.435H.275l5.016-5.75L0 .657h4.43L7.486 4.71zm-.755 11.4h1.19L3.78 1.877H2.504z"
          />
        </g>
        <defs>
          <clipPath id="primeTwitter0">
            <path fill="#fff" d="M0 0h14v14H0z" />
          </clipPath>
        </defs>
      </g>
    </svg>
  );
}
