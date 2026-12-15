# Receptomat
Cílem projektu je vytvořit responzivní webovou aplikaci pro inteligentní vyhledávání a plánování receptů na základě surovin, které má uživatel aktuálně doma. Uživatel v přehledném rozhraní zaškrtne dostupné ingredience a aplikace mu okamžitě vyfiltruje vhodné recepty včetně postupu přípravy, doby vaření a seznamu případně chybějících surovin.

## Spuštění ve Windows

V PowerShellu otevři složku projektu. Potřebuješ Python. Projekt byl ověřen s Pythonem 3.15.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py loaddata ukazkove_recepty
.\.venv\Scripts\python.exe manage.py runserver
```

Otevři v prohlížeči [Receptomat](http://127.0.0.1:8000/). Pro další spuštění stačí poslední příkaz. Server zastavíš klávesami **Ctrl+C**.

## Jak funguje výběr receptů

- Bez zaškrtnutých surovin se zobrazí všechny recepty.
- Po zaškrtnutí se zobrazí recepty, které využijí alespoň jednu vybranou surovinu. U každého uvidíš, které suroviny chybí.
- Přednost mají recepty, které využijí vybranou surovinu z nejkratší skupiny trvanlivosti. Při shodě rozhodne nižší počet chybějících surovin.

Django načítá recepty z místní SQLite databáze. Příkaz `loaddata` do ní při prvním spuštění nahraje šest ukázkových receptů ze souboru `recepty/fixtures/ukazkove_recepty.json`. Po instalaci závislostí běží aplikace lokálně bez připojení k internetu.

## Správa receptů a surovin

Před prvním přihlášením vytvoř tabulky administrace a účet správce:

```powershell
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py createsuperuser
```

Spusť server a přihlas se na stránce [Správa Receptomatu](http://127.0.0.1:8000/admin/). Nejprve přidej suroviny a zvol jejich trvanlivost. Potom přidej recept, vyplň dobu přípravy v minutách, napiš postup a vyber suroviny. Uložený recept se objeví na hlavní stránce.

Ukázková data načítej při založení databáze. Opětovné načtení může přepsat změny v ukázkových receptech a surovinách.

## Plán vaření

Tlačítkem **Přidat do plánu** si ulož recept na později. V plánu můžeš u každého receptu nastavit datum vaření. Pod plánem najdeš součet dob přípravy a společný nákupní seznam podle surovin, které máš doma. Plán včetně dat se ukládá v prohlížeči.
