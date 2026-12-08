// dotenv-webpack replaces these direct references at build time.
declare const process: {
  readonly env: {
    readonly VITE_API_BASE_URL?: string;
    readonly ORGANIZATION_ID?: string;
  };
};

/** Client environment settings for the Vivid API. */
export const VIVID_API_CONFIG = {
  VITE_API_BASE_URL: (
    process.env.VITE_API_BASE_URL?.trim() || "https://renderadmin.vivid3d.tech"
  ).replace(/\/+$/, ""),
  ORGANIZATION_ID: process.env.ORGANIZATION_ID?.trim(),
} as const;
