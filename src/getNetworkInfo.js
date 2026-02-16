export async function getNetworkInfo() {
    const res = await fetch("https://ipapi.co/json/");
    const d = await res.json();
    return {
        isp: d.org,
        country: d.country_name,
        city: d.city,
        lat: d.latitude,
        lng: d.longitude
    };
}