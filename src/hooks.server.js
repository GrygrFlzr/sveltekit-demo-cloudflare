export async function handle({ event, resolve }) {
  const response = await resolve(event);
  const acceptEncoding = event.request.headers.get("accept-encoding") || "";
  if (
    acceptEncoding.includes("br") ||
    acceptEncoding.includes("gzip") ||
    acceptEncoding.includes("zstd") ||
    acceptEncoding.includes("deflate")
  ) {
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    headers.set("cf-cache-status", "DYNAMIC");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
}
