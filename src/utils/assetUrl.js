export function resolveAssetUrl(path) {
  if (!path) {
    return path;
  }
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  const base = import.meta.env.BASE_URL;
  return path.startsWith('/') ? `${base}${path.slice(1)}` : `${base}${path}`;
}