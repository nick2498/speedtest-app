export async function multiThreadDownload(url, threads = 4, duration = 4000) {
    let bytes = 0;
    let active = true;

    const worker = async () => {
        while (active) {
            const res = await fetch(url + "?r=" + Math.random());
            const buf = await res.arrayBuffer();
            bytes += buf.byteLength;
        }
    };

    const jobs = Array.from({ length: threads }, worker);

    setTimeout(() => (active = false), duration);
    await Promise.all(jobs);

    const mbps = (bytes * 8) / (duration / 1000) / 1e6;
    return mbps;
}