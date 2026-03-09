import axios from "axios";

export async function dictionaryValue(query){
    const apiKey = 'k7cmmGGaLv7igf1QgLgSxg==On3VWiHV0ajSxSEc';
    const headers = { 'X-Api-Key': apiKey };
    
    try {
        const res = await axios.get(
            `https://api.api-ninjas.com/v1/dictionary?word=${query}`,
            { headers }
        );
        return res.data;  
    } catch(err){
        console.log("Error:", err);
        return { error: "API error" };
    }
}
