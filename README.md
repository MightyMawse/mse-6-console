# MSE-6 Control Panel

A static, Star Wars-inspired status dashboard for the MSE-6 mouse droid. The current UI is a display-only preview: subsystem indicators start offline, and power controls are disabled until ESP32 communication is implemented.

## Run locally

From this directory, run:

```powershell
python -m http.server 8000 --bind 0.0.0.0
```

Open <http://localhost:8000> on the host computer. To open it from another device on the same Wi-Fi, use the host computer's local IPv4 address with port `8000`, for example `http://192.168.1.20:8000`. The host firewall may prompt you to allow Python to accept local network connections.
