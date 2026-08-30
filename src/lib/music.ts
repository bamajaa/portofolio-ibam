import type { Music } from "@/types";

export function detectPlatform(url: string): "youtube" | "spotify" | null {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname.replace("www.", "");
    if (hostname === "youtube.com" || hostname === "youtu.be") return "youtube";
    if (hostname === "open.spotify.com" || hostname === "spotify.com") return "spotify";
    return null;
  } catch {
    return null;
  }
}

export function extractYouTubeId(url: string): string | null {
  try {
    const urlObj = new URL(url);
    const hostname = urlObj.hostname.replace("www.", "");

    if (hostname === "youtu.be") {
      return urlObj.pathname.slice(1).split("?")[0];
    }

    if (hostname === "youtube.com") {
      const searchParams = urlObj.searchParams;
      if (searchParams.has("v")) return searchParams.get("v")!;
      const pathParts = urlObj.pathname.split("/");
      if (pathParts.includes("embed")) {
        const embedIndex = pathParts.indexOf("embed");
        if (pathParts[embedIndex + 1]) return pathParts[embedIndex + 1].split("?")[0];
      }
      if (pathParts.includes("shorts")) {
        const shortsIndex = pathParts.indexOf("shorts");
        if (pathParts[shortsIndex + 1]) return pathParts[shortsIndex + 1].split("?")[0];
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function extractSpotifyId(url: string): string | null {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split("/").filter(Boolean);
    const trackIndex = pathParts.indexOf("track");
    if (trackIndex !== -1 && pathParts[trackIndex + 1]) {
      return pathParts[trackIndex + 1].split("?")[0];
    }
    return null;
  } catch {
    return null;
  }
}

export function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}`;
}

export function getSpotifyEmbedUrl(trackId: string): string {
  return `https://open.spotify.com/embed/track/${trackId}`;
}

export function getSpotifyOpenUrl(trackId: string): string {
  return `https://open.spotify.com/track/${trackId}`;
}

export function validateYouTubeUrl(url: string): { valid: boolean; videoId?: string; error?: string } {
  const platform = detectPlatform(url);
  if (platform !== "youtube") {
    return { valid: false, error: "Please enter a valid YouTube URL" };
  }
  const videoId = extractYouTubeId(url);
  if (!videoId) {
    return { valid: false, error: "Could not extract video ID from URL" };
  }
  return { valid: true, videoId };
}

export function validateSpotifyUrl(url: string): { valid: boolean; trackId?: string; error?: string } {
  const platform = detectPlatform(url);
  if (platform !== "spotify") {
    return { valid: false, error: "Please enter a valid Spotify URL" };
  }
  const trackId = extractSpotifyId(url);
  if (!trackId) {
    return { valid: false, error: "Could not extract track ID from URL" };
  }
  return { valid: true, trackId };
}

export async function fetchYouTubeMetadata(videoId: string): Promise<{ title: string; thumbnail: string } | null> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return null;

  try {
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=${apiKey}`
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (!data.items?.[0]?.snippet) return null;
    return {
      title: data.items[0].snippet.title,
      thumbnail: data.items[0].snippet.thumbnails?.maxres?.url || data.items[0].snippet.thumbnails?.high?.url || getYouTubeThumbnail(videoId),
    };
  } catch {
    return null;
  }
}

export async function fetchSpotifyMetadata(trackId: string): Promise<{ title: string; artist: string; thumbnail: string } | null> {
  return null;
}

export async function getMusicMetadata(url: string): Promise<Partial<Music> | null> {
  const platform = detectPlatform(url);
  if (!platform) return null;

  if (platform === "youtube") {
    const validation = validateYouTubeUrl(url);
    if (!validation.valid || !validation.videoId) return null;
    const metadata = await fetchYouTubeMetadata(validation.videoId);
    return {
      platform: "youtube",
      url,
      trackId: validation.videoId,
      title: metadata?.title || "YouTube Video",
      thumbnail: metadata?.thumbnail || getYouTubeThumbnail(validation.videoId),
    };
  }

  if (platform === "spotify") {
    const validation = validateSpotifyUrl(url);
    if (!validation.valid || !validation.trackId) return null;
    return {
      platform: "spotify",
      url,
      trackId: validation.trackId,
      title: "Spotify Track",
      thumbnail: `https://i.scdn.co/image/${validation.trackId}`,
    };
  }

  return null;
}

export function createMusicFromUrl(url: string): Music | null {
  const platform = detectPlatform(url);
  if (!platform) return null;

  if (platform === "youtube") {
    const validation = validateYouTubeUrl(url);
    if (!validation.valid || !validation.videoId) return null;
    return {
      id: validation.videoId,
      platform: "youtube",
      url,
      title: "YouTube Video",
      trackId: validation.videoId,
      thumbnail: getYouTubeThumbnail(validation.videoId),
    };
  }

  if (platform === "spotify") {
    const validation = validateSpotifyUrl(url);
    if (!validation.valid || !validation.trackId) return null;
    return {
      id: validation.trackId,
      platform: "spotify",
      url,
      title: "Spotify Track",
      trackId: validation.trackId,
    };
  }

  return null;
}