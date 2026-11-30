import { Star, Heart } from './Icons';

/**
 * Shows a photo, or — when no photo exists yet — a soft illustrated pastel tile,
 * so the layout never has a broken or empty image.
 */
export function Visual({
  src,
  alt,
  emoji,
  from = '#F8F3EA',
  to = '#EFE4CF',
  className = '',
  imgClassName = '',
  label,
  eager,
}: {
  src?: string;
  alt: string;
  emoji: string;
  from?: string;
  to?: string;
  className?: string;
  imgClassName?: string;
  label?: string;
  eager?: boolean;
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName} ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative grid h-full w-full place-items-center overflow-hidden ${className}`}
      style={{ background: `radial-gradient(circle at 30% 25%, ${from}, ${to})` }}
    >
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(#fff_1.5px,transparent_1.5px)] [background-size:22px_22px]" />
      <Star className="absolute left-[14%] top-[16%] h-6 w-6 animate-float text-white/80" />
      <Heart className="absolute bottom-[18%] right-[16%] h-6 w-6 animate-float-slow text-white/80" />
      <div className="relative text-center">
        <span className="block text-7xl drop-shadow-sm transition-transform duration-700 group-hover:scale-125 group-hover:rotate-6">{emoji}</span>
        {label && <span className="mt-3 block font-hand text-2xl text-cocoa-700/80">{label}</span>}
      </div>
    </div>
  );
}
