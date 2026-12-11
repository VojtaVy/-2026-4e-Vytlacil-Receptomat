const klicPlanu = "receptomat-plan-vareni";
const seznamPlanu = document.querySelector("#plan-recepty");
const prazdnyPlan = document.querySelector("#plan-prazdny");
const kartyPlanu = new Map(
    Array.from(document.querySelectorAll("[data-recept-id]"), karta => [karta.dataset.receptId, karta])
);
const ulozeneRecepty = new Set();

try {
    const ulozenaId = JSON.parse(localStorage.getItem(klicPlanu));
    if (Array.isArray(ulozenaId)) {
        for (const id of ulozenaId) {
            if (kartyPlanu.has(id)) {
                ulozeneRecepty.add(id);
            }
        }
    }
} catch {
    // Plán lze používat i bez uložení v prohlížeči.
}

function zobrazPlan() {
    seznamPlanu.replaceChildren();
    prazdnyPlan.hidden = ulozeneRecepty.size > 0;

    for (const [id, karta] of kartyPlanu) {
        const tlacitko = karta.querySelector(".pridat-do-planu");
        const jeVPlanu = ulozeneRecepty.has(id);
        tlacitko.textContent = jeVPlanu ? "Odebrat z plánu" : "Přidat do plánu";
        tlacitko.classList.toggle("v-planu", jeVPlanu);
    }

    for (const id of ulozeneRecepty) {
        const karta = kartyPlanu.get(id);
        const nazev = karta.querySelector("h3").textContent;
        const doba = karta.dataset.dobaPripravy;
        const polozka = document.createElement("li");
        polozka.textContent = nazev + " · " + doba + " min";

        const odebrat = document.createElement("button");
        odebrat.type = "button";
        odebrat.textContent = "Odebrat";
        odebrat.setAttribute("aria-label", "Odebrat z plánu: " + nazev);
        odebrat.addEventListener("click", () => {
            zmenPlan(id);
            const dalsiTlacitko = seznamPlanu.querySelector("button");
            (dalsiTlacitko || prazdnyPlan).focus();
        });

        polozka.append(odebrat);
        seznamPlanu.append(polozka);
    }
}

function zmenPlan(id) {
    if (ulozeneRecepty.has(id)) {
        ulozeneRecepty.delete(id);
    } else {
        ulozeneRecepty.add(id);
    }

    try {
        localStorage.setItem(klicPlanu, JSON.stringify([...ulozeneRecepty]));
    } catch {
        // Změna se projeví i při zablokovaném úložišti.
    }
    zobrazPlan();
}

for (const [id, karta] of kartyPlanu) {
    karta.querySelector(".pridat-do-planu").addEventListener("click", () => zmenPlan(id));
}
zobrazPlan();
