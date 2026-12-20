import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";

const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";

const RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1";

// Types
interface SpotifyTrack {
  name?: string;
  external_urls?: {
    spotify?: string;
  };
  artists?: Array<{
    name?: string;
  }>;
  album?: {
    name?: string;
    images?: Array<{
      url?: string;
    }>;
  };
}

interface SpotifyTokenResponse {
  access_token?: string;
  refresh_token?: string;
  expires_in?: number;
  error?: string;
  error_description?: string;
}

interface SpotifyPlaybackResponse {
  is_playing?: boolean;
  item?: SpotifyTrack | null;
}

interface SpotifyRecentResponse {
  items?: Array<{
    track?: SpotifyTrack;
  }>;
}

// Standard API response
function jsonResponse(data: Record<string, unknown>, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}

// Refresh Spotify access token
async function getAccessToken(): Promise<string | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    console.error("[Spotify] Missing environment variables:", {
      clientId: Boolean(clientId),
      clientSecret: Boolean(clientSecret),
      refreshToken: Boolean(refreshToken),
    });

    return null;
  }

  try {
    const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

    const res = await fetch(TOKEN_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "refresh_token",
        refresh_token: refreshToken,
      }),
      cache: "no-store",
    });

    const data = (await res.json()) as SpotifyTokenResponse;

    if (!res.ok || !data.access_token) {
      console.error("[Spotify] Token refresh failed:", {
        status: res.status,
        error: data.error,
        description: data.error_description,
      });

      return null;
    }

    // If Spotify returns a new refresh token,
    // persist it securely in your database or secret store.
    // Do not expose it through the API response.

    return data.access_token;
  } catch (error) {
    console.error("[Spotify] Token refresh exception:", error);
    return null;
  }
}

// Format track response
function formatTrack(track: SpotifyTrack, isPlaying: boolean) {
  return {
    configured: true,
    isPlaying,
    title: track.name ?? null,
    artist:
      track.artists
        ?.map((artist) => artist.name)
        .filter(Boolean)
        .join(", ") || "Unknown artist",
    album: track.album?.name ?? "",
    albumImageUrl: track.album?.images?.[0]?.url ?? null,
    songUrl: track.external_urls?.spotify ?? null,
  };
}

// Fetch currently playing track
async function getCurrentlyPlaying(accessToken: string) {
  const res = await fetch(NOW_PLAYING_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (res.status === 204) {
    return {
      status: "empty" as const,
    };
  }

  if (res.status === 401 || res.status === 403) {
    return {
      status: "unauthorized" as const,
    };
  }

  if (!res.ok) {
    console.error("[Spotify] Currently playing error:", res.status);

    return {
      status: "error" as const,
    };
  }

  const data = (await res.json()) as SpotifyPlaybackResponse;

  if (!data.item?.name) {
    return {
      status: "empty" as const,
    };
  }

  return {
    status: "success" as const,
    data: formatTrack(data.item, Boolean(data.is_playing)),
  };
}

// Fetch recently played track
async function getRecentlyPlayed(accessToken: string) {
  const res = await fetch(RECENTLY_PLAYED_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    console.error("[Spotify] Recently played error:", res.status);

    return null;
  }

  const data = (await res.json()) as SpotifyRecentResponse;

  const track = data.items?.[0]?.track;

  if (!track?.name) {
    return null;
  }

  return formatTrack(track, false);
}

// GET endpoint
export async function GET() {
  try {
    // 1. Authenticate with Spotify
    const accessToken = await getAccessToken();

    if (!accessToken) {
      return jsonResponse(
        {
          configured: false,
          isPlaying: false,
          error: "Spotify authentication failed",
        },
        503,
      );
    }

    // 2. Check currently playing
    const current = await getCurrentlyPlaying(accessToken);

    if (current.status === "success") {
      return jsonResponse(current.data);
    }

    if (current.status === "unauthorized") {
      return jsonResponse({
        configured: true,
        isPlaying: false,
        error: "Spotify playback access denied",
      });
    }

    // 3. Fallback to recently played
    const recent = await getRecentlyPlayed(accessToken);

    if (recent) {
      return jsonResponse(recent);
    }

    // 4. Connected, but no track available
    return jsonResponse({
      configured: true,
      isPlaying: false,
      title: null,
      artist: null,
      album: null,
      albumImageUrl: null,
      songUrl: null,
    });
  } catch (error) {
    console.error("[Spotify] Unexpected API error:", error);

    return jsonResponse(
      {
        configured: false,
        isPlaying: false,
        error: "Internal Spotify integration error",
      },
      500,
    );
  }
}
