---
title: Kontakt
kurz: So erreichst du uns und so findest du zu unserem Platz.
---

<div class="kontakt">
<div>
<h2>Verein</h2>
<p>SC Real Wien<br>{{ site.data.verein.adresse }}</p>
<p><a href="mailto:{{ site.data.verein.email }}">{{ site.data.verein.email }}</a><br>
<a href="tel:{{ site.data.verein.telefon | remove: ' ' }}">{{ site.data.verein.telefon }}</a></p>
</div>
<div>
<h2>Platz</h2>
<p>{{ site.data.verein.platz.name }}<br>{{ site.data.verein.platz.adresse }}<br>{{ site.data.verein.platz.belag }}</p>
<p>{{ site.data.verein.platz.anfahrt }}</p>
</div>
</div>

## Probetraining {#probetraining}

Du bist mindestens 16 Jahre alt und willst bei uns spielen? Komm zu einem Training am Dienstag oder Donnerstag um 19 Uhr. Schreib uns vorher kurz, damit der Trainer Bescheid weiß.

<p><a class="knopf" href="mailto:{{ site.data.verein.email }}?subject=Probetraining">Probetraining per E-Mail vereinbaren</a></p>
