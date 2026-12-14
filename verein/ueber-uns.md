---
title: Über uns
permalink: /verein/ueber-uns/
kurz: Der SC Real Wien wurde 2024 gegründet. Wir sind ein junger Verein mit zwei Mannschaften im Wiener Unterhaus.
---

## Wie alles begann

Im Frühjahr 2024 spielte eine Gruppe von Freunden jeden Sonntag auf einem Käfig in Favoriten. Irgendwann reichte das nicht mehr: Sie wollten um Punkte spielen, mit Schiedsrichter, Tabelle und eigenem Wappen. Im Sommer 2024 wurde der SC Real Wien gegründet und beim Wiener Fußball-Verband angemeldet.

Zwei Jahre später hat der Verein eine Kampfmannschaft in der 1. Klasse B, eine U23 und über vierzig aktive Spieler.

## Unser Wappen

Dunkelblau steht für Wien bei Nacht, wenn trainiert wird. Mint ist die Farbe unseres Auswärtstrikots. Das Weinrot von Ball und „SC“ erinnert an die Gründungsfeier in einem Heurigen.

## Training {#training}

<div class="tabelle"><table>
<caption>Trainingszeiten auf der {{ site.data.verein.platz.name }}</caption>
<thead><tr><th scope="col" class="t">Tag</th><th scope="col" class="t">Zeit</th><th scope="col" class="t">Wer</th></tr></thead>
<tbody>
{%- for t in site.data.verein.training -%}
<tr><th scope="row" class="t">{{ t.tag }}</th><td class="t">{{ t.zeit }}</td><td class="t">{{ t.wer }}</td></tr>
{%- endfor -%}
</tbody></table></div>

## Vorstand

<ul class="liste-zwei">
{%- for v in site.data.verein.vorstand -%}
<li><span>{{ v.funktion }}</span>{{ v.name }}</li>
{%- endfor -%}
</ul>
