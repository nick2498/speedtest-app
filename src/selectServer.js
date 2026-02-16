export async function selectBestServer(servers) {
    let best = null;
    let bestPing = Infinity;

    for (const s of servers) {
        const start = performance.now();
        await fetch(s.url, { method: "HEAD" });
        const ping = performance.now() - start;

        if (ping < bestPing) {
            bestPing = ping;
            best = s;
        }
    }
    return best;
}