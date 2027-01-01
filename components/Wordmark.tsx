export default function Wordmark({ className = "h-6 md:h-7" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/app/liquid-art.svg"
      alt="Liquid Art"
      width={1229}
      height={281}
      className={`block w-auto ${className}`}
    />
  );
}
