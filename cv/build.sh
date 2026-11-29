#!/bin/sh
# Build both CVs: ./build.sh  (needs uv). Also copies them into the website (public/cv/).
cd "$(dirname "$0")" && uv run -q --with typst python -c "
import typst
for l in ('en', 'fr'):
    typst.compile(f'cv-{l}.typ', output=f'Abdelaziz_Laissaoui_CV_{l.upper()}.pdf')
" && cp Abdelaziz_Laissaoui_CV_EN.pdf Abdelaziz_Laissaoui_CV_FR.pdf ../public/cv/
