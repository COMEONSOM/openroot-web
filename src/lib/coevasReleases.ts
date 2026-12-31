const COEVAS_RELEASES_API =
  "https://api.github.com/repos/COMEONSOM/openroot-web/releases?per_page=100";

let cachedReleases: readonly CoevasRelease[] | null = null;

interface GitHubReleaseAsset {
  name: string;
  browser_download_url: string;
  content_type: string;
}

interface GitHubRelease {
  tag_name: string;
  published_at: string | null;
  created_at: string;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubReleaseAsset[];
}

export interface CoevasRelease {
  version: string;
  date: string;
  downloadLink: string | null;
}

function versionParts(version: string): number[] {
  return version.replace(/^v/i, "").split(".").map((part) => Number.parseInt(part, 10) || 0);
}

export function compareCoevasVersions(a: string, b: string): number {
  const left = versionParts(a);
  const right = versionParts(b);

  for (let index = 0; index < Math.max(left.length, right.length); index += 1) {
    const difference = (right[index] ?? 0) - (left[index] ?? 0);
    if (difference !== 0) return difference;
  }

  return 0;
}

function isWindowsInstaller(asset: GitHubReleaseAsset): boolean {
  try {
    const url = new URL(asset.browser_download_url);
    return (
      url.protocol === "https:" &&
      url.hostname === "github.com" &&
      /\.exe$/i.test(asset.name) &&
      /\.exe$/i.test(url.pathname)
    );
  } catch {
    return false;
  }
}

export async function fetchCoevasReleases(signal?: AbortSignal): Promise<CoevasRelease[]> {
  if (cachedReleases) return [...cachedReleases];

  const response = await fetch(COEVAS_RELEASES_API, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!response.ok) {
    throw new Error(`Unable to load releases (HTTP ${response.status}).`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Invalid release data received.");
  }

  const releases = (data as GitHubRelease[])
    .filter((release) => !release.draft && !release.prerelease && Boolean(release.tag_name))
    .map((release) => {
      const installer = release.assets?.find(isWindowsInstaller);
      const publishedAt = release.published_at ?? release.created_at;

      return {
        version: release.tag_name.replace(/^v/i, ""),
        date: publishedAt.slice(0, 10),
        downloadLink: installer?.browser_download_url ?? null,
      };
    })
    .sort((a, b) => compareCoevasVersions(a.version, b.version));

  cachedReleases = releases;
  return [...releases];
}

const COEVAS_LATEST_RELEASE_API =
  "https://api.github.com/repos/COMEONSOM/openroot-web/releases/latest";
const LATEST_CACHE_TTL_MS = 5 * 60 * 1000;

export interface LatestCoevasRelease {
  tagName: string;
  publishedAt: string;
  formattedDate: string;
  htmlUrl: string;
}

let cachedLatestRelease: { value: LatestCoevasRelease; expiresAt: number } | null = null;

function formatReleaseDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

export async function fetchLatestCoevasRelease(
  signal?: AbortSignal
): Promise<LatestCoevasRelease> {
  if (cachedLatestRelease && Date.now() < cachedLatestRelease.expiresAt) {
    return cachedLatestRelease.value;
  }

  const response = await fetch(COEVAS_LATEST_RELEASE_API, {
    signal,
    headers: { Accept: "application/vnd.github+json" },
  });

  if (!response.ok) {
    throw new Error(`Unable to load latest release (HTTP ${response.status}).`);
  }

  const data = (await response.json()) as {
    tag_name?: string;
    published_at?: string | null;
    created_at?: string;
    html_url?: string;
  };

  if (!data?.tag_name) {
    throw new Error("Latest release tag is unavailable.");
  }

  const publishedAt = data.published_at ?? data.created_at ?? "";
  const latest: LatestCoevasRelease = {
    tagName: data.tag_name,
    publishedAt,
    formattedDate: publishedAt ? formatReleaseDate(publishedAt) : "Date unavailable",
    htmlUrl: data.html_url || "https://github.com/COMEONSOM/openroot-web/releases",
  };

  cachedLatestRelease = {
    value: latest,
    expiresAt: Date.now() + LATEST_CACHE_TTL_MS,
  };

  return latest;
}
