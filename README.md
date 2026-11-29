# AI-Driven GPU Scheduling Simulator

GPU scheduling simulator for multi-tenant ML workloads, with a live dashboard for queue state, GPU packing, and runtime metrics.

## Overview

The system models a shared GPU cluster where jobs have variable GPU demand, memory usage, and duration. It supports multiple schedulers and exposes live state to a web UI.

Primary goal: compare baseline scheduling (`fifo`) against an optimized packing strategy (`smart`) and observe utilization and throughput differences in real time.

## Core Capabilities

- **Side-by-side comparison**: one job stream is fed to two identical 4-GPU clusters, one scheduled with FIFO and one with the optimized packer, so every difference on screen comes from the policy alone
- GPU packing view: each GPU shows its running jobs as segments (width = compute share, color = job type), a memory bar, job progress, and idle capacity hatched in red when jobs are waiting
- Waiting-queue view with wait age per job; jobs waiting longer than 30s are flagged
- Hover any job to see where it is in **both** clusters (running, waiting, or finished)
- Headline comparison: average utilization, average wait (including jobs still queued), throughput, and backlog, with deltas
- Trend charts: jobs completed, jobs waiting, and utilization over the last 3 minutes
- Playback controls: pause, single-step, speed (0.5×–8×), arrival load (light / normal / heavy), reset
- Reproducible runs: every run has a seed; set `SIM_SEED` or `POST /reset {"seed": 42}`

## Technology

- Frontend: Next.js, TypeScript
- Backend: FastAPI
- Simulation engine: Python

## Repository Layout

```text
gpu-scheduler-sim/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── scheduler/
│   │   ├── simulation/
│   │   ├── metrics/
│   │   └── utils/
│   └── requirements.txt
├── frontend/
│   ├── app/
│   ├── components/
│   ├── lib/
│   └── styles/
└── docs/
```

## Execution Model

1. Time advances in ticks (1 tick = 1 simulated second); playback speed only changes how fast ticks happen, never the results.
2. Each tick, running jobs advance and finished jobs free their GPU share.
3. New jobs arrive (Poisson process). There are three workload types: small inference, medium training, and large fine-tune jobs.
4. Every new job is cloned into both clusters.
5. Each cluster's scheduler places waiting jobs onto GPUs.
6. Metrics and a 3-minute history are recorded per cluster.
7. The frontend polls `/state` every 500 ms and renders both clusters.

## Getting Started

### Backend

Run from `backend/`:

```bash
python -m venv .venv
.venv\Scripts\activate        # Windows  (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend URL: `http://127.0.0.1:8000`

### Frontend

Run from `frontend/`:

```bash
npm install
npm run dev
```

Frontend URL: `http://localhost:3000`

Optional frontend environment override (`frontend/.env.local`):

```bash
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:8000
```

## Tests

Run from `backend/`:

```bash
pip install -r requirements-dev.txt
python -m pytest
```

## API

- `GET /state`: returns the tick, seed, playback settings, and for each cluster (`fifo`, `smart`) its GPUs, queue, metrics and history
- `POST /control`: body `{"paused"?: bool, "speed"?: 0.5|1|2|4|8, "load"?: "light"|"normal"|"heavy"}`
- `POST /step`: advances one tick (handy while paused)
- `POST /reset`: body `{"seed"?: int}`, restarts both clusters with a fresh (or given) seed
- `GET /health`: liveness check

## Schedulers

- **FIFO (baseline)**: one job per GPU, strict arrival order. Small jobs still occupy a whole GPU, and nothing can overtake the head of the queue.
- **Optimized**: jobs share GPUs whenever compute and memory fit.
  - **Best fit**: each job goes to the GPU it fills most tightly.
  - **Largest first**: large jobs are placed before small ones.
  - **Aging and backfill**: a job that has waited 30s or more gets priority. If it still can't fit, the GPU that frees up soonest is reserved for it and only backfilled with jobs that finish before then, so large jobs can't be starved.

## Metrics

- **Avg GPU utilization**: allocated compute across all GPUs, averaged over the run
- **Avg wait time**: submission to start, *including jobs still waiting*, so a growing backlog is not hidden
- **Throughput**: completed jobs per simulated minute
- **Idle while jobs wait**: compute left unused while the queue is non-empty

## Roadmap

- AI-assisted scheduling policies
- Fairness and tenant-level policy controls
- Kubernetes-oriented deployment support

## License

Currently unlicensed. All rights reserved.
