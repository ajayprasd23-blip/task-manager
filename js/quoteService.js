

async function fetchQuote() {

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        // HTTP Error Checking
        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.log("Error fetching quote:", error);
        return null;
    }
}

export { fetchQuote };
