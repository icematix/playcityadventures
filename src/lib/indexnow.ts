/** Public IndexNow key. Search engines fetch `/{INDEXNOW_KEY}.txt` to verify ownership. */
export const INDEXNOW_KEY = "8b389990a084c5699161513685f0126d";

export const INDEXNOW_KEY_PATH = `/${INDEXNOW_KEY}.txt`;

export const INDEXNOW_HOST = "playcityadventures.com";

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export function indexNowKeyLocation(origin = `https://${INDEXNOW_HOST}`): string {
  return `${origin.replace(/\/$/, "")}${INDEXNOW_KEY_PATH}`;
}
