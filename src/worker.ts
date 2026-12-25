// Answers requests for /video/* and nothing else (run_worker_first in wrangler.jsonc).
//
// Cloudflare serves a Worker's static assets whole, whatever part of a file the browser
// asked for. A browser that gets a whole film when it asked for a part of it cannot jump
// about in it: Chrome starts the film again from the beginning, and Safari may not play it
// at all. So this reads the file and hands out the part that was asked for.

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

/** The films are a few megabytes. A file far larger than that is passed on whole, not held in memory. */
const LARGEST = 64 * 1024 * 1024;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 200 || (request.method !== "GET" && request.method !== "HEAD")) return asset;

    const headers = new Headers(asset.headers);
    headers.set("Accept-Ranges", "bytes");
    const whole = () => new Response(asset.body, { status: 200, headers });

    // One range of bytes, and only of the file the browser already has a part of.
    const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
    const ifRange = request.headers.get("If-Range");
    const sameFile = !ifRange || ifRange === asset.headers.get("ETag");
    if (request.method === "HEAD" || !range || (range[1] === "" && range[2] === "") || !sameFile) return whole();
    if (Number(asset.headers.get("Content-Length")) > LARGEST) return whole();

    const bytes = new Uint8Array(await asset.arrayBuffer());
    const size = bytes.byteLength;
    // "bytes=-500" is the last 500 bytes; "bytes=500-" is everything from byte 500 on.
    const start = range[1] === "" ? Math.max(0, size - Number(range[2])) : Number(range[1]);
    const end = range[1] === "" || range[2] === "" ? size - 1 : Math.min(Number(range[2]), size - 1);
    headers.delete("Content-Length");

    if (start >= size || start > end) {
      headers.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    return new Response(bytes.subarray(start, end + 1), { status: 206, headers });
  },
};
