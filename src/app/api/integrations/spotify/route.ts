import { NextResponse } from "next/server";

const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1";

async function getAccessToken() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    return null;
  }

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

  if (!res.ok) return null;
  const data = (await res.json()) as { access_token?: string };
  return data.access_token ?? null;
}

interface SpotifyTrack {
  name?: string;
  external_urls?: { spotify?: string };
  artists?: Array<{ name?: string }>;
  album?: {
    name?: string;
    images?: Array<{ url?: string }>;
  };
}

export async function GET() {
  try {
    const accessToken = await getAccessToken();
    if (!accessToken) {
      return NextResponse.json({
        configured: false,
        isPlaying: false,
      });
    }

    const nowRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    if (nowRes.status === 200) {
      const song = (await nowRes.json()) as {
        is_playing?: boolean;
        item?: SpotifyTrack;
      };

      if (song.item?.name) {
        return NextResponse.json({
          configured: true,
          isPlaying: Boolean(song.is_playing),
          title: song.item.name,
          artist:
            song.item.artists?.map((a) => a.name).filter(Boolean).join(", ") ||
            "Unknown artist",
          album: song.item.album?.name ?? "",
          albumImageUrl: song.item.album?.images?.[0]?.url ?? null,
          songUrl: song.item.external_urls?.spotify ?? null,
        });
      }
    }

    const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });

    if (recentRes.ok) {
      const recent = (await recentRes.json()) as {
        items?: Array<{ track?: SpotifyTrack }>;
      };
      const track = recent.items?.[0]?.track;
      if (track?.name) {
        return NextResponse.json({
          configured: true,
          isPlaying: false,
          title: track.name,
          artist:
            track.artists?.map((a) => a.name).filter(Boolean).join(", ") ||
            "Unknown artist",
          album: track.album?.name ?? "",
          albumImageUrl: track.album?.images?.[0]?.url ?? null,
          songUrl: track.external_urls?.spotify ?? null,
        });
      }
    }

    return NextResponse.json({
      configured: true,
      isPlaying: false,
    });
  } catch {
    return NextResponse.json({
      configured: false,
      isPlaying: false,
    });
  }
}
