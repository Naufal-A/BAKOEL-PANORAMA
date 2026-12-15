import type { GoogleEnvConfig } from "@/types";

function cleanEnvValue(raw: string | undefined): string {
  if (!raw) return "";
  let value = raw.trim();

  // Tangani kasus nilai disalin dari JSON beserta koma di akhir baris
  if (value.endsWith(",")) {
    value = value.slice(0, -1).trim();
  }

  // Hapus tanda kutip pembungkus jika ada
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }

  return value.trim();
}

/**
 * Reads Google Sheets & Drive configuration from server environment variables.
 */
export function getGoogleEnvConfig(): GoogleEnvConfig {
  return {
    serviceAccountEmail: cleanEnvValue(process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL),
    privateKey: cleanEnvValue(process.env.GOOGLE_PRIVATE_KEY).replace(
      /\\n/g,
      "\n",
    ),
    sheetId: cleanEnvValue(process.env.SHEET_ID),
    driveFolderId: cleanEnvValue(process.env.DRIVE_FOLDER_ID),
    oauthClientId: cleanEnvValue(process.env.GOOGLE_OAUTH_CLIENT_ID),
    oauthClientSecret: cleanEnvValue(process.env.GOOGLE_OAUTH_CLIENT_SECRET),
    oauthRefreshToken: cleanEnvValue(process.env.GOOGLE_OAUTH_REFRESH_TOKEN),
  };
}
