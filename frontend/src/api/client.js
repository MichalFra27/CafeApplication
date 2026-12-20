

async function fetchAPI(params) {
    const API_URL = import.meta.env.VITE_API_URL 
    try {
        const response = await fetch(`${API_URL}${params}`)
        if(!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        return await response.json(); // return the data
    } catch(error) {
        console.error(error.message);
        return []; // safe fallback so map doesn't crash
    }
}

export default fetchAPI;