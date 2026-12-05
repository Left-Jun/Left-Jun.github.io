import mediaManifest from "../data/media-manifest.json";

type MediaVariant = {
  src: string;
  width: number;
};

type MediaManifestItem = {
  width: number;
  height: number;
  avif: MediaVariant[];
  webp: MediaVariant[];
  poster: string;
};

const manifest = mediaManifest as Record<string, MediaManifestItem>;

const localPsykeidosPrefix = "/content-assets/projects/psykeidos/";
const remotePsykeidosPrefix = "https://assets.leftjun.com/projects/psykeidos/";
const useRemotePsykeidosMedia = import.meta.env?.PROD === true;

function mediaAssetUrl(src: string) {
  if (!useRemotePsykeidosMedia || !src.startsWith(localPsykeidosPrefix)) return src;
  return `${remotePsykeidosPrefix}${src.slice(localPsykeidosPrefix.length)}`;
}

function rewriteMediaItem(item: MediaManifestItem): MediaManifestItem {
  return {
    ...item,
    avif: item.avif.map((variant) => ({ ...variant, src: mediaAssetUrl(variant.src) })),
    webp: item.webp.map((variant) => ({ ...variant, src: mediaAssetUrl(variant.src) })),
    poster: mediaAssetUrl(item.poster)
  };
}

export const mediaManifestForContent: Record<string, MediaManifestItem> = useRemotePsykeidosMedia
  ? Object.fromEntries(Object.entries(manifest).map(([src, item]) => [src, rewriteMediaItem(item)]))
  : manifest;

export function getResponsiveMedia(src: string) {
  const manifestKey = src.startsWith(remotePsykeidosPrefix)
    ? `${localPsykeidosPrefix}${src.slice(remotePsykeidosPrefix.length)}`
    : src;
  return mediaManifestForContent[manifestKey] || null;
}

export function mediaSrcset(variants: MediaVariant[] = []) {
  return variants.map((variant) => `${mediaAssetUrl(variant.src)} ${variant.width}w`).join(", ");
}

export function optimizedPoster(src: string) {
  return mediaAssetUrl(getResponsiveMedia(src)?.poster || src);
}
