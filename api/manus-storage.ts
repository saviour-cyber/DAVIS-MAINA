export default async function handler(req, res) {
  // Extract the path from the original URL
  let key = req.url?.replace(/^\/api\/manus-storage\/?/, "").replace(/^\/manus-storage\/?/, "").split('?')[0];

  if (!key) {
    res.status(400).send("Missing storage key");
    return;
  }

  const forgeBaseUrl = (process.env.BUILT_IN_FORGE_API_URL || "").replace(/\/+$/, "");
  const forgeKey = process.env.BUILT_IN_FORGE_API_KEY;

  if (!forgeBaseUrl || !forgeKey) {
    res.status(500).send("Storage proxy not configured. Make sure BUILT_IN_FORGE_API_URL and BUILT_IN_FORGE_API_KEY are set in Vercel.");
    return;
  }

  try {
    const forgeUrl = new URL("v1/storage/presign/get", forgeBaseUrl + "/");
    forgeUrl.searchParams.set("path", key);

    const forgeResp = await fetch(forgeUrl, {
      headers: { Authorization: `Bearer ${forgeKey}` },
    });

    if (!forgeResp.ok) {
      res.status(502).send("Storage backend error");
      return;
    }

    const data = await forgeResp.json();
    if (!data.url) {
      res.status(502).send("Empty signed URL");
      return;
    }

    // Redirect to the pre-signed URL (temporary redirect)
    res.redirect(307, data.url);
  } catch (error) {
    console.error("Storage proxy error:", error);
    res.status(502).send("Storage proxy error");
  }
}
