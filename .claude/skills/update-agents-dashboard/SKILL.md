---
name: update-agents-dashboard
description: Updates the agents-dashboard command on this machine to the version that is online, and keeps the machine connected. Use when the user asks to update, download again or reinstall the agents-dashboard command, or when "What's new" in Agents Dashboard says to.
---

# Update the agents-dashboard command

Update the command that sends the status of the agents on this machine. Run it once for each machine or sandbox. Sessions that are already open use the new command from their next report.

1. Run this as it is. It takes the address from the machine's own connection, and replaces the command only if the download is right:

   ```bash
   python3 - <<'PY'
   import json, os, sys, urllib.request
   from pathlib import Path

   config = Path.home() / ".config/agents-dashboard/config.json"
   file = Path.home() / ".local/bin/agents-dashboard"
   if not config.exists():
       sys.exit("This machine isn't connected.")
   address = json.loads(config.read_text())["address"]
   # Cloudflare refuses the name that Python uses by default.
   request = urllib.request.Request(f"{address}/agents-dashboard", headers={"User-Agent": "agents-dashboard"})
   with urllib.request.urlopen(request, timeout=20) as response:
       new = response.read()
   if not new.startswith(b"#!/usr/bin/env python3") or b"def try_to_report" not in new:
       sys.exit("The download isn't the command. Nothing was changed.")
   compile(new, "agents-dashboard", "exec")
   if file.exists() and file.read_bytes() == new:
       sys.exit("Already up to date.")
   file.parent.mkdir(parents=True, exist_ok=True)
   temporary = file.with_name(f"{file.name}.{os.getpid()}")
   temporary.write_bytes(new)
   temporary.chmod(0o755)
   temporary.replace(file)
   print("Updated.")
   PY
   ```

2. If it said "Updated.", check it with `agents-dashboard report --status done "Updated the agents-dashboard command"`, run on its own. It has to say "Reported."
3. Tell the user the result:
   - **"Updated." and "Reported.":** it is done.
   - **"Already up to date.":** nothing changed. If the user expected a new version, it may not be online yet.
   - **"This machine isn't connected.":** it has to be connected first, in Setup on the page.
   - **Anything else:** show the message and stop.

Never show or change `~/.config/agents-dashboard/config.json`: it has the key of the machine.
