// A temporary connection error should not silence the island for the whole visit.
export async function retryAsset(read) {
  try { return await read(); }
  catch {
    await new Promise(resolve => setTimeout(resolve, 750));
    return read();
  }
}

export async function bytes(url) {
  const stop = new AbortController();
  const timer = setTimeout(() => stop.abort(), 45000);
  try {
    const response = await fetch(url, {signal:stop.signal});
    if (!response.ok) throw Error('Unavailable asset '+response.status);
    return await response.arrayBuffer();
  } finally { clearTimeout(timer); }
}