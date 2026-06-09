# @n8n-dev/n8n-nodes-amazonaws-api

![amazonaws-api Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-api.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-api API integrations by hand.**

Every time you connect n8n to amazonaws-api, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-api took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-api
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-api`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-api API** → paste your API key
3. Drag the **amazonaws-api** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (50 operations)</summary>

- Put Accept Inbound Cross Cluster Search Connection
- Post Add Tags
- Post Associate Package
- Post Authorize Vpc Endpoint Access
- Post Cancel Elasticsearch Service Software Update
- Post Create Elasticsearch Domain
- Post Create Outbound Cross Cluster Search Connection
- Post Create Package
- Post Create Vpc Endpoint
- Get List Vpc Endpoints
- Delete Elasticsearch Domain
- Get Describe Elasticsearch Domain
- Delete Elasticsearch Service Role
- Delete Inbound Cross Cluster Search Connection
- Delete Outbound Cross Cluster Search Connection
- Delete Package
- Delete Vpc Endpoint
- Get Describe Domain Auto Tunes
- Get Describe Domain Change Progress
- Get Describe Elasticsearch Domain Config
- Post Update Elasticsearch Domain Config
- Post Describe Elasticsearch Domains
- Get Describe Elasticsearch Instance Type Limits
- Post Describe Inbound Cross Cluster Search Connections
- Post Describe Outbound Cross Cluster Search Connections
- Post Describe Packages
- Get Describe Reserved Elasticsearch Instance Offerings
- Get Describe Reserved Elasticsearch Instances
- Post Describe Vpc Endpoints
- Post Dissociate Package
- Get Compatible Elasticsearch Versions
- Get Package Version History
- Get Upgrade History
- Get Upgrade Status
- Get List Domain Names
- Get List Domains For Package
- Get List Elasticsearch Instance Types
- Get List Elasticsearch Versions
- Get List Packages For Domain
- Get List Tags
- Get List Vpc Endpoint Access
- Get List Vpc Endpoints For Domain
- Post Purchase Reserved Elasticsearch Instance Offering
- Put Reject Inbound Cross Cluster Search Connection
- Post Remove Tags
- Post Revoke Vpc Endpoint Access
- Post Start Elasticsearch Service Software Update
- Post Update Package
- Post Update Vpc Endpoint
- Post Upgrade Elasticsearch Domain

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-api docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-api OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-api** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-api API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
