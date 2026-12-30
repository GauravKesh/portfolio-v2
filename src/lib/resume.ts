const DEFAULT_RESUME_DRIVE_KEY = "1pVOGsmxc5nutXIUGBe4Xwzw8_1xAu5Np";

function extractDriveFileId(rawValue: string): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  const filePathMatch = trimmed.match(/\/file\/d\/([^/?#]+)/i);
  if (filePathMatch?.[1]) {
    return filePathMatch[1];
  }

  try {
    const parsed = new URL(trimmed);
    const idParam = parsed.searchParams.get("id");
    if (idParam) return idParam;
  } catch {
    return trimmed;
  }

  return null;
}

/**
 * Resolves the Google Drive resume preview and download URLs from `RESUME_DRIVE_KEY`,
 * accepting either a raw Drive file ID or a full Drive sharing URL.
 */
export function getResumeConfig(): {
  driveKey: string;
  previewUrl: string;
  downloadUrl: string;
} {
  const envValue = process.env.RESUME_DRIVE_KEY?.trim();

  if (envValue && /^https?:\/\//i.test(envValue)) {
    const extractedId = extractDriveFileId(envValue);
    if (!extractedId) {
      return {
        driveKey: envValue,
        previewUrl: envValue,
        downloadUrl: envValue,
      };
    }
    return {
      driveKey: extractedId,
      previewUrl: `https://drive.google.com/file/d/${extractedId}/preview`,
      downloadUrl: `https://drive.google.com/uc?export=download&id=${extractedId}`,
    };
  }

  const driveKey = envValue || DEFAULT_RESUME_DRIVE_KEY;
  return {
    driveKey,
    previewUrl: `https://drive.google.com/file/d/${driveKey}/preview`,
    downloadUrl: `https://drive.google.com/uc?export=download&id=${driveKey}`,
  };
}
