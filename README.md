# Synap Chat POC - Doctor-Patient Communication Platform

## Overview
This project is a Proof of Concept (POC) for a secure healthcare communication platform integrating **Mattermost** for chat and a custom **Node.js/React** stack for clinical features.

## Project Structure
- `docs/` - Contains Design and Architecture deliverables.
  - `ARCHITECTURE.md` - High-level system design, flow, and limitations.
  - `SCHEMA.sql` - PostgreSQL Database Schema.
  - `FRONTEND_EXAMPLES.md` - React + Ant Design component snippets.
- `docker-compose.yml` - Deployment plan.

## Next Steps
1.  **Initialize Backend**: Set up Express.js and Sequelize/PG.
2.  **Initialize Frontend**: Set up Vite + React + Ant Design.
3.  **Configure Mattermost**: Run the docker container and generate API tokens.

## How to Run (Proposed)
```bash
docker-compose up -d
```
