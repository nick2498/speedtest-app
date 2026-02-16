import axios from "axios";

export async function getISP() {
    const res = await axios.get("https://ipapi.co/json/");
    return {
        isp: res.data.org,
        country: res.data.country_name,
        city: res.data.city
    };
}