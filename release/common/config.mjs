// Release build inputs: Gazec update channel and public key.
import { appendFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { publicKey, signingKey } from "./update-signing.mjs";
import { workspaceVersion } from "./version.mjs";

export const version = () => workspaceVersion();

export const channelOf = (version) => {
  if (/-nightly(?:\.|$)/.test(version)) return "nightly";
  if (version.includes("-")) return "beta";
  return "stable";
};
export function channelBase() {
  const url = new URL(process.env.GAZEC_UPDATE_URL);
  if (url.protocol !== "https:" || url.search || url.hash || url.username || url.password) {
    throw new Error("GAZEC_UPDATE_URL must be an HTTPS directory URL");
  }
  return url.href.replace(/\/+$/, "");
}

function releaseConfig({ version, key }) {
  return {
    version, channel: channelOf(version), productName: "Gazec", identifier: "io.github.nzyyyy.gazec",
    updateChannels: `${channelOf(version)}=${channelBase()}`, updatePublicKey: publicKey(key),
  };
}

function main() {
  const args = process.argv.slice(2);
  const value = (flag) => args.includes(flag) ? args[args.indexOf(flag) + 1] : undefined;
  const config = releaseConfig({ version: version(), key: signingKey() });
  if (value("--output")) writeFileSync(value("--output"), `${JSON.stringify(config)}\n`);
  else process.stdout.write(`${JSON.stringify(config)}\n`);
  if (process.env.GITHUB_ENV) {
    appendFileSync(process.env.GITHUB_ENV,
      `GAZEC_UPDATE_CHANNELS=${config.updateChannels}\nGAZEC_UPDATE_PUBLIC_KEY=${config.updatePublicKey}\n`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
