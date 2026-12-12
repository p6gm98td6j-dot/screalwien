---
title: Impressum
---

Angaben gemäß § 5 E-Commerce-Gesetz und § 25 Mediengesetz. **Alle Angaben sind Beispieldaten und müssen vor dem Livegang ersetzt werden.**

<p><strong>Medieninhaber und Herausgeber</strong><br>
SC Real Wien<br>
{{ site.data.verein.adresse }}<br>
ZVR-Zahl: {{ site.data.verein.zvr }}</p>

<p><strong>Vertreten durch</strong><br>
{% for v in site.data.verein.vorstand limit: 2 %}{{ v.name }} ({{ v.funktion }})<br>
{% endfor %}</p>

<p><strong>Kontakt</strong><br>
E-Mail: {{ site.data.verein.email }}<br>
Telefon: {{ site.data.verein.telefon }}</p>

<p><strong>Vereinszweck</strong><br>
Förderung des Fußballsports im Amateurbereich.</p>

<p><strong>Fotos</strong><br>
Mannschaftsfotos: SC Real Wien.</p>
