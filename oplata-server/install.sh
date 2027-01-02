#!/bin/bash
# Приём оплаты Click для Kasb Pro: установка на VPS. Запуск от root.
# Ставит отдельную службу kp-oplata. Игра, боты, n8n и сайты не трогаются, в Caddy только добавляется новый адрес.
# Ключи Click спрашивает сам и хранит только на этом сервере в /etc/kp-oplata.env (читает только root).
# Повторный запуск безопасен: обновляет программу, платежи сохраняются, ключи можно оставить прежние (Enter).
set -euo pipefail
REPO=railf66/kasb-pro
REF=${REF:-main}
HOST=${HOST:-oplata.45-130-148-137.sslip.io}
PORT=8095
DIR=/opt/kp-oplata
ENVF=/etc/kp-oplata.env
CADDYFILE=${CADDYFILE:-/etc/caddy/Caddyfile}
TTY=${TTY_DEV:-/dev/tty}
say() { echo; echo "== $1"; }
stop() { echo; echo "СТОП: $1"; echo "Скопируйте это сообщение и отправьте Claude (ключи не присылайте)."; exit 1; }

[ "$(id -u)" = 0 ] || stop "нужен вход под root"
command -v caddy >/dev/null || stop "не найден Caddy"
command -v curl >/dev/null || stop "не найден curl"
NODE=$(command -v node) || stop "не найден Node.js"
[ "$("$NODE" -p 'process.versions.node.split(".")[0]')" -ge 18 ] || stop "старая версия Node.js: $("$NODE" -v)"
if ss -ltnp | grep -qE "[:.]$PORT\s" && ! systemctl is-active -q kp-oplata; then stop "порт $PORT занят другой программой"; fi

say "Скачиваю программу"
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
for f in server.js admin.html; do curl -fsSL "https://raw.githubusercontent.com/$REPO/$REF/oplata-server/$f" -o "$TMP/$f" || stop "не скачался файл $f"; done
"$NODE" --check "$TMP/server.js" || stop "программа скачалась с ошибкой"

say "Ключи Click"
old() { [ -f "$ENVF" ] && sed -n "s/^$1=//p" "$ENVF" | head -1 || true; }
MID=$(old CLICK_MERCHANT_ID); SID=$(old CLICK_SERVICE_ID); KEY=$(old CLICK_SECRET_KEY); ADM=$(old ADMIN_KEY)
SID=${SID:-118784}
ask() { # вопрос, прежнее значение, скрыть ввод
  local a hint=""; [ -n "$2" ] && hint=" (Enter = оставить прежний)"
  if [ "$3" = 1 ]; then read -rsp "$1$hint: " a <"$TTY"; echo >&2; else read -rp "$1$hint: " a <"$TTY"; fi
  a=$(printf '%s' "$a" | tr -d '[:space:]'); printf '%s' "${a:-$2}"
}
echo "Вставляйте по одному и нажимайте Enter."
SID=$(ask "SERVICE_ID, сейчас $SID" "$SID" 0)
MID=$(ask "MERCHANT_ID" "$MID" 0)
KEY=$(ask "SECRET_KEY, на экране он не появится, это нормально" "$KEY" 1)
[[ "$SID" =~ ^[0-9]+$ ]] || stop "SERVICE_ID должен состоять из цифр"
[[ "$MID" =~ ^[0-9]+$ ]] || stop "MERCHANT_ID должен состоять из цифр"
[[ "$KEY" =~ ^[A-Za-z0-9._+/=-]{6,128}$ ]] || stop "SECRET_KEY пустой или вставился не целиком"
[ -n "$ADM" ] || ADM=$(head -c 24 /dev/urandom | base64 | tr '+/' '-_' | tr -d '=\n')
( umask 077; printf 'PORT=%s\nCLICK_SERVICE_ID=%s\nCLICK_MERCHANT_ID=%s\nCLICK_SECRET_KEY=%s\nADMIN_KEY=%s\n' "$PORT" "$SID" "$MID" "$KEY" "$ADM" > "$ENVF.new" )
chmod 600 "$ENVF.new"; mv "$ENVF.new" "$ENVF"

say "Создаю службу kp-oplata"
mkdir -p "$DIR"; install -m 644 "$TMP/server.js" "$TMP/admin.html" "$DIR/"
id kpoplata >/dev/null 2>&1 || useradd -r -s /usr/sbin/nologin kpoplata
cat > /etc/systemd/system/kp-oplata.service <<UNIT
[Unit]
Description=Kasb Pro: Click payments
After=network.target

[Service]
User=kpoplata
EnvironmentFile=$ENVF
StateDirectory=kp-oplata
StateDirectoryMode=0700
ExecStart=$NODE $DIR/server.js
Restart=always
RestartSec=3
MemoryMax=150M
NoNewPrivileges=true
ProtectSystem=strict
ProtectHome=true
PrivateTmp=true

[Install]
WantedBy=multi-user.target
UNIT
systemctl daemon-reload
systemctl enable -q kp-oplata
systemctl restart kp-oplata

say "Подключаю адрес https://$HOST"
if ! grep -q "^$HOST" "$CADDYFILE"; then
  cp "$CADDYFILE" "$CADDYFILE.do-oplaty"
  printf '\n%s {\n\treverse_proxy 127.0.0.1:%s\n}\n' "$HOST" "$PORT" >> "$CADDYFILE"
  if ! caddy validate --config "$CADDYFILE" --adapter caddyfile >/dev/null 2>&1; then cp "$CADDYFILE.do-oplaty" "$CADDYFILE"; stop "Caddy не принял настройку, вернул как было"; fi
  systemctl reload caddy || stop "Caddy не перечитал настройку"
fi

say "Включаю ежедневную копию журнала платежей"
mkdir -p -m 700 /var/backups/kp-oplata
cat > /etc/cron.d/kp-oplata <<'CRON'
17 3 * * * root cp /var/lib/kp-oplata/journal.jsonl /var/backups/kp-oplata/journal-$(date +\%F).jsonl 2>/dev/null; find /var/backups/kp-oplata -name 'journal-*.jsonl' -mtime +30 -delete
CRON

# сторож сервера напишет в Telegram, если приём оплаты остановится
W=/etc/server-watchdog.conf
if [ -f "$W" ]; then
  if grep -q '^SERVICES=' "$W" && ! grep -q '^SERVICES=.*kp-oplata' "$W"; then sed -i 's/^SERVICES="\(.*\)"/SERVICES="\1 kp-oplata"/' "$W"; fi
  if grep -q '^URLS=' "$W" && ! grep -q "^URLS=.*$HOST" "$W"; then sed -i "s|^URLS=\"\(.*\)\"|URLS=\"\1 https://$HOST/\"|" "$W"; fi
fi

say "Проверяю"
OK=0; for i in $(seq 1 10); do if curl -fsS -m 5 "http://127.0.0.1:$PORT/" 2>/dev/null | grep -q '"ready":true'; then OK=1; break; fi; sleep 1; done
[ "$OK" = 1 ] || { journalctl -u kp-oplata --no-pager -n 15 -o cat || true; stop "служба не запустилась"; }
OK=0; for i in $(seq 1 12); do if curl -fsS -m 10 "https://$HOST/" >/dev/null 2>&1; then OK=1; break; fi; sleep 5; done
echo
if [ "$OK" = 1 ]; then echo "ГОТОВО. Приём оплаты работает."; else echo "Служба работает, но адрес https://$HOST ещё не открылся. Обычно хватает пары минут."; fi
echo
echo "Адреса для кабинета Click (сервис $SID):"
echo "  Prepare URL:  https://$HOST/click/prepare"
echo "  Complete URL: https://$HOST/click/complete"
echo
echo "Страница оплат для вас: https://$HOST/admin"
echo "Ключ к ней (сохраните на своём компьютере, никому не присылайте):"
echo "  $ADM"
