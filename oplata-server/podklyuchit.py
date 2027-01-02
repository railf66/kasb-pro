#!/usr/bin/env python3
"""Подключает oplata.js ко всем приложениям с уровнями. Запуск из корня репозитория: python3 oplata-server/podklyuchit.py
Повторный запуск безопасен. Запускать после каждой новой сборки приложения (сборка из исходников эти строки не знает).
С ключом --check только проверяет и завершается с ошибкой, если где-то не подключено."""
import glob, sys
EDITS = [
    ('<script>window.KASB_HUB="../"</script>\n', '<script>window.KASB_HUB="../"</script>\n<script src="../oplata.js?v=1"></script>\n'),
    ('const PAYWALL=false;', 'const PAYWALL=!!(window.KasbPay&&window.KasbPay.on);'),
    ('const isPaid=x=>PAYWALL&&x.lv>0;', 'const isPaid=x=>PAYWALL&&x.lv>0&&!window.KasbPay.has();'),
    ('`<div class="item ${cls}">`', '`<div class="item ${cls}"${isPaid(x)?\' data-pay\':\'\'}>`'),
]
check, bad, n = '--check' in sys.argv, [], 0
for f in sorted(glob.glob('*/index.html')):
    s = open(f, encoding='utf-8', newline='').read()
    if 'const isPaid=' not in s: continue
    n += 1; t = s
    for old, new in EDITS:
        if new in t: continue
        if t.count(old) != 1 or check: bad.append(f'{f}: {old.strip()[:45]}'); continue
        t = t.replace(old, new)
    if t != s and not check: open(f, 'w', encoding='utf-8', newline='').write(t)
print(f'Приложений с уровнями: {n}. ' + ('Не подключено:\n' + '\n'.join(bad) if bad else 'Везде подключено.'))
sys.exit(1 if bad else 0)
