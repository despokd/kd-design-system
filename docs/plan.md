# Plan: KD als Monorepo

Stand: 31.12.2026. Es gibt noch keinen Paket-Code. Dieser Plan legt fest, was gebaut wird und in welcher Reihenfolge.

## Kurzfassung

- Drei npm-Pakete in einem Repo: ein gemeinsamer Kern, ein Svelte-Paket und ein Vue-Paket. Alles in TypeScript.
- Die Pakete enthalten nur allgemeine Komponenten. Seitenspezifisches wie eine Kontaktzeile entsteht in der jeweiligen Website durch Zusammensetzen. Storybook zeigt dafür Rezepte.
- Storybook ist Katalog und Testfläche zugleich: Dieselben Playwright-Tests laufen gegen die Svelte- und die Vue-Fassung.

## Wer KD nutzt

| Website | Technik | Heute | Paket |
| --- | --- | --- | --- |
| kdomaratius.de | Svelte 5, Rollup | Carbon | Svelte |
| gather-games | Svelte 5, Rollup | Carbon | Svelte |
| linky | SvelteKit 3 | Flowbite, Tailwind | Svelte |
| tequilian.de | SvelteKit 3 | eigenes SCSS | Svelte |
| contact-reader | Vue 3.5, Vite | Vuetify 4 | Vue |

## Aufbau

```
kd-design-system/
├─ AGENTS.md, CLAUDE.md
├─ .agents/skills/          Anleitungen für wiederkehrende Arbeiten
├─ docs/                    dieser Plan, Frontend-Regeln
├─ packages/
│  ├─ core/                 @despokd/kd
│  │  ├─ css/               tokens.css, base.css, fonts.css, components/*.css
│  │  └─ src/               Prop-Typen, Klassennamen, Logik ohne Framework
│  ├─ svelte/               @despokd/kd-svelte, mit .storybook/
│  └─ vue/                  @despokd/kd-vue, mit .storybook/
├─ stories/                 gemeinsame Beispieldaten für beide Storybooks
└─ e2e/                     Playwright-Tests, einmal für beide
```

npm Workspaces reichen als Werkzeug. Alle Websites nutzen npm, und bei drei Paketen bringen Nx oder Turborepo noch nichts.

### Eigenständige Pakete oder Hüllen um Web Components?

| | Gemeinsamer Kern, native Komponenten (**Empfehlung**) | Web Components mit dünnen Hüllen | Zwei getrennte Pakete |
| --- | --- | --- | --- |
| Aussehen | einmal, im Kern | einmal, im Kern | doppelt |
| Markup | je Framework | einmal | je Framework |
| Statisch erzeugte Seiten | normales HTML | brauchen zusätzliche Arbeit, Inhalt erscheint sonst erst mit JavaScript | normales HTML |
| Slots, Formulare, Typen | wie im Framework gewohnt | Umwege, besonders bei Formularfeldern | wie gewohnt |
| Pflege | zwei kurze Vorlagen je Komponente | eine Komponente, zwei Hüllen | alles doppelt |

Die Komponenten bestehen überwiegend aus Markup und CSS, und Dialog, Aufklappen und Menü übernimmt der Browser (`dialog`, `details`). Doppelt ist also nur die kurze Vorlage. Logik wie Bildausschnitt, Zählwerk oder Themenwahl steht einmal in `core`. Dass beide Fassungen gleich bleiben, prüfen die Tests.

### Einbinden

```svelte
<script lang="ts">
  import "@despokd/kd/kd.css";
  import { Button } from "@despokd/kd-svelte";
</script>
<Button variant="line">Code kopieren</Button>
```

```vue
<script setup lang="ts">
import "@despokd/kd/kd.css";
import { Button } from "@despokd/kd-vue";
</script>
<template><Button variant="line">Code kopieren</Button></template>
```

- `kd.css` enthält keine Schriften. `fonts.css` ist getrennt, weil der eigene CSS-Bau von kdomaratius.de Verweise auf Schriftdateien nicht umschreibt. Dort werden die Dateien nach `public/` kopiert. Externe Schriftserver kommen nicht in Frage, die CSP der Seiten sperrt sie.
- Die Pakete haben keine Laufzeit-Abhängigkeit außer `@despokd/kd`. Svelte und Vue sind Peer Dependencies.
- Die veröffentlichten Pakete geben kein `engines` an. linky erzwingt mit `engine-strict` die Node-Angaben seiner Pakete und würde sich mit einer Node-24-Vorgabe auf Node 22 nicht mehr installieren lassen.

## Komponenten

### Drei Ebenen

1. **Baustein:** ein Element mit einer Aufgabe, etwa Button oder TextField.
2. **Muster:** eine allgemeine Anordnung mit benannten Slots, etwa Tile oder Row. Sie kennt Bild, Titel und Aktionen, aber keine Kontakte oder Spiele.
3. **Rezept:** eine seitenspezifische Komponente aus Ebene 1 und 2. Sie lebt in der Website, nicht im Paket. In Storybook steht sie unter „Rezepte“ als Beispiel und wird mitgetestet.

Regeln:

- Eine Paket-Komponente trägt keinen Fachbegriff im Namen, in Props oder in Slots.
- Ein Rezept braucht kein eigenes CSS außer Layout. Reicht das nicht, fehlt dem Muster ein Slot oder eine Variante, und die Erweiterung gehört ins Paket.
- Brauchen zwei Websites dasselbe Rezept, wird geprüft, ob ein allgemeines Muster darin steckt.

### Aufteilung des heutigen Bestands

Das [KD-Artefakt](https://claude.ai/artifact/BcFCdETCRzAsM8dcYPeSL5) hat 49 Komponenten. 40 gehen in die Pakete, 9 werden Rezepte. Vier allgemeine kommen neu dazu, weil die Rezepte sie brauchen. Zusammen sind es 44 Paket-Komponenten.

| Ebene | Komponenten |
| --- | --- |
| Bausteine | Button, IconButton, Link, TitleCard, Tag, StatusBadge, Loading, Avatar, Media, TextField, Switch, **Checkbox**, **Slider**, Grid |
| Muster, Inhalt | Tile, **Row**, **Disclosure**, Panel, Slab, CodeBlock, Article, EmptyState, EmbedFrame, Mention |
| Muster, Eingabe | FilterGroup, MultiSelect, DateField, FieldGroup, FileUpload, SearchResults, ImageCrop, HexButton |
| Muster, Rückmeldung | Alert, Toast, Modal, Steps, SegmentCounter, TrioStatus |
| Muster, Navigation | AppHeader, Navigation, SideNav, Footer, FloatingBar, ActionMenu |

**Fett** ist neu. Zwei werden für allgemeinen Gebrauch umbenannt: `Portrait` wird `Media` (Bild mit Seitenverhältnis, Ersatztext bei fehlendem Bild und den Fassungen orange, natürlich, Sechseck), `ProjectSlab` wird `Slab`.

| Rezept | Zusammengesetzt aus | Website |
| --- | --- | --- |
| ContactRow | Row, Avatar, Link, IconButton | contact-reader |
| FormDialog | Modal, TextField, DateField, FieldGroup, Button | contact-reader |
| GameTile | Tile, Media, StatusBadge, Button | gather-games |
| InlineForm | TextField, Button | gather-games |
| LinkButton | Button mit Slot für die Nummer | linky |
| LinkCard | Tile, Media | kdomaratius.de |
| ReferenceRow | Row, Media, TitleCard | kdomaratius.de |
| SnippetRow | Disclosure, Tag, CodeBlock | kdomaratius.de |
| ThemeSwitch | FilterGroup, Themenwahl aus `core` | linky, kdomaratius.de |

Carbon-Komponenten, die im Artefakt nur vorgemerkt sind, werden erst gebaut, wenn eine Website sie braucht.

## TypeScript

- `strict`, ohne `any` in öffentlichen Typen. Prop-Typen stehen einmal in `core`, beide Pakete übernehmen sie.
- **TypeScript 6.0 statt 7.** `vue-tsc` 3.4 startet mit TypeScript 7.1 nicht, und `typescript-eslint` erlaubt nur Versionen unter 6.1. Wechsel, sobald beide es können.
- Geprüft wird mit `tsc`, `svelte-check` und `vue-tsc`. Gebaut wird `core` mit `tsc`, Svelte mit `svelte-package`, Vue mit Vite und `vue-tsc` für die Typen.
- Entwickelt wird auf Node 24, weil `@sveltejs/package` 4 das verlangt.

## Storybook

- Storybook 11, je eines für Svelte und Vue. Ein Storybook kann nur ein Framework darstellen.
- Titel, Namen der Stories und Beispieldaten sind in beiden gleich. Die Daten liegen in `stories/`. Ein Skript vergleicht die Listen beider Storybooks und schlägt bei Abweichungen fehl.
- Gliederung: Grundlagen, Bausteine, Muster, Rezepte. Umschalter für Dunkel und Hell in der Werkzeugleiste.
- Jede Story zeigt einen Zustand. Barrierefreiheit prüft das Add-on `a11y` schon beim Entwickeln.
- Svelte-Stories nutzen `defineMeta` aus `@storybook/svelte-vite`. Das frühere Zusatzpaket `addon-svelte-csf` bricht in Version 11 den Build ab.
- Veröffentlichung später als statische Seite auf deinem Server, etwa `kd.kdomaratius.de/svelte` und `/vue`.

## e2e-Tests

Playwright öffnet die gebauten Storybooks. Jeder Test ist einmal geschrieben und läuft als Projekt `svelte` und `vue`.

| Prüfung | Was sie sichert | Umfang |
| --- | --- | --- |
| Verhalten | Maus, Tastatur, Fokus, Formulare, gesucht über Rolle und Beschriftung | jede Komponente mit Bedienung |
| Barrierefreiheit | axe ohne Befund | jede Story, Dunkel und Hell |
| Gleichheit | dieselben Stories in beiden Paketen | alle |
| Aussehen | **ein** Referenzbild für beide Frameworks, so fällt jeder Unterschied auf | jede Story, Dunkel; Hell für Grundlagen und Farben |
| Schmale Schirme | nichts läuft bei 360px über | Muster und Rezepte |
| Reduzierte Bewegung | Anzeigen stehen still | Loading, SegmentCounter |
| Paket | `npm pack`, Installation in einer kleinen Rollup-, SvelteKit- und Vite-Vue-Seite, Bau und Aufruf ohne JavaScript bei der statischen Seite | je Paket |

- **Browser:** Chromium bei jedem Pull Request. Firefox und WebKit zusätzlich auf `main` und vor jeder Version. Bilder nur in Chromium.
- **Referenzbilder** entstehen nur im Playwright-Container der CI, weil Schriften je Betriebssystem anders aussehen.
- **Server:** Die Storybooks werden mit `sirv` ausgeliefert. `vite preview` hielt im Versuch bei schnell aufeinanderfolgenden Läufen seine Sperre.
- **Einheitentests** mit Vitest nur für Rechenlogik in `core`, etwa Datum ohne Jahr oder Bildausschnitt.

### CI

Ein Workflow bei jedem Pull Request: Lint und Typen, Pakete und Storybooks bauen, dann die Tests für Svelte und Vue parallel. Erst wenn alles grün ist, kann gemergt werden.

## AGENTS.md, Frontend-Anweisungen und Skills

Diese Dateien liegen dem Plan schon bei:

- `AGENTS.md`: was jede Sitzung wissen muss. `CLAUDE.md` bindet sie nur ein.
- `docs/frontend.md`: Gestaltung, CSS, Barrierefreiheit, Svelte, Vue.
- `.agents/skills/`: `add-component`, `compose-recipe`, `write-e2e-test`. Claude Code liest nur `.claude/skills/`, deshalb liegen dort Verweise auf dieselben Ordner.

Später kommt eine kurze Anleitung ins Paket `@despokd/kd`, auf die die `AGENTS.md` jeder Website verweist. So wissen Agenten dort, welche Komponenten es gibt und wie man Rezepte baut.

## Versionen und Veröffentlichung

- Alle drei Pakete tragen immer dieselbe Version. 1.0.0 heißt „Neon Genesis Evangelion“, davor erscheinen `1.0.0-alpha.N`.
- Veröffentlicht wird auf npm durch eine GitHub Action bei einem Versions-Tag, mit Trusted Publishing statt gespeichertem Token.
- Die allererste Version muss vermutlich von Hand hochgeladen werden, weil npm die Freigabe in den Einstellungen eines bestehenden Pakets verwaltet.

## Reihenfolge

Jede Stufe ist ein eigener Pull Request oder mehrere kleine. Eine Komponente ist erst fertig, wenn Svelte, Vue, Stories und Tests da sind.

1. **Gerüst:** Workspaces, TypeScript, Lint, CI, Farben und Schriften aus dem Artefakt, zwei leere Storybooks. Ab hier gilt das Repo als Quelle, das Artefakt wird nur noch nachgezogen.
2. **Durchstich:** Button, Modal, Media, Tile und das Rezept LinkCard, mit allen Testarten aus der Tabelle. Danach steht fest, ob der Aufbau trägt.
3. **kdomaratius.de:** alle Komponenten, die Entwurf D braucht. `1.0.0-alpha` auf npm, danach Einbau in der Website.
4. **gather-games und linky:** SearchResults, EmbedFrame und die übrigen Teile dieser Seiten.
5. **contact-reader:** Eingabe-Muster wie FieldGroup, DateField und ImageCrop. Vuetify wird Ansicht für Ansicht ersetzt.
6. **tequilian.de:** FloatingBar. Danach 1.0.0.

## Was geprüft wurde

Ein Wegwerf-Versuch mit einem Button hat den Aufbau bestätigt, nicht mehr:

- Kern, Svelte- und Vue-Paket bauen mit TypeScript 6.0.3 und liefern Typen. Mit 7.1.2 bricht `vue-tsc` ab.
- Storybook 11.1.2 baut für beide Frameworks, die Stories haben dieselbe Kennung.
- Ein einziger Playwright-Test mit axe und einem gemeinsamen Referenzbild läuft gegen beide Storybooks durch.

Noch offen: Bau in den echten Websites, Firefox und WebKit, Veröffentlichung auf npm.

## Offene Punkte

- **npm-Name:** `@despokd/…` setzt ein npm-Konto oder eine Organisation `despokd` voraus. Unter diesem Namen gibt es noch kein Paket, das Konto selbst ist nicht geprüft.
- **Entwurf D** ist noch nicht als Richtung für kdomaratius.de bestätigt. Das betrifft erst Stufe 3.
