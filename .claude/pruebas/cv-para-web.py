# Hace las copias del CV para la web, sin el teléfono. No toca los originales.
# Uso: uv run --no-project --with pymupdf python -I .claude/pruebas/cv-para-web.py "<carpeta CV-JAKE>" cv
import re, sys, pymupdf
origen, destino = sys.argv[1:3]
N = r'(-?[\d.]+)'
TF = r'/F\d+ [\d.]+ Tf '
RAYA = rf'1 0 0 1 {N} {N} cm'
for idioma in ('ES', 'EN'):
    d = pymupdf.open(f'{origen}/CV-Noel-Del-Rio-{idioma}.pdf')
    p = d[0]; x = p.get_contents()[0]
    s = d.xref_stream(x).decode('latin1')
    # nombre, puesto, ciudad | teléfono | correo, linkedin y github, los tres subrayados
    m = re.search(
        rf'BT\n{TF}{N} {N} Td \[.*?\]TJ{TF}{N} {N} Td \[.*?\]TJ{TF}(?P<ini>{N}) {N} Td \[.*?\]TJ'
        rf'{TF}{N} 0 Td \[\(j\)\]TJ'
        rf'(?P<fuera>{TF}{N} 0 Td \[[^\]@]*\]TJ{TF}{N} 0 Td \[\(j\)\]TJ)'
        rf'(?P<correo>{TF}{N} 0 Td \[[^\]]*@[^\]]*\]TJ\nET\n)'
        rf'(?P<resto>q\n{RAYA}\n.*?\nQ\nBT\n.*?ET\nq\n{RAYA}\n.*?\nQ\nBT\n.*?ET\nq\n{RAYA}\n.*?\nQ\n)', s, re.S)
    if not m: sys.exit(f'{idioma}: la línea de contacto ha cambiado, hay que revisarla')
    ciudad = float(m[1]) + float(m[3]) + float(m['ini'])
    pega = -sum(float(v) for v in re.findall(rf'{TF}{N} 0 Td', m['fuera']))
    fin = float(re.findall(RAYA, m['resto'])[2][0]) + float(re.findall(rf'm {N} 0 l S', m['resto'])[2])
    centra = p.rect.width / 2 - (ciudad + fin + pega) / 2
    mueve = pega + centra
    resto = re.sub(RAYA, lambda k: f'1 0 0 1 {float(k[1]) + mueve:.3f} {k[2]} cm', m['resto'])
    resto = re.sub(rf'(BT\n{TF}){N} ', lambda k: f'{k[1]}{float(k[2]) + mueve:.3f} ', resto)
    s = (s[:m.start('ini')] + f"{float(m['ini']) + centra:.3f}" + s[m.end('ini'):m.start('fuera')]
         + m['correo'] + resto + s[m.end():])
    d.update_stream(x, s.encode('latin1'))
    alto = next(l['from'].y0 for l in p.get_links() if l.get('uri', '').startswith('mailto:'))
    for l in p.get_links():
        if abs(l['from'].y0 - alto) < 6:
            l['from'] = l['from'] + (mueve, 0, mueve, 0); p.update_link(l)
    fuera = f'{destino}/cv-noel-del-rio-{idioma.lower()}.pdf'
    d.save(fuera, garbage=4, deflate=True)
    # Comprobación sobre el archivo guardado: ningún teléfono en el texto ni en los enlaces
    e = pymupdf.open(fuera)
    todo = e[0].get_text() + ' '.join(l.get('uri', '') for l in e[0].get_links())
    if re.search(r'tel:|(?<!\d)[6-9]\d{2}[ .]?\d{3}[ .]?\d{3}(?!\d)', todo) or '\n| |' in todo: sys.exit(f'{idioma}: queda el teléfono')
    print(idioma, 'sin telefono;', len(e), 'pagina;', len(e[0].get_links()), 'enlaces; correo:', 'mailto:' in todo)
    e[0].get_pixmap(dpi=110, clip=(0, 30, p.rect.width, 110)).save(f'{destino}/_{idioma}.png')
