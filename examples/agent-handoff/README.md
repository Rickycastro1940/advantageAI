# Run the shared-state demo

From this directory, install requirements.txt into a Python 3.12 virtual environment and run `python run.py`. It starts a fresh loopback MCP service and three independent workers, streams event summaries to stderr, writes the ordered JSON transcript to stdout, and shuts everything down. Each run has its own port and event log.

For separate terminals, start `uvicorn bus:app --host 127.0.0.1 --port 8123`. Run `python worker.py ROLE http://127.0.0.1:8123/mcp` once for each role (frontend, backend, devops). Start them in any order within 20 seconds. Restart the server for a fresh run.

For a container run, use `docker build -t advantage-handoff .` followed by `docker run --rm advantage-handoff`. The demo needs no published port.

In a fourth terminal, run `python observe.py http://127.0.0.1:8123/mcp` to follow the events through MCP long-polling. The website lets visitors inspect each worker’s payload from a recorded run. To refresh it after a successful run, replace src/app/agent-lab/verified.json with the runner’s JSON output. The container CI workflow builds the image and runs this integration with external networking disabled. The three workers are scripted. They exchange events through MCP and execute the UI, endpoint, and contract checks locally.
