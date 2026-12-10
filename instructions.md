# Datum Gateway

## Documentation

- [OCEAN Datum documentation](https://ocean.xyz/docs) — upstream guide to DATUM, pool mining on OCEAN, and miner setup.
- [JSON API reference](https://github.com/OCEAN-xyz/datum_gateway/blob/v0.5.0beta/doc/json_api.md) — endpoints, authentication, and statistics.

## What you get on StartOS

- A **Web UI** interface (the Datum Gateway dashboard) for monitoring connected miners, hashrate, and share activity.
- A **Stratum Server** interface for V1 miners and a **Stratum V2 Server** interface for SV2 miners and proxies.
- A pre-wired connection to a local **Bitcoin** node (cookie-authenticated, with the `blocknotify` and coinbase-reservation settings it needs requested as a task on Bitcoin) for block template generation.
- A default configuration that pool-mines on OCEAN; switchable to another DATUM-supporting pool or solo mining through one action.

## Getting set up

You need a Bitcoin node running on this server before Datum Gateway can produce work.

Datum Gateway posts two critical tasks after install. You can't start the service until both are done.

1. Install and start **Bitcoin**, then run the task Datum Gateway raises on Bitcoin's page. It sets Bitcoin's `blocknotify` so Datum Gateway hears about new blocks, and reserves enough room in each block for Datum Gateway's coinbase.
2. Run the **Create Password** task. A random admin password is generated and shown once — copy and save it before dismissing. You'll need it to log into the dashboard. If you lose it, run the **Reset Password** action later.
3. Run the **Config pool address** task and enter the Bitcoin address you want mining rewards paid to. This is the payout address Datum Gateway uses for solo-found blocks, and as the fail-safe when pooling on OCEAN.
4. Start Datum Gateway.

## Using Datum Gateway

### Pointing your miners at it

Configure each ASIC with:

- **Stratum URL** — the Stratum Server interface address (host:port of this service; default port is `23334`).
- **Username** — a Bitcoin address, optionally suffixed with a worker name (e.g. `bc1q…abc.bitaxe1`). With **Pool Pass Full Users** enabled (the default), this is the address OCEAN pays out to.
- **Password** — ignored. Leave blank or set `x`.

If you'd rather use a single payout address for every miner and put only worker names in your ASICs, run the **Datum** action and disable **Pool Pass Full Users**. The Bitcoin address from the **Mining Settings** action is then used for pool payouts.

For an SV2 miner, select the SV2 protocol and use the address shown under **Stratum V2 Server**. The gateway listens on port `23335`. Copy the **Stratum V2 authority public key** from the gateway’s startup log into the miner’s authority key field. StartOS backs up the gateway’s secret key with the service so miners can still authenticate it after a restore.

### Dashboard

Open the **Web UI** interface and log in with the admin password from setup. The dashboard shows connected stratum clients, estimated hashrate, and current pool state. Datum Gateway's health checks surface the same client-count and hashrate numbers on the service page.

### Actions

- **Create Password / Reset Password** — generate a new admin dashboard password (named "Create Password" when none is set, "Reset Password" afterward). The new password is shown once. Reset asks for confirmation first, since the current password stops working.
- **Datum** — pool host, port, public key, worker pass-through, and the **Collaborative reward sharing** selector that controls pool vs solo behavior:
  - **require** (default) — pool mining only; if the pool is unreachable, Datum Gateway stops issuing work and your miners fail over to whatever backup pool they're configured with.
  - **prefer** — pool mine when possible, fall back to solo mining if the pool is unavailable.
  - **never** — solo mining only; rewards from any block you find go to the **Bitcoin Address** in the Mining Settings action.
- **Mining Settings** — payout Bitcoin address, primary/secondary coinbase tags, coinbase unique ID.
- **Stratum Server Settings** — thread and client limits, vardiff tuning, stale-share window, miner fingerprinting, and **Username modifiers** for splitting shares across multiple Bitcoin addresses by percentage (per modifier, splits must sum to 100).
- **Stratum V2 Server Settings** — use **Enable Stratum V2** to turn SV2 on or off. It is on by default and listens on all container addresses. You can also change the thread and client limits, channels per connection, and certificate lifetime. Enable **Require Bitcoin Address Usernames** with **Pool Pass Full Users** to require each miner to supply a Bitcoin address for this network, optionally followed by `.worker`.
- **Bitcoin RPC settings** — how often Bitcoin sends updated templates.
- **API** — **Enable JSON API** controls JSON endpoints on the Web UI interface and is enabled by default. Most statistics can be read without authentication, so limit Web UI access to trusted users. You can disable the JSON API without affecting the dashboard or Bitcoin block notifications. Toggle **Allow Insecure Authentication** if your browser (Safari) refuses to authenticate against the dashboard otherwise.
- **Logger** — console and file log levels, optional log file path.
