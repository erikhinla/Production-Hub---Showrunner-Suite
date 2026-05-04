# FLOW Agent OS — Portainer Deployment Guide

**2-Stack Architecture · TransformBy10X**

---

## Prerequisites

A Linux VPS (Ubuntu 22.04 recommended) with:
- Docker Engine 24+ installed
- Docker Swarm initialized: `docker swarm init`
- Ports 80, 443, 9000, 9443 open in firewall

---

## Step 1 — Bootstrap the Swarm

```bash
# Initialize swarm (if not done)
docker swarm init --advertise-addr <YOUR_SERVER_IP>

# Create the shared overlay network
docker network create --driver overlay --attachable flow-net

# Create named volumes
docker volume create portainer_data
docker volume create postgres_data
docker volume create redis_data
docker volume create traefik_certs
```

---

## Step 2 — Deploy Stack 1 (Core Services)

**Via Portainer UI:**

1. Open Portainer at `https://YOUR_IP:9443`
   - First run: set admin password
2. Go to **Stacks → Add Stack**
3. Name: `flow-core`
4. Paste contents of `stack-1-core.yml`
5. Under **Environment variables**, add:
   - `DOMAIN` → your domain
   - `ACME_EMAIL` → your email
   - `POSTGRES_DB` → `flowos`
   - `POSTGRES_USER` → `flowos`
   - `POSTGRES_PASS` → strong password
   - `REDIS_PASS` → strong password
6. Click **Deploy the stack**

**Via CLI:**
```bash
# Set env vars
export DOMAIN=transformby10x.ai
export ACME_EMAIL=erik@bizbuilders.ai
export POSTGRES_DB=flowos
export POSTGRES_USER=flowos
export POSTGRES_PASS=your_strong_password
export REDIS_PASS=your_strong_password

# Deploy
docker stack deploy -c stack-1-core.yml flow-core
```

**Verify:**
```bash
docker stack services flow-core
# All services should show 1/1 replicas
```

---

## Step 3 — Deploy Stack 2 (Agent Layer)

Wait for Stack 1 to be fully healthy before proceeding.

**Via Portainer UI:**

1. Go to **Stacks → Add Stack**
2. Name: `flow-agents`
3. Paste contents of `stack-2-agents.yml`
4. Under **Environment variables**, add all vars from `.env.example`
5. Click **Deploy the stack**

**Via CLI:**
```bash
# Source your env file
set -a && source .env && set +a

# Deploy
docker stack deploy -c stack-2-agents.yml flow-agents
```

**Verify:**
```bash
docker stack services flow-agents
# All 6 services should show 1/1 replicas
```

---

## Step 4 — Verify Health

```bash
# Check all running services across both stacks
docker service ls

# Check OpenClaw orchestrator
curl https://api.YOUR_DOMAIN/health

# Check individual agents
curl http://localhost:8001/health  # analysis
curl http://localhost:8002/health  # content
curl http://localhost:8003/health  # recs
curl http://localhost:8004/health  # support

# Check ElevenLabs proxy
curl http://localhost:8010/health
```

---

## Service URLs (after deployment)

| Service | URL |
| :--- | :--- |
| Portainer | `https://portainer.YOUR_DOMAIN` |
| Traefik Dashboard | `http://YOUR_IP:8080` |
| OpenClaw API | `https://api.YOUR_DOMAIN` |
| Webhook Handler | `https://hooks.YOUR_DOMAIN` |

---

## Updating a Stack

```bash
# Pull latest images
docker service update --image ghcr.io/transformby10x/openclaw:latest flow-agents_openclaw

# Or redeploy the full stack
docker stack deploy -c stack-2-agents.yml flow-agents
```

---

## Troubleshooting

```bash
# View service logs
docker service logs flow-agents_openclaw --tail 50 -f
docker service logs flow-agents_grok-content --tail 50 -f

# Check network connectivity between services
docker run --rm --network flow-net alpine ping openclaw

# Force restart a service
docker service update --force flow-agents_grok-analysis
```

---

## Security Checklist

- [ ] Change all default passwords in `.env`
- [ ] Disable Traefik dashboard in production (`--api.insecure=false`)
- [ ] Restrict port 9000/9443 to trusted IPs only
- [ ] Enable Portainer Edge Agent for remote management
- [ ] Rotate `WEBHOOK_SECRET` after first deployment
- [ ] Set up automated backups for `postgres_data` volume

---

*FLOW Agent OS · TransformBy10X · ONE-Shot Atomic Build Mode*
