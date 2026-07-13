const configuredBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";

export const SITE_BASE_PATH = configuredBasePath === "/"
  ? ""
  : configuredBasePath.replace(/\/$/, "");

export function siteAssetPath(path: string) {
  if (
    !SITE_BASE_PATH
    || !path.startsWith("/")
    || path.startsWith("//")
    || path === SITE_BASE_PATH
    || path.startsWith(`${SITE_BASE_PATH}/`)
  ) {
    return path;
  }

  return `${SITE_BASE_PATH}${path}`;
}
