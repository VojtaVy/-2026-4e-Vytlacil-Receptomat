const klicPlanu = "receptomat-plan-vareni";
const seznamPlanu = document.querySelector("#plan-recepty");
const prazdnyPlan = document.querySelector("#plan-prazdny");
const souhrnPlanu = document.querySelector("#souhrn-planu");
const dobaPlanu = document.querySelector("#doba-planu");
const seznamNakupu = document.querySelector("#plan-nakup");
const prazdnyNakup = document.querySelector("#nakup-prazdny");
const denNakupu = document.querySelector("#den-nakupu");
const kopirovatPlan = document.querySelector("#kopirovat-plan");
const stavKopirovaniPlanu = document.querySelector("#stav-kopirovani-planu");
const kartyPlanu = new Map(
    Array.from(document.querySelectorAll("[data-recept-id]"), karta => [karta.dataset.receptId, karta])
);
const ulozeneRecepty = new Map();

try {
    const ulozenyPlan = JSON.parse(localStorage.getItem(klicPlanu));
    if (Array.isArray(ulozenyPlan)) {
        for (const zaznam of ulozenyPlan) {
            const [id, datum] = Array.isArray(zaznam) ? zaznam : [zaznam, ""];
            if (kartyPlanu.has(id)) {
                ulozeneRecepty.set(id, typeof datum === "string" ? datum : "");
            }
        }
    }
} catch {
    // Plán lze používat i bez uložení v prohlížeči.
}

function zobrazPlan(aktivniRecept) {
    seznamPlanu.replaceChildren();
    prazdnyPlan.hidden = ulozeneRecepty.size > 0;

    for (const [id, karta] of kartyPlanu) {
        const tlacitko = karta.querySelector(".pridat-do-planu");
        const jeVPlanu = ulozeneRecepty.has(id);
        tlacitko.textContent = jeVPlanu ? "Odebrat z plánu" : "Přidat do plánu";
        tlacitko.classList.toggle("v-planu", jeVPlanu);
    }

    const serazenyPlan = [...ulozeneRecepty].sort(([, prvniDatum], [, druheDatum]) => {
        if (!prvniDatum || !druheDatum) {
            return Number(!prvniDatum) - Number(!druheDatum);
        }
        return prvniDatum.localeCompare(druheDatum, "cs", { numeric: true });
    });

    let celkovaDoba = 0;
    for (const [id, datum] of serazenyPlan) {
        const karta = kartyPlanu.get(id);
        const nazev = karta.querySelector("h3").textContent;
        const doba = karta.dataset.dobaPripravy;
        celkovaDoba += Number(doba);
        const polozka = document.createElement("li");
        polozka.textContent = nazev + " · " + doba + " min";

        const popisekData = document.createElement("label");
        popisekData.textContent = "Datum vaření";
        const poleData = document.createElement("input");
        poleData.type = "date";
        poleData.value = datum;
        poleData.setAttribute("aria-label", "Datum vaření: " + nazev);
        poleData.addEventListener("change", () => {
            ulozeneRecepty.set(id, poleData.value);
            ulozPlan();
            zobrazPlan(document.activeElement === poleData ? id : undefined);
        });
        popisekData.append(poleData);

        const odebrat = document.createElement("button");
        odebrat.type = "button";
        odebrat.textContent = "Odebrat";
        odebrat.setAttribute("aria-label", "Odebrat z plánu: " + nazev);
        odebrat.addEventListener("click", () => {
            zmenPlan(id);
            const dalsiTlacitko = seznamPlanu.querySelector("button");
            (dalsiTlacitko || prazdnyPlan).focus();
        });

        polozka.append(popisekData, odebrat);
        seznamPlanu.append(polozka);
        if (id === aktivniRecept) {
            poleData.focus({ preventScroll: true });
        }
    }

    souhrnPlanu.hidden = ulozeneRecepty.size === 0;
    dobaPlanu.textContent = "Příprava celkem: " + celkovaDoba + " min";

    const vybranyDen = denNakupu.value;
    const dny = new Set(serazenyPlan.map(([, datum]) => datum).filter(Boolean));
    denNakupu.replaceChildren(new Option("Celý plán", ""));
    for (const datum of dny) {
        const [rok, mesic, den] = datum.split("-");
        denNakupu.append(new Option(Number(den) + ". " + Number(mesic) + ". " + rok, datum));
    }
    if (dny.has(vybranyDen)) {
        denNakupu.value = vybranyDen;
    }
    zobrazNakup();
}

function zobrazNakup() {
    const dostupne = new Set(vybraneSuroviny());
    const chybici = new Map();

    for (const [id, datum] of ulozeneRecepty) {
        if (denNakupu.value && datum !== denNakupu.value) {
            continue;
        }
        const karta = kartyPlanu.get(id);
        for (const surovina of karta.querySelectorAll("[data-surovina]")) {
            const idSuroviny = surovina.dataset.surovina;
            if (!dostupne.has(idSuroviny)) {
                chybici.set(idSuroviny, surovina.textContent);
            }
        }
    }

    seznamNakupu.replaceChildren();
    const nazvy = [...chybici.values()].sort((a, b) => a.localeCompare(b, "cs"));
    for (const nazev of nazvy) {
        const polozka = document.createElement("li");
        polozka.textContent = nazev;
        seznamNakupu.append(polozka);
    }
    prazdnyNakup.hidden = chybici.size > 0;
    const textSeznamu = nazvy.join("\n");
    if (kopirovatPlan.dataset.seznam !== textSeznamu) {
        kopirovatPlan.dataset.seznam = textSeznamu;
        stavKopirovaniPlanu.textContent = "";
    }
    kopirovatPlan.hidden = nazvy.length === 0;
}

function ulozPlan() {
    try {
        localStorage.setItem(klicPlanu, JSON.stringify([...ulozeneRecepty]));
    } catch {
        // Změna se projeví i při zablokovaném úložišti.
    }
}

function zmenPlan(id) {
    if (ulozeneRecepty.has(id)) {
        ulozeneRecepty.delete(id);
    } else {
        ulozeneRecepty.set(id, "");
    }

    ulozPlan();
    zobrazPlan();
}

for (const [id, karta] of kartyPlanu) {
    karta.querySelector(".pridat-do-planu").addEventListener("click", () => zmenPlan(id));
}
vyber.addEventListener("change", zobrazNakup);
zrusitVyber.addEventListener("click", zobrazNakup);
denNakupu.addEventListener("change", zobrazNakup);
pripravKopirovani(kopirovatPlan, stavKopirovaniPlanu);
zobrazPlan();
