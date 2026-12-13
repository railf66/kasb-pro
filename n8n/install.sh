#!/bin/bash
# Установка n8n (бесплатная версия Community) на VPS. Запуск от root:
#   curl -fsSL https://raw.githubusercontent.com/railf66/kasb-pro/main/n8n/install.sh | bash
# Бот Makon Radar, игра, голос Малики и другие сайты не трогаются:
# n8n работает в отдельном контейнере Docker с ограничением памяти (до 800 МБ оперативной памяти и 1,5 ядра из 2, чтобы ботам и игре всегда хватало) и процессора,
# в Caddy только добавляется новый адрес n8n.45-130-148-137.sslip.io.
# Повторный запуск безопасен: обновляет настройки и n8n, данные сохраняются.
set -e
HOST=${HOST:-n8n.45-130-148-137.sslip.io}
PORT=5678
DIR=/opt/n8n
IMAGE=n8nio/n8n
say() { echo; echo "== $1"; }

say "n8n: начинаю установку"
export DEBIAN_FRONTEND=noninteractive

if ss -ltn | grep -qE "127.0.0.1:$PORT\s|\*:$PORT\s|0.0.0.0:$PORT\s" && ! docker ps --format '{{.Names}}' 2>/dev/null | grep -qx n8n; then
  echo "Порт $PORT уже занят другой программой. Ничего не менял."
  echo "Скопируйте это сообщение и отправьте Claude."; ss -ltnp | grep ":$PORT" || true; exit 1
fi
command -v caddy >/dev/null || { echo "Caddy не найден. Скопируйте это сообщение и отправьте Claude."; exit 1; }

say "Проверяю запасную память (swap)"
if [ "$(swapon --show --noheadings | wc -l)" = 0 ]; then
  FREE_GB=$(df -BG --output=avail / | tail -1 | tr -dc 0-9)
  if [ "${FREE_GB:-0}" -ge 6 ]; then
    fallocate -l 2G /swapfile 2>/dev/null || dd if=/dev/zero of=/swapfile bs=1M count=2048 status=none
    chmod 600 /swapfile && mkswap /swapfile >/dev/null && swapon /swapfile
    grep -q '^/swapfile' /etc/fstab || echo '/swapfile none swap sw 0 0' >> /etc/fstab
    sysctl -q vm.swappiness=10; echo 'vm.swappiness=10' > /etc/sysctl.d/99-swappiness.conf
    echo "Добавил 2 ГБ запасной памяти на диске."
  else
    echo "Мало места на диске, запасную память не добавляю."
  fi
else
  echo "Запасная память уже есть."
fi

say "Ставлю Docker (если ещё нет)"
if ! command -v docker >/dev/null; then
  apt-get update -qq
  apt-get install -y -qq docker.io
fi
if [ ! -f /etc/docker/daemon.json ]; then
  mkdir -p /etc/docker
  printf '{\n  "log-driver": "json-file",\n  "log-opts": {"max-size": "10m", "max-file": "3"}\n}\n' > /etc/docker/daemon.json
  systemctl restart docker 2>/dev/null || true
fi
systemctl enable -q --now docker

say "Скачиваю n8n (несколько минут)"
docker pull -q $IMAGE

say "Готовлю папку и настройки"
mkdir -p $DIR/data
chown -R 1000:1000 $DIR/data
cat > $DIR/n8n.env <<EOF
N8N_HOST=$HOST
N8N_PORT=$PORT
N8N_PROTOCOL=https
N8N_EDITOR_BASE_URL=https://$HOST/
WEBHOOK_URL=https://$HOST/
N8N_PROXY_HOPS=1
GENERIC_TIMEZONE=Asia/Tashkent
TZ=Asia/Tashkent
N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS=true
N8N_DIAGNOSTICS_ENABLED=false
EXECUTIONS_DATA_PRUNE=true
EXECUTIONS_DATA_MAX_AGE=168
EXECUTIONS_DATA_PRUNE_MAX_COUNT=5000
NODE_OPTIONS=--max-old-space-size=640
N8N_RUNNERS_AUTO_SHUTDOWN_TIMEOUT=15
N8N_VERSION_NOTIFICATIONS_ENABLED=false
EOF
chmod 600 $DIR/n8n.env

say "Создаю службу n8n"
DOCKER=$(command -v docker)
cat > /etc/systemd/system/n8n.service <<EOF
[Unit]
Description=n8n workflow automation (Docker)
After=docker.service network-online.target
Requires=docker.service

[Service]
ExecStartPre=-$DOCKER rm -f n8n
ExecStart=$DOCKER run --rm --name n8n -p 127.0.0.1:$PORT:5678 --memory 800m --memory-swap 1600m --cpus 1.5 --cpu-shares 512 --env-file $DIR/n8n.env -v $DIR/data:/home/node/.n8n $IMAGE
ExecStop=$DOCKER stop -t 20 n8n
Restart=always
RestartSec=10
TimeoutStartSec=300

[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl enable -q n8n
systemctl restart n8n

say "Подключаю адрес https://$HOST через Caddy"
if ! grep -q "^$HOST" /etc/caddy/Caddyfile; then
  printf '\n%s {\n\treverse_proxy 127.0.0.1:%s\n}\n' "$HOST" "$PORT" >> /etc/caddy/Caddyfile
fi
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile >/dev/null 2>&1 || { echo "Ошибка в настройке Caddy. Скопируйте это сообщение и отправьте Claude."; exit 1; }
systemctl reload caddy 2>/dev/null || systemctl restart caddy

say "Включаю еженедельное обновление n8n (ночь на понедельник)"
cat > $DIR/update.sh <<EOF
#!/bin/bash
OLD=\$(docker image inspect -f '{{.Id}}' $IMAGE 2>/dev/null)
docker pull -q $IMAGE >/dev/null || exit 0
NEW=\$(docker image inspect -f '{{.Id}}' $IMAGE)
[ "\$OLD" != "\$NEW" ] && systemctl restart n8n && docker image prune -f >/dev/null
exit 0
EOF
chmod 755 $DIR/update.sh
echo "0 23 * * 0 root $DIR/update.sh" > /etc/cron.d/n8n-update

# сторож сервера тоже будет следить за n8n
if [ -x /opt/server-watchdog/watchdog.sh ]; then
  curl -fsSL https://raw.githubusercontent.com/railf66/kasb-pro/main/server-watchdog/watchdog.sh -o /tmp/watchdog.new && bash -n /tmp/watchdog.new && install -m 755 /tmp/watchdog.new /opt/server-watchdog/watchdog.sh || true
  touch /etc/server-watchdog.conf
  if ! grep -q '^SERVICES=.*n8n' /etc/server-watchdog.conf; then
    if grep -q '^SERVICES=' /etc/server-watchdog.conf; then
      sed -i 's/^SERVICES="\(.*\)"/SERVICES="\1 n8n"/' /etc/server-watchdog.conf
    else
      echo 'SERVICES="olx-bot sd-game caddy n8n"' >> /etc/server-watchdog.conf
    fi
  fi
  if ! grep -q "^URLS=.*$HOST" /etc/server-watchdog.conf; then
    if grep -q '^URLS=' /etc/server-watchdog.conf; then
      sed -i "s|^URLS=\"\(.*\)\"|URLS=\"\1 https://$HOST/healthz\"|" /etc/server-watchdog.conf
    else
      echo "URLS=\"https://45-130-148-137.sslip.io/ https://$HOST/healthz\"" >> /etc/server-watchdog.conf
    fi
  fi
  echo "Сторож сервера теперь следит и за n8n."
fi

say "Жду, пока n8n запустится (до 3 минут)"
for i in $(seq 1 36); do
  curl -fsS -m 5 "http://127.0.0.1:$PORT/healthz" >/dev/null 2>&1 && break
  sleep 5
done
sleep 30
if ! curl -fsS -m 5 "http://127.0.0.1:$PORT/healthz" >/dev/null 2>&1; then
  echo "n8n не запустился или падает. Скопируйте это сообщение и отправьте Claude:"
  systemctl status n8n --no-pager -n 0 | head -4
  journalctl -u n8n --no-pager -n 25 -o cat 2>&1 | grep -v '^$' | tail -25
  exit 1
fi
if curl -fsS -m 15 -o /dev/null "https://$HOST/healthz"; then
  echo; echo "ГОТОВО. n8n работает: https://$HOST"
else
  echo; echo "n8n работает, но HTTPS ещё не ответил (сертификат выдаётся до минуты)."
  echo "Через минуту откройте https://$HOST"
fi
free -m | awk '/Mem:/{printf "Память сервера: занято %d из %d МБ\n",$3,$2}'
