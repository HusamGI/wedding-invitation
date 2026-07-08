import { headers } from "next/headers";
import { userAgentFromString } from "next/server";

export async function getDeviceType() {
  const headersList = await headers(); // Node.js Server API
  const userAgent = headersList.get("user-agent") || "";
  const { device } = userAgentFromString(userAgent);
  return device.type === "mobile" ? "mobile" : "desktop";
}
