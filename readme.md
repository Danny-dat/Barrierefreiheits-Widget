# Dynamisches Barrierefreiheits-Widget

Ein vielseitiges, aufklappbares Widget zur Verbesserung der Barrierefreiheit von Webseiten.

## Funktionen

- **Vorlesefunktion:** Liest den Inhalt des aktuell sichtbaren Seitenabschnitts vor.
- **Dynamische Stimmenauswahl:** Lädt die im Browser verfügbaren Stimmen und bietet eine Auswahl.
- **Absatz-Highlighting:** Hebt den aktuell vorgelesenen Absatz visuell hervor.
- **Kontrast-Modus:** Schaltet die Seite in einen Hochkontrast-Modus um.
- **Schriftgrößen-Anpassung:** Ermöglicht das Vergrößern und Verkleinern der Schriftart.
- **Aufklappbares Menü:** Ein sauberes UI, das sich bei Bedarf öffnet.

## Installation

1.  **Abhängigkeiten:** Stelle sicher, dass du [Font Awesome](https://fontawesome.com/) für die Icons in deinem Projekt eingebunden hast. Füge dazu folgenden Link in den `<head>` deiner HTML-Datei ein:
    ```html
    <link rel="stylesheet" href="[https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css](https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css)">
    ```

2.  **HTML:** Kopiere den Inhalt von `widget.html` und füge ihn direkt nach dem öffnenden `<body>`-Tag in deiner Haupt-HTML-Datei ein.
    ```html
    <body>
        ...
    ```
    Damit die Vorlesefunktion die Abschnitte deiner Seite erkennen kann, müssen die Hauptsektionen deines Inhalts die Klasse `snap-section` erhalten.
    ```html
    <header id="hero" class="snap-section">...</header>
    <section id="about" class="snap-section">...</section>
    ```

3.  **CSS:** Binde die `widget.css`-Datei im `<head>` deiner HTML-Datei ein.
    ```html
    <link rel="stylesheet" href="pfad/zu/widget.css">
    ```

4.  **JavaScript:** Binde die `widget.js`-Datei ganz am Ende deiner HTML-Datei ein, direkt vor dem schließenden `</body>`-Tag.
    ```html
    <script src="pfad/zu/widget.js"></script>
    </body>
    ```

5.  **Bild:** Lege das Bild `barrierefreiheit.png` in einen Ordner namens `img` im Hauptverzeichnis deines Projekts.

Fertig! Das Widget sollte nun auf deiner Seite erscheinen und funktionieren.