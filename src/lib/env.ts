import type { GoogleEnvConfig } from "@/types";

/**
 * Reads Google Sheets & Drive configuration from server environment variables.
 */
export function getGoogleEnvConfig(): GoogleEnvConfig {
  return {
    serviceAccountEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL ?? "",
    privateKey: (process.env.GOOGLE_PRIVATE_KEY ?? "").replace(/\\n/g, "\n"),
    sheetId: process.env.SHEET_ID ?? "",
    driveFolderId: process.env.DRIVE_FOLDER_ID ?? "",
  };
}
