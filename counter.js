(() => {
    const countElement = document.getElementById("visitor-count");
    if (!countElement) return;

    const counterKey = "predator-engine-github-io-predator-website-home-v1";
    const sessionKey = `predator-visit-counted:${counterKey}`;

    // GitHub Pages is static, so the shared total is stored by a public counter API.
    if (window.location.hostname !== "predator-engine.github.io") {
        countElement.textContent = "—";
        countElement.title = "Visit totals are available on the published website";
        return;
    }

    let countedThisSession = false;
    try {
        countedThisSession = window.sessionStorage.getItem(sessionKey) === "1";
    } catch (error) {
        // If session storage is disabled, count this page load normally.
    }

    const action = countedThisSession ? "get" : "hit";
    const endpoint = `https://countapi.mileshilliard.com/api/v1/${action}/${counterKey}`;

    countElement.textContent = "…";
    fetch(endpoint, { cache: "no-store", mode: "cors" })
        .then((response) => {
            if (!response.ok) throw new Error(`Visitor counter returned ${response.status}`);
            return response.json();
        })
        .then((result) => {
            const count = Number(result && result.value);
            if (!Number.isFinite(count)) throw new Error("Visitor counter returned no count");
            if (!countedThisSession) {
                try {
                    window.sessionStorage.setItem(sessionKey, "1");
                } catch (error) {
                    // The count is still displayed when browser storage is disabled.
                }
            }
            countElement.textContent = count.toLocaleString("en-US");
            countElement.title = "Website visits (one count per browser tab session)";
        })
        .catch((error) => {
            console.error("Visitor counter could not be loaded:", error);
            countElement.textContent = "Unavailable";
            countElement.title = "The visitor counter service could not be reached";
        });
})();
