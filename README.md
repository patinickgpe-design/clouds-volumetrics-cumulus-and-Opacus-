GeoFS two cloud layers
<img width="1581" height="589" alt="image" src="https://github.com/user-attachments/assets/94f60bc0-a0f8-42b3-a824-8656ec3877e0" />
## Comparison with GeoFS-Clouds-Rework / Comparação com o Mod Antigo

| Feature / Característica | **This Mod (`clouds-volumetrics-cumulus-and-Opacus`)** | **`GeoFS-Clouds-Rework` (Ariakim-Taiyo)** |
| :--- | :--- | :--- |
| **Upper Layer Type / Tipo de Camada Superior** | **Thick Opacus Layer** (6 km vertical thickness, from 5 km to 11 km altitude) with real volumetric depth. / **Camada Opacus Densa** (6 km de espessura, de 5 km a 11 km) com volume real. | Thin **Cirrus-like** layer (translucent and flat, lacking heavy vertical volume). / Camada fina estilo **Cirrus** (translúcida e sem espessura). |
| **Availability & Install / Disponibilidade e Instalação** | **Automatic via Tampermonkey (`.user.js`) + GitHub** (1-click install, loads automatically every flight). / **Automático via Tampermonkey + GitHub** (instala em 1 clique e roda sozinho). | **GitHub only (Manual Console)** — requires opening F12 and pasting code on every single session. / **Apenas GitHub (Manual)** — exige colar código no F12 toda vez que abre o jogo. |
| **GeoFS Compatibility / Compatibilidade** | **Works on modern GeoFS (3.9+)** via direct WebGL shader injection. / **Funciona no GeoFS atual (3.9+)** via WebGL. | Outdated (built only for the old 3.31 beta from 2022). / Desatualizado (feito apenas para a versão 3.31 de 2022). |
| **Visibility & Bugs / Visibilidade e Bugs** | **Renders at all altitudes** (from the ground, between layers, or above) without visual glitches. / **Aparece em qualquer altitude** sem bugs visuais. | Upper layer disappears below the horizon, causes halos around the aircraft, and glows at night. / Camada superior some abaixo do horizonte e causa brilho artificial à noite. |
