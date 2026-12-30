const PHOTO_CACHE_VER = '2';

export function photoUrl(src) {
  if (!src) return '';
  const encoded = encodeURI(src);
  return encoded.includes('?')
    ? `${encoded}&v=${PHOTO_CACHE_VER}`
    : `${encoded}?v=${PHOTO_CACHE_VER}`;
}
