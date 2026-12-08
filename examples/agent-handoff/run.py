"""Start one isolated bus and three workers; return evidence for the web replay."""
from pathlib import Path
import json
import socket
import subprocess
import sys
from contextlib import ExitStack

here = Path(__file__).resolve().parent
with ExitStack() as cleanup, socket.socket() as sock:
    sock.bind(("127.0.0.1", 0))
    sock.listen()
    port = sock.getsockname()[1]

    def launch(*args, **kwargs):
        child = subprocess.Popen([sys.executable, *args], cwd=here, **kwargs)
        cleanup.callback(child.wait)
        cleanup.callback(lambda: child.terminate() if child.poll() is None else None)
        return child

    server = launch("-m", "uvicorn", "bus:app", "--fd", str(sock.fileno()),
                    "--log-level", "warning", pass_fds=(sock.fileno(),))
    url = f"http://127.0.0.1:{port}/mcp"
    observer = launch("observe.py", url, stdout=subprocess.PIPE, text=True)
    workers = [launch("worker.py", role, url, stdout=subprocess.PIPE, text=True)
               for role in ["devops", "backend", "frontend"]]
    for worker in [*workers, observer]:
        out, _ = worker.communicate(timeout=35)
        if worker.returncode:
            raise RuntimeError("Worker failed")
        if out.strip():
            print(json.dumps(json.loads(out), indent=2))
