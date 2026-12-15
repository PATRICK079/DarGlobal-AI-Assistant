let client;

export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || client || !process.env.TRACEKESTREL_API_KEY) return;
  try {
    const sdk = await import("@tracekestrel/sdk");
    client = sdk.createClient({
      runtime: "Next.js",
      endpoint: (process.env.TRACEKESTREL_ENDPOINT || "").replace(/\/$/, "") + "/sdk/service/da6498268e99511d9ba0df3c/sdk/version/0.1.0"
    });
  } catch {
    console.warn("TraceKestrel initialization skipped");
  }
}

export async function onRequestError(error) {
  if (!client) return;
  try {
    client.captureException(error);
    await client.flush();
  } catch {
    console.warn("TraceKestrel reporting skipped");
  }
}
