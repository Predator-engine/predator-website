(() => {
    const countElement = document.getElementById("visitor-count");
    if (!countElement) return;

    countElement.textContent = "…";

    // Count unique visits only on the published GitHub Pages site.
    if (window.location.hostname !== "predator-engine.github.io") {
        countElement.textContent = "—";
        return;
    }

    const endpoint = new URL(
        "https://counterapi.com/api/predator-engine.github.io/view/predator-website-home"
    );
    endpoint.searchParams.set("unique", "true");

    fetch(endpoint, { cache: "no-store", mode: "cors" })
        .then((response) => {
            if (!response.ok) throw new Error(`CounterAPI returned ${response.status}`);
            return response.json();
        })
        .then((result) => {
            const count = Number(result?.value);
            if (!Number.isFinite(count)) throw new Error("CounterAPI returned no count");
            countElement.textContent = count.toLocaleString("en-US");
            countElement.title = "Unique website visitors";
        })
        .catch((error) => {
            console.error("Visitor counter could not be loaded:", error);
            countElement.textContent = "Unavailable";
            countElement.title = "The visitor counter service could not be reached";
        });
})();