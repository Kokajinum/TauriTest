# TauriTest

Ukázková desktopová aplikace postavená na [Tauri v2](https://tauri.app) s Rust backendem a Vite + vanilla JS frontendem.

Aplikace demonstruje základní Tauri funkci: volání Rust příkazu (`#[tauri::command]`) z JavaScriptu přes `invoke()`.

---

## Požadavky

Před prvním spuštěním je potřeba nainstalovat:

| Nástroj | Verze | Odkaz |
|---|---|---|
| Node.js | >= 18 | https://nodejs.org |
| Rust + Cargo | aktuální stable | https://rustup.rs |
| WebView2 | (Windows) | předinstalován na Win 10/11 |

### Instalace Rust (rustup)

```powershell
# Stáhni a spusť instalátor
winget install Rustlang.Rustup
# nebo ručně z https://rustup.rs
```

Po instalaci **zavři a znovu otevři terminál**, aby se `cargo` a `rustc` přidaly do PATH.

---

## Instalace závislostí

```bash
npm install
```

---

## Spuštění (vývojový mód)

```bash
npm run tauri dev
```

Tím se:
1. spustí Vite dev server na `http://localhost:1420`
2. zkompiluje Rust backend (první kompilace trvá ~2 minuty)
3. otevře nativní okno aplikace

---

## Build (produkce)

Před buildem je potřeba vygenerovat ikony aplikace:

```bash
# Vytvoří ikony ze souboru src-tauri/icons/app-icon.png (1024×1024 px)
npm run tauri icon src-tauri/icons/app-icon.png
```

Pak:

```bash
npm run tauri build
```

Výsledný instalátor najdeš v `src-tauri/target/release/bundle/`.

---

## Struktura projektu

```
TauriTest/
├── index.html              # Hlavní HTML stránka (Vite root)
├── vite.config.js          # Konfigurace Vite dev serveru
├── package.json            # Node závislosti a skripty
│
├── src/                    # Frontend (JavaScript + CSS)
│   ├── main.js             # Vstupní bod JS, volá Rust přes invoke()
│   └── styles.css          # Styly aplikace
│
└── src-tauri/              # Backend (Rust)
    ├── Cargo.toml          # Rust závislosti
    ├── build.rs            # Tauri build skript
    ├── tauri.conf.json     # Konfigurace Tauri (okno, bundle, ...)
    ├── capabilities/
    │   └── default.json    # Oprávnění API pro hlavní okno
    └── src/
        ├── main.rs         # Vstupní bod Rust procesu
        └── lib.rs          # Tauri příkazy (greet, ...)
```

---

## Jak přidat vlastní Rust příkaz

1. **Přidej funkci do `src-tauri/src/lib.rs`:**

```rust
#[tauri::command]
fn secist(a: i32, b: i32) -> i32 {
    a + b
}
```

2. **Zaregistruj příkaz v `invoke_handler`:**

```rust
.invoke_handler(tauri::generate_handler![greet, secist])
```

3. **Zavolej z JavaScriptu:**

```js
import { invoke } from "@tauri-apps/api/core";

const vysledek = await invoke("secist", { a: 5, b: 3 });
console.log(vysledek); // 8
```

---

## Jak otevřít zdrojový kód ve Visual Studio Code

### Metoda 1 – z průzkumníka souborů

1. Otevři složku `C:\Projects\TauriTest` v průzkumníku Windows
2. Klikni pravým tlačítkem myši do prázdného místa ve složce
3. Vyber **"Otevřít v terminálu"** nebo přímo **"Open with Code"** (pokud je dostupné po instalaci VS Code)

### Metoda 2 – z terminálu (nejrychlejší)

Otevři PowerShell nebo příkazový řádek a zadej:

```powershell
code C:\Projects\TauriTest
```

nebo pokud jsi již ve složce projektu:

```powershell
code .
```

### Metoda 3 – z VS Code přímo

1. Spusť **Visual Studio Code**
2. V menu vyber **File → Open Folder...** (`Ctrl+K`, `Ctrl+O`)
3. Naviguj do `C:\Projects\TauriTest` a klikni **Select Folder**

### Doporučená rozšíření pro VS Code

Po otevření projektu VS Code může nabídnout instalaci doporučených rozšíření. Případně je nainstaluj ručně:

| Rozšíření | ID | Účel |
|---|---|---|
| rust-analyzer | `rust-lang.rust-analyzer` | Rust autocomplete, chyby, refactoring |
| Tauri | `tauri-apps.tauri-vscode` | Tauri snippety a podpora |
| ESLint | `dbaeumer.vscode-eslint` | JavaScript linting |

Rychlá instalace přes terminál VS Code (`Ctrl+`` `):

```bash
code --install-extension rust-lang.rust-analyzer
code --install-extension tauri-apps.tauri-vscode
```
