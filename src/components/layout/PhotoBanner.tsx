import Image from 'next/image';

export function PhotoBanner({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="banner">
      <Image src={src} alt={alt} fill priority sizes="(max-width: 1440px) 92vw, 1312px" />
    </div>
  );
}
