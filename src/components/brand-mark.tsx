import Image from "next/image";

export function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <Image src="/sastrava-mark.webp" alt="" width={464} height={549} />
    </span>
  );
}
