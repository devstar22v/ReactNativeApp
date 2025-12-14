import rndevFull from "@/public/icons/rndev-full.svg";

export default function rndevLogo({ height }: { height: number }) {
  return (
    <span className="flex items-center">
      <rndevFull height={height} className={`fill-foreground`} />
    </span>
  );
}
