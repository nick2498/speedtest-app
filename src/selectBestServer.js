export async function selectBestServer(list) {
    let best = null;
    let bestPing = Infinity;

    for (const s of list) {
        const t0 = performance.now();
        await fetch(s.base + "/ping.txt", { cache: "no-store" });
        const ping = performance.now() - t0;
        if (ping < bestPing) {
            bestPing = ping;
            best = s;
        }
    }
    return best;
}