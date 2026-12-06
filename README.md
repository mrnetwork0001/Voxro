# Voxro

**A paid priority inbox with no server: senders lock USD₮0 to reach you, a TapeOut circuit sets the price, and only your encrypted reply releases it.**

Voxro turns attention into an escrow market on X Layer. Every inbox is priced by a small sequential circuit taped out on the VOXR processor: each unread paid message steps an onchain LATCH counter, and the quote climbs from 1× to 4× as the queue fills. The recipient answers through TapeSend, the escrow checks that reply onchain with no oracle, and pays 95%. Silence past the reply window refunds 100%. Every ticket is measured by one question: **was it answered or refunded, and can anyone verify which from chain data alone?**

Built for the X Layer TapeOut hackathon · A [ShieldSuite](https://shieldsuite.xyz) product · App: [voxro.shieldsuite.xyz](https://voxro.shieldsuite.xyz) · On-chain app: `tape://5.2.212.tape` (open `5.2.212` in [TapeTape](http://tapetape.org)) · Demo: [youtu.be/29HEdWh5408](https://youtu.be/29HEdWh5408) · Code: [github.com/mrnetwork0001/Voxro](https://github.com/mrnetwork0001/Voxro) · X: [@ShieldSuite_](https://x.com/ShieldSuite_) · Telegram: [t.me/ShieldSuite](https://t.me/ShieldSuite)

**Judges, start here:** watch the [2:45 demo](https://youtu.be/29HEdWh5408), then open [voxro.shieldsuite.xyz/#/@voxro](https://voxro.shieldsuite.xyz/#/@voxro) to see the live quote for the first inbox, read from its circuit. Then open [#/prover](https://voxro.shieldsuite.xyz/#/prover), enter `#4@2.438` and press **Load & prove** to replay all 512 transitions of that circuit against X Layer in about 3 seconds. Neither needs a wallet. The in-app **Guide** (11 steps) walks through every page. The app went public on 2026-11-25; no account or code is needed. The same app is also stored entirely on X Layer: on Android, open `5.2.212` in TapeTape's DeWEB browser and it loads from the chain with a verified check, no web server involved (see [Updates](#updates)).


<p align="center">
  <a href="https://voxro.shieldsuite.xyz"><img src="docs/screenshots/landing.png" alt="Voxro landing page: your inbox, priced by a circuit, with the live @voxro quote and price ladder" width="100%"></a>
</p>

<table>
  <tr>
    <td width="33%" valign="top"><a href="https://voxro.shieldsuite.xyz/#/@voxro"><img src="docs/screenshots/directory.png" alt="Directory: @voxro with its live 10 USD₮0 quote read from the circuit"></a><br><sub><b>Directory.</b> @voxro's live quote, queue and reply record, read from its circuit. Compose and seal a message in the browser.</sub></td>
    <td width="33%" valign="top"><a href="https://voxro.shieldsuite.xyz/#/receipt/1"><img src="docs/screenshots/receipt.png" alt="Receipt for ticket #1: locked, reply recorded by DeWebHub, three checks passed, claimed 9.5 USD₮0"></a><br><sub><b>Receipt #1.</b> The first paid ticket on mainnet: locked, answered through DeWebHub, three checks passed, 9.5 USD₮0 claimed.</sub></td>
    <td width="33%" valign="top"><a href="https://voxro.shieldsuite.xyz/#/prover"><img src="docs/screenshots/prover.png" alt="Universal Prover: VOXR #4 with all 512 transitions matching onchain"></a><br><sub><b>Prover.</b> VOXR #4, the circuit pricing @voxro: all 512 transitions replayed against X Layer, every one matches.</sub></td>
  </tr>
</table>

---

## Updates

Newest first. Everything below is live on X Layer mainnet and can be checked on chain.

**2026-12-06: leaderboard, team inboxes, app-wide alerts, and an AI agent with its own paid inbox**

- **[Reply leaderboard](https://voxro.shieldsuite.xyz/#/leaders)** ([`Leaders.tsx`](app/src/views/Leaders.tsx)): every inbox ranked by the escrow's own reply record (answered before the deadline, expired and refunded, average reply time, earnings). Nothing is computed off chain except the ordering.
- **Team inboxes** ([`Inbox.tsx`](app/src/views/Inbox.tsx)): the contract already lets up to 16 member circuits answer one inbox; the Inbox now shows the team, how many paid messages each member answered, which member sent each reply (the escrow's `replyFrom`), and a Waiting / Answered / Refunded filter.
- **Alerts on every page, inside TapeTape too** ([`alerts.ts`](app/src/chain/alerts.ts)): the TapeRelay (TAP-14) listener now runs app-wide, so a paid message raises a banner, a chime, a vibration and a title badge wherever the recipient is in the app, including in TapeTape's DeWEB browser, where system notifications are not available.
- **[@askvoxro](https://voxro.shieldsuite.xyz/#/@askvoxro), an AI agent with its own paid inbox** ([`responder.ts`](services/src/responder.ts), `voxro-responder`): 1 USD₮0, 1-hour reply window. The agent holds its own wallet and mailbox circuit (#7 on processor 212) like any recipient, opens sealed messages with its own derived key, sends the reply over DeWebHub and claims the bounty. Same contracts and rules as a person: no reply before the deadline means a full refund. It was registered on mainnet in the same steps as Create inbox ([Opener.open](https://web3.okx.com/explorer/x-layer/tx/0xa8f4b670855b319758b105dfc58f4a305517b2d54fa5b1a92901f58138cacbc4), [publishKey](https://web3.okx.com/explorer/x-layer/tx/0x5be3f9b95a0653d9cf7a7ab71593df454fccfcbffd3ed9625fc116fe60d8e9c7), [registerInbox](https://web3.okx.com/explorer/x-layer/tx/0x29a7c680d7b0f00aedad08f9f54d9ec1105c01f2d4c4de0530a26a2ab357fe3e)) and runs around the clock. Replies are written by Claude when an Anthropic API key is configured, and otherwise from a built-in Voxro FAQ.
- These are live on voxro.shieldsuite.xyz. The DeWEB copy at `tape://5.2.212.tape` still serves the 2026-11-26 build.

**2026-11-26: Voxro runs inside TapeTape, served from the chain**

- **The whole app is on DeWEB at `tape://5.2.212.tape`.** All 6 files of the production build (1,757,190 bytes, 77 chunks of 24,000 bytes) are stored in `SiteRegistry` under Voxro's own mailbox circuit (#5 on processor 212, container `0x670B…a9D1`), in 78 gas-only transactions ([index.html](https://web3.okx.com/explorer/x-layer/tx/0x330037ff4629c9615501b5ee2464c8a8b9bf3132b64aa6ae7b474f696ef09dbb), [fallback](https://web3.okx.com/explorer/x-layer/tx/0x32ed6bcef5550c3c148948dc11a9df8c5e2304bd6b2e7cd8f12342fe2a4174f8)). Every file was read back and matches the build byte for byte and by SHA-256. TapeTape's own status page for the site (`5.2.212/.tape/status`) reports every file read as **verified against chain**, **no off-chain references** in the code and **no off-chain access seen**. To get there, the on-chain copy leaves out the Telegram Mini App loader from `index.html` ([re-upload](https://web3.okx.com/explorer/x-layer/tx/0x030825d6bfbac83c3a2af93ced891fa75b521882025f2cfa7e8c2bf800071886)), because Telegram never opens `tape://` sites. The name is paid for 120 months ([bind](https://web3.okx.com/explorer/x-layer/tx/0x2f67b590c0b255dfaf00fe583026e493e70f08d7a04a0c8e72eb69ef9d0dfd6f)). Total cost: about 0.008 OKB. voxro.shieldsuite.xyz keeps serving the same build.
- **Tested in [TapeTape](http://tapetape.org) 2.1.0 on Android.** TapeTape is the TapeOut messenger with its own X Layer wallet and a DeWEB browser. In it, a contact card and the app open by their on-chain names with the verified check; **Connect** uses TapeTape's built-in wallet on X Layer; the Directory, live quote and price ladder, and the compose screen all work. A read-only probe page confirmed that sites opened in TapeTape can run scripts, read the chain through the wallet and the public X Layer RPCs, and reach the TapeOut relay and the agent gateway.
- **Contact cards now open in every TAP-10 browser.** Cards were stored as `/index.html`, but TAP-10 §7.2 browsers look up `index.html` without the slash, so TapeTape showed "No such file". The SDK, app and CLI now store paths the TAP-10 way, with a test based on the spec's own example site. @gsucoin's card is re-published at `tape://6.2.212.tape`. Re-publishing a card whose name is already paid no longer asks for a payment.
- **MIT license** for the whole repository.

**2026-11-25: public launch and mainnet tests**

- The beta gate came down and the agent gateway went public.
- Ticket #1 was paid, answered and claimed on mainnet (see [Verified end to end](#verified-end-to-end)).
- An AI agent paid for a message over x402, and was refunded in full when it expired.
- A third ticket was claimed from the Telegram Mini App.
- Fixes from these tests:
  - OKX Connect in Telegram now sends the request before opening the wallet, which fixes iOS.
  - Decrypting needs one signature.
  - The mobile header shows the connected wallet.
  - Reminders scale to the reply window.

## Four verbs, no wallet needed to see them

| Verb | What it is | Try it without a wallet |
| --- | --- | --- |
| **Price** | Pick a surge curve (gentle, balanced, steep, fortress) and a VIP rule. The compiler in `sdk/src/compiler/` emits an `InboxController` netlist (6 inputs, 7 outputs, 3 LATCH bits of state) and the browser proves all 512 `(state, input)` transitions before anything is spent. @voxro uses FounderBalancedInbox: a 10 USD₮0 base climbs 10 → 15 → 15 → 25 → 25 → 40 → 40 → 40 as its queue goes from 0 to 7. | `#/studio`: switch presets and watch the ladder, waveform and truth table change. |
| **Send** | Find an inbox in the Directory. `quoteSend()` runs the recipient's circuit on the current LATCH state and returns the exact price. The message is sealed in the browser with TAP-10 v2 (X25519 key exchange + XChaCha20-Poly1305 encryption) to the recipient's published key, and the stake is locked in `VoxroEscrow`. New senders use the **Guest Express lane**: no 0.08 OKB container needed. | `#/@voxro`: live quote, queue and reply window. Writing works; sending needs OKX Wallet. |
| **Settle** | The recipient decrypts locally, replies through `DeWebHub.send()`, then `claimBounty()` reads that reply entry from DeWebHub and checks three things onchain: the entry came from an inbox member, it landed inside the window, and `digest == keccak256(ref ‖ keccak256(payload))`. 95% to the recipient, 5% protocol. No reply in time: `refundExpired()` returns 100%. *Silence costs the sender nothing.* | `#/inbox` needs a wallet. The same loop runs from the CLI on an X Layer fork (see [Verified end to end](#verified-end-to-end)). |
| **Prove** | The Universal Prover loads any circuit on X Layer with its full REF closure, checks it against TAP-02 locally, and replays every transition through the processor's own `step()` via Multicall3. *The pricing rules cannot change after you pay, and you can check them before you do.* | `#/prover` → `#4@2.438` → **Load & prove**: 512 of 512 match onchain. |

### More to explore

| Feature | What it is | Where |
| --- | --- | --- |
| **Network Pulse** | Live X Layer telemetry: block, TapeOut processor count (451 on 2026-11-25), deploy, tape-out and container fees, DeWebHub, the compiled VOXR catalog (8 circuits, 157 NAND and 3 LATCH) and the in-browser prover (2,656 transitions, 0 mismatches). | `#/pulse` |
| **Create inbox** | Guided setup: name, price and window, extras, review, then up to five wallet steps: mailbox circuit, open container, publish key, register inbox, instant notifications. Steps already done are skipped. | `#/start` |
| **Contact Card** | A self-contained bio page for an inbox, published to X Layer `SiteRegistry` under `tape://<#ID>.2.<cpu>.tape`, with its 24,000-byte chunk plan and SHA-256 manifest. Live example: `tape://6.2.212.tape` (@gsucoin). | `#/card` |
| **Circuit Gallery** | Every VOXR circuit with its netlist, REF targets, datasheet and a live bench that runs one `step()` beat locally and on chain. | `#/gallery` |
| **Receipt** | A verifiable receipt for any ticket from `VoxroLens.receipt()`: the ticket, the DeWebHub reply entry and the three claim checks. | `#/receipt/<ticketId>` |
| **Public profile link** | `voxro.shieldsuite.xyz/#/@handle` opens the Directory on that inbox, ready for an X, Telegram or GitHub bio. | `#/@voxro` |
| **Telegram bot** | [@VoxrolayerBOT](https://t.me/VoxrolayerBOT): `/price @h`, `/watch @h` alerts (new paid message, 6 hours left, claimed, refunded, declined) and a Mini App that signs with OKX Wallet through OKX Connect. It reads public chain data only. | `services/src/telegram.ts` |
| **AI agents** | An MCP (Model Context Protocol) server with `voxro_list_inboxes`, `voxro_get_inbox`, `voxro_send_message`, `voxro_check_reply` and `voxro_refund`, for agents with their own X Layer wallet. An x402 gateway lets agents pay over HTTP with USD₮0: `GET /api/agent`, then `POST /api/agent/send/@handle` answers 402 with the payment terms. The hosted MCP endpoint is `POST /mcp`. | [`/api/agent`](https://voxro.shieldsuite.xyz/api/agent), `services/src/mcp.ts`, `services/src/gateway.ts` |
| **CLI** | `voxro catalog`, `prove`, `quote`, `send`, `stress`, `inbox --decrypt`, `reply`, `refund`, `receipt`, `deweb plan`. | [`cli/README.md`](./cli/README.md) |

The app is bilingual (English and 简体中文), has dark (Obsidian) and light (Paper) themes, connects OKX Wallet through the injected provider or an OKX Connect deep link (and asks the wallet to switch to X Layer automatically), opens the Outbox for wallets that only send, and ships as one relative-path bundle with no CDN, web fonts or analytics, and the same build is served from a DeWEB container at `tape://5.2.212.tape`.

## Why the TapeOut circuit is essential

- **No circuit, no provable price.** The quote is not Solidity arithmetic that someone could later change. `quoteSend()` calls `ICircuits(policyCpu).step(policyCircuitId, latchState, inputs)` on the taped-out controller ([`VoxroEscrow.sol`](./contracts/src/VoxroEscrow.sol), `_run`). Taped-out netlists are immutable, and 3 state bits with 6 inputs are small enough to prove exhaustively before signing.
- **No LATCH, no surge.** The queue lives in the circuit's own state bits. Every lock steps it up (`dir = 1`); every claim, refund or decline steps it down (`dir = 0`). The escrow stores those 3 bits and nothing else about pricing.
- **No TapeSend, no oracle-free settlement.** `claimBounty()` reads `DeWebHub.inboxAt(endpoint, index)` and recomputes the digest. The reply itself is the proof; no server or oracle attests to it.
- **No DeWEB, no serverless presence.** Contact cards live in `SiteRegistry` under `tape://` names (`sdk/src/deweb/`, `app/src/card/template.ts`), so a recipient's page has no hosting bill and no host to take it down. The app itself is served the same way at `tape://5.2.212.tape`.
- **No REF, no free composition.** Controllers compose the standard cells (`SaturatingQueue3`, `SurgeCurveDecoder`, `VipPassGate`) by reference: each is 6 NAND of glue around three REF cells, so inbox controllers reuse the shared cells for no extra transistor burn.

## How Voxro is different

| | Paid-DM platforms with a server (Earn.com model) | Voxro |
| --- | --- | --- |
| Who reads your messages | The platform's server stores them in plaintext | Nobody: sealed in the browser (TAP-10 v2), ciphertext on chain |
| Who sets and can change the price | The platform | Your own taped-out circuit, provable before anyone pays |
| Who decides that you replied | The platform | `claimBounty()` checks the DeWebHub reply entry on chain, no oracle |
| Fee | Commonly 20–50% | 5% of answered messages only, 0% on refunds |
| If the company disappears | Inboxes and balances go with it | Ownerless escrow, inbox NFT and DeWebHub messages stay on X Layer |
| Price under load | Flat | Surges 1× → 4× as unread messages pile up, cools as you reply |
| Agents | None | MCP tools and x402 pay-per-message over HTTP |

## What's next

The reply leaderboard, team inboxes, app-wide alerts and the @askvoxro agent inbox shipped on 2026-12-06 (see [Updates](#updates)). Next:

- **Alerts in TapeTape's chat list:** new-ticket alerts delivered into the recipient's [TapeTape](http://tapetape.org) itself, not only while Voxro is open, next to the Telegram bot.
- **Voxro in the TapeTape Plaza:** list the on-chain app in TapeTape's app directory, so TapeTape users can reach any Voxro inbox without leaving the messenger.
- **VIP rules for the TapeOut community:** discounts for FabX rig, TapeCode, BEM and FAB holders are deployed (`TapeOutCommunityVip`); next is rules for any partner processor from the Studio.

## Architecture

Voxro has four layers: a static client (`app/`), a TypeScript SDK that compiles, proves and seals (`sdk/`), two ownerless contracts on X Layer (`contracts/`), and optional helpers (`services/`, `cli/`). The client talks to the chain directly over public RPC; nothing in the money path runs on a Voxro server.

### System overview

```mermaid
flowchart LR
  subgraph People
    S[Sender<br/>OKX Wallet]
    R[Recipient<br/>OKX Wallet]
    A[AI agent<br/>own wallet]
  end
  subgraph Client["voxro.shieldsuite.xyz, static bundle"]
    UI[Directory, Inbox,<br/>Studio, Prover, Card]
    SDK["@voxro/sdk<br/>compiler, prover,<br/>TAP-10 seal"]
  end
  subgraph Helpers["Optional helpers"]
    TG[Telegram bot]
    MCP[MCP server]
  end
  subgraph XL["X Layer mainnet, chain 196"]
    ESC[VoxroEscrow]
    LENS[VoxroLens]
    VOXR[VOXR processor<br/>8 circuits]
    HUB[DeWebHub<br/>TapeSend]
    SITE[SiteRegistry<br/>DeWEB]
  end
  S --> UI
  R --> UI
  UI --> SDK
  SDK -->|signed txs| ESC
  SDK -->|reply| HUB
  SDK -->|card chunks| SITE
  ESC -->|step| VOXR
  ESC -->|inboxAt| HUB
  LENS -->|eth_call only| ESC
  UI -->|eth_call only| LENS
  A --> MCP
  MCP -->|agent key| ESC
  TG -->|eth_call only| LENS
```

Every write is signed by the person's own wallet in the browser. The escrow calls two external systems: the VOXR processor for the price and DeWebHub for the reply. VoxroLens and the Telegram bot only read.

### Who holds which key

```mermaid
flowchart LR
  W[Wallet key<br/>in OKX Wallet] -->|EIP-4361 signature| D[X25519 inbox key<br/>derived in browser]
  D -->|publishKey| HUB[DeWebHub keyFor]
  W -->|signs| ESC[VoxroEscrow]
  G[Guest reply secret<br/>sender browser] -->|opens| REP[Encrypted reply]
```

| Key | Lives in | Can | Can never |
| --- | --- | --- | --- |
| Recipient wallet | OKX Wallet | Register and configure its inbox, reply, claim, decline | Move another inbox's stakes or change a taped-out circuit |
| Inbox X25519 key | Derived in the browser from a wallet signature, never stored | Decrypt messages to that inbox | Sign transactions |
| Sender wallet | OKX Wallet | Lock a stake, refund its own expired ticket (no keeper tip) | Reclaim a stake before the deadline, or after the reply has been claimed |
| Guest reply secret | Sender's browser | Decrypt the reply to a Guest Express message | Touch funds |
| Agent key | The agent's own process (`VOXRO_AGENT_KEY`) | Send and refund for that agent | Leave the agent's machine: the MCP server signs locally |
| Deployer keystore | Foundry keystore | Nothing after deployment | Pause, upgrade or drain: the escrow has no owner and the treasury is immutable |

### From policy to price

```mermaid
flowchart LR
  P[Policy<br/>curve + VIP rule] --> C[Compiler<br/>sdk/src/compiler]
  C --> N[Netlist<br/>NAND, LATCH, REF]
  N --> V[Exhaustive prover<br/>512 transitions]
  V --> T[tapeout on VOXR]
  T --> REG[registerInbox<br/>policyCircuitId]
  REG --> Q[quoteSend<br/>step on chain]
```

A policy compiles to a TAP-02 netlist, is proven against the reference model in the browser, then taped out once. From then on every quote is a live `step()` on that exact netlist, which is why the Prover can check any inbox's rules by circuit id.

### A paid message, end to end

```mermaid
sequenceDiagram
  autonumber
  participant S as Sender
  participant E as VoxroEscrow
  participant C as VOXR circuit
  participant H as DeWebHub
  participant R as Recipient
  S->>E: quoteSend(inbox)
  E->>C: step(state, dir=1)
  C-->>E: tier, canSend
  S->>E: sendGuestPriority(envelope) + stake
  Note over S,E: envelope sealed with TAP-10 v2 to the key in DeWebHub
  E->>C: step, queue +1
  E-->>R: GuestEnvelopeSent event
  R->>R: decrypt in browser
  alt reply before the deadline
    R->>H: send(sealed reply, ref)
    R->>E: claimBounty(ticket, index, payload)
    E->>H: inboxAt(endpoint, index)
    Note over E: from is a member, time inside window,<br/>digest matches ref and payload
    E->>C: step, queue -1
    E-->>R: 95 percent
  else no reply in time
    S->>E: refundExpired(ticket)
    E->>C: step, queue -1
    E-->>S: 100 percent
  end
```

Claims and refunds are permissionless: any keeper may call them and earns a 0.1% tip (`KEEPER_BPS = 10`), taken from the 5% protocol share on claims, and nothing when senders refund themselves. The recipient can also `declineTicket()` early for an instant full refund.

### Creating an inbox

```mermaid
flowchart LR
  subgraph Choose["In the app, free"]
    direction LR
    N1[Handle] --> N2[Base price<br/>and window] --> N3[Curve and<br/>VIP rule]
  end
  subgraph Sign["In OKX Wallet"]
    direction LR
    T1[Mailbox circuit<br/>2 NAND on 212] --> T2[Open container<br/>0.08 OKB] --> T3[Publish key<br/>1 signature] --> T4[registerInbox]
  end
  Choose --> Sign
```

The mailbox circuit sits on a hub-compatible processor (Factory index 212) because DeWebHub only accepts processors created before Factory index 387; the pricing circuit stays on VOXR. Details: [`TAPEOUT_XLAYER_SPEC.md`](./TAPEOUT_XLAYER_SPEC.md) §3.4 and `sdk/scripts/scan-mailbox-cpus.mjs`.

### Verified end to end

- **Mainnet launch, 2026-11-21, 13:12:30 to 13:13:11 UTC:** 20 transactions in 41 seconds, blocks 76,497,714 to 76,497,755. The VOXR processor was created, the 8-circuit catalog taped out, `VoxroEscrow` and `VoxroLens` were deployed, and @voxro was registered as inbox #1 ([registerInbox transaction](https://web3.okx.com/explorer/x-layer/tx/0x4faa8becb72420f8a8270902608f8b66a6b16dc92a6adde904dd13658c8f60c1)).
- **The full paid loop** (send, decrypt, reply through the real DeWebHub, permissionless claim, Lens receipt with all three checks) runs in `contracts/test/Fork.t.sol` and in the CLI against an Anvil fork of X Layer ([`cli/README.md`](./cli/README.md), run of 2026-11-02).
- **First paid ticket settled on mainnet, 2026-11-25:** a sender locked 10 USD₮0 to @voxro at 18:19:40 UTC ([lock](https://web3.okx.com/explorer/x-layer/tx/0x3f521d0dadf9e7f14e43ace91fba1a933c7b80d36a186ab87a64ca5c515d6e1d)), the recipient replied through DeWebHub at 18:24:07 ([reply](https://web3.okx.com/explorer/x-layer/tx/0x82498fec779594ccc7e360d0d58aa55eb32a8f32fbf8a25da313db7eb4539d65)) and claimed 9.50 USD₮0 ten seconds later ([claim](https://web3.okx.com/explorer/x-layer/tx/0x424a42b645ed36d0a1a0e58ff65b32df069d8ec715ef94648345f5bc6b032b5d)); the sender then decrypted the reply on a phone. Receipt: [#/receipt/1](https://voxro.shieldsuite.xyz/#/receipt/1). This was a smoke test by the team: both wallets are ours.

## Safety model

- **No owner, no upgrades.** `VoxroEscrow` has no admin role. The treasury address is immutable, and `withdrawProtocolFees()` can be called by anyone but only pays the treasury.
- **The recipient is whoever owns the inbox circuit NFT.** `recipientOf()` is `ownerOf(inboxCircuitId)`, so an inbox and its future payouts transfer like any ERC-721.
- **Hard limits in the contract:** reply window between `MIN_SLA` (1 hour) and `MAX_SLA` (14 days); at most `MAX_MEMBERS` (16) team containers; envelopes at most `MAX_ENVELOPE` (16,000 bytes) and must start with the TAP-10 v2 header; policy circuits must have exactly 6 inputs, 7 outputs and 3 state bits (`BadPolicyPins`).
- **Price protection.** The price is computed by the circuit inside the lock transaction. Native OKB must match it to the wei or the call reverts with `BadValue`. ERC-20 tokens are pulled with `transferFrom`, so the cap is the sender's approval: the app and CLI approve exactly the quote just before sending and stop with a new quote if it rose, so a price raised in between cannot be pulled unseen.
- **No double claims.** A reply entry can settle one ticket only (`ReplyConsumed`), and a TapeSend message can be locked once (`MessageAlreadyLocked`). All money paths are `nonReentrant`.
- **Kill switches.** The recipient can stop new messages with `setActive(false)` (`NotActive`), and the circuit itself refuses sends when its rule says so (`Paused`). Pausing never blocks settling existing tickets.
- **Plaintext never leaves the browser.** Messages and replies are TAP-10 v2 sealed client-side; the chain stores ciphertext only.
- **Helpers hold no money keys.** The Telegram bot reads public chain data. The MCP server signs only with a key the agent supplies in its own environment.
- **Tests (2026-11-25):** Foundry 19 passed, 0 failed (13 escrow unit and fuzz tests including a 10,000-run conservation fuzz, plus 6 Community VIP tests). TypeScript 70 passed, 6 skipped (the skipped suites need a live fork or network).

## Known limits (audit, 2026-11-25)

The contracts are immutable, so these are handled in the app and stated here plainly:

- **Settlement runs through the inbox's current circuit.** Claims and refunds step the queue with the policy circuit set now, and the owner can change it with `setPolicy`. A deliberately broken circuit could hold refunds until it is switched back. The Directory warns on any inbox not priced by Voxro's own controllers (VOXR #4 to #8), and the Prover checks any circuit before you pay.
- **Claim before the deadline passes.** A reply only pays once `claimBounty` is mined. After the deadline anyone can call `refundExpired`, even if the reply was on time. The app claims in the same flow as the reply, warns in the last hour and stops replies in the last 3 minutes.
- **A third-party keeper takes 0.1% of a refund** it triggers. A sender who refunds their own ticket gets 100%.
- **Any non-empty reply settles a ticket.** The escrow checks that the reply exists and is bound to the ticket, not what it says; reputation (answered and refunded counts) is public on every inbox.
- **The queue saturates at 7.** With more than 7 tickets pending, settling some can lower the price while others are still waiting.

## What's real and what's simulated

| Real | Simulated or not live yet |
| --- | --- |
| VOXR processor, 8 taped-out circuits, `VoxroEscrow`, `VoxroLens` and `TapeOutCommunityVip` on X Layer mainnet, all exact-match verified on Sourcify (2026-11-21) | Every ticket so far (#1 to #3) is a team test between our own wallets and agent |
| Live quotes, queue depth and price ladders read from the circuits | The Studio's traffic waveform is a scripted burst, labelled on the page |
| The 512-transition replay in the Prover, against the chain via Multicall3; reply entries in claim checks and receipts are read from DeWebHub storage | The CLI's end-to-end run was on an Anvil fork of X Layer, not mainnet |
| TAP-10 v2 encryption, byte-identical to the vendored `@tapekit/send` under fixed randomness | The demo film's refund scene is an illustration; it was made before the first real refund below |
| The Telegram bot and its alerts; ticket #1 sent, answered, claimed and read on mainnet; ticket #3 claimed from the Telegram Mini App | |
| An AI agent paid over x402 on mainnet (ticket #2): USD₮0 payment ([settle](https://web3.okx.com/explorer/x-layer/tx/0x4f444e0af7c74bba28fe01dffcc41e40ff5a88e1a870b244bda06595d7f9bbe7)), lock ([tx](https://web3.okx.com/explorer/x-layer/tx/0x5402f9f9da78bf190f5bb7e995792bfa76370e02389a7fdbffe70044f451ea34)), and after the window expired a 100% refund ([refund](https://web3.okx.com/explorer/x-layer/tx/0x6f1582aca9774e375fb0f607045a231fa8c029d0b53f30e64fdd7598f2503efc)) forwarded back to the agent ([forward](https://web3.okx.com/explorer/x-layer/tx/0xccf80f8ab83423fd4aab9424fe2422e5242cfa0bfc1b5c37811396a0460bc564)) | |
| The app and a contact card served from DeWEB (`tape://5.2.212.tape`, `tape://6.2.212.tape`) and opened in TapeTape | |

## Tech stack

Solidity 0.8.28 (OpenZeppelin 5.1, via-IR, 2,000 optimizer runs, Foundry) · TypeScript · viem 2 · @noble/curves and @noble/ciphers 2 · React 19 and Vite 8 · OKX Connect universal provider 1.9.1 · Vitest 5 · X Layer mainnet (chain 196) with TapeOut processors, DeWebHub (TapeSend, TAP-10 v2), SiteRegistry (DeWEB) and TAP-14 relays · Node services for Telegram and MCP · Remotion and ElevenLabs for the films.

## Run it locally

**Prerequisites:** Node 20 or later, pnpm 9, Foundry.

| Variable | What it does |
| --- | --- |
| `VITE_VOXR_CPU`, `VITE_VOXRO_ESCROW`, `VITE_VOXRO_LENS` | Override the deployed addresses. Unset: the app reads `contracts/deployments/xlayer.json` at build time. |
| `VITE_VOXR_CPU_INDEX` | Factory index of VOXR, used in `tape://` names. |
| `VITE_MAILBOX_CPU` | Hub-compatible processor for mailbox circuits. Default: `0xAa13…AF21` (index 212). |
| `VITE_RPC_URL` | RPC override, for example a local Anvil fork. Unset: public X Layer RPCs with fallback. |
| `VITE_TAPE_RELAY_URL`, `VITE_TAPE_RELAY_CONTAINER` | TAP-14 relay for instant notifications. Default: the reference relay. |
| `VOXRO_PRIVATE_KEY` | CLI writes only, environment variable only. Unset: read-only commands still work. |
| `VOXRO_ESCROW`, `VOXRO_LENS`, `VOXRO_RPC` | CLI address and RPC overrides. |
| `TELEGRAM_BOT_TOKEN`, `ADMIN_CHAT_ID`, `VOXRO_ORIGIN`, `BOT_DATA_DIR` | Telegram bot. |
| `VOXRO_AGENT_KEY` | MCP server: the agent's own funded X Layer wallet. Unset: read tools only. |
| `GATEWAY_KEY`, `GATEWAY_PORT`, `GATEWAY_DATA_DIR` | x402 gateway (key generated on the server, never committed; default port 4791). |

```bash
pnpm install
pnpm --filter @voxro/app dev        # http://127.0.0.1:5173, live X Layer mainnet
pnpm -r test                        # sdk, app, cli, services
pnpm --filter @voxro/sdk test:fork  # replay every circuit transition on an Anvil fork of X Layer
(cd contracts && forge test)
```

**Test status (2026-11-25):**

```
forge test --no-match-contract Fork   19 tests passed, 0 failed, 0 skipped (19 total tests)
@voxro/sdk       Tests  59 passed | 3 skipped (62)
@voxro/app       Tests  6 passed | 2 skipped (8)
@voxro/cli       Tests  4 passed (4)
@voxro/services  Tests  1 passed | 1 skipped (2)
```

## Deploying

1. **Contracts.** Import the deploy key once into a Foundry keystore (`cast wallet import voxro --interactive`), dry-run `script/Deploy.s.sol` on an Anvil fork, then broadcast to X Layer with `--verify --verifier sourcify`. The script creates VOXR through TapeOut Factory V2 (0.1 BEM deploy fee), mints transistors, tapes out the 8-circuit catalog, deploys the escrow and lens, and registers the flagship inbox. Budget and options: [`contracts/README.md`](./contracts/README.md).
2. **Addresses.** Commit `contracts/deployments/xlayer.json`; the app reads it at build time.
3. **Publish the flagship key.** Connect the deploy wallet, open **Inbox**, press **Publish key** (one signature, one gas-only transaction).
4. **Client.** `pnpm --filter @voxro/app build` and serve `app/dist/` as static files over HTTPS. The same bundle is published to DeWEB with `voxro deweb publish app/dist --container <container>`, signed by the container's holder or by an operator it authorised with `SiteRegistry.setOperator` for a limited time (`voxro deweb plan` shows the transactions first).
5. **Helpers.** `pnpm --filter @voxro/services build`, then run the Telegram bot and gateway under a process manager with their env files on the server.
6. **Live:** [voxro.shieldsuite.xyz](https://voxro.shieldsuite.xyz).

**Deployed on X Layer mainnet (chain 196), Sourcify exact match:**

| Contract | Address |
| --- | --- |
| VOXR processor (Circuits) | [`0xd47C…e581`](https://web3.okx.com/explorer/x-layer/address/0xd47C1A47d809438d66fd472cd2A30392ace4e581), Factory index 438 |
| VOXR transistors | [`0x32D7…8848`](https://web3.okx.com/explorer/x-layer/address/0x32D7B2566D1Ef037621a97bc854D5bCA963e8848) |
| VoxroEscrow | [`0xd463…73D5`](https://web3.okx.com/explorer/x-layer/address/0xd463a83b572AC72C8bE328069d61d2B19Cdf73D5) |
| VoxroLens | [`0xc994…5640`](https://web3.okx.com/explorer/x-layer/address/0xc994Cd83C3eA571d38Ed7EbDa8f30c05D06F5640) |
| TapeOutCommunityVip | [`0x49b7…D7E9`](https://web3.okx.com/explorer/x-layer/address/0x49b7c42C250ab1921E1e744aa72Dfd6D38FFD7E9) |
| DeWebHub (TapeSend, upstream) | [`0xe61A…25ee`](https://web3.okx.com/explorer/x-layer/address/0xe61A9C7213a6Aa616C246a2B569e555B417b25ee) |

## Repository map

```
Voxro/
├── app/                       React + Vite client (hash routes, EN + 简体中文)
│   ├── src/views/             Landing, Pulse, Directory, Start, Inbox, Card, Studio, Gallery, Prover, Receipt
│   ├── src/chain/             viem client, escrow reads and writes, telemetry, TAP-14 relay
│   ├── src/wallet/            OKX Wallet (injected) and OKX Connect
│   └── test/                  chain tests and fork end-to-end tests
├── sdk/                       @voxro/sdk
│   ├── src/tapeout/           TAP-02 netlist codec, simulator, X Layer addresses, fees, ABIs
│   ├── src/compiler/          policy → NAND/LATCH/REF compiler and exhaustive prover
│   ├── src/tapesend/          TAP-10 v2 seal and open, key derivation, DeWebHub client
│   ├── src/deweb/             SiteRegistry chunker and SHA-256 manifest
│   ├── src/channel/           TAP-14 channel records and relay notices
│   └── scripts/               catalog report, fork test, mailbox processor scan
├── contracts/                 Foundry
│   ├── src/VoxroEscrow.sol    attention escrow, LATCH state, reply verifier
│   ├── src/VoxroLens.sol      directory, tickets, receipts, onchain SVG
│   ├── src/vip/               VIP sources: ERC-721 holder, reputation, TapeOut community
│   ├── script/                Deploy.s.sol, DeployCommunityVip.s.sol
│   ├── test/                  unit, fuzz and X Layer fork tests
│   └── deployments/           xlayer.json
├── cli/                       voxro CLI: prove, quote, send, reply, refund, receipt, deweb
├── services/                  Telegram bot, MCP server, x402 gateway
├── docs/upstream/             vendored TAP-02, TAP-10, DeWebHub.sol, @tapekit/send
├── video/                     Remotion teaser and demo film (sources only)
├── TAPEOUT_XLAYER_SPEC.md     verified X Layer addresses, ABIs and fee formulas
└── CIRCUITS_AND_CONTRACTS.md  gate-level circuit specs and contract design
```

## Team

Voxro is built by [ShieldSuite](https://shieldsuite.xyz) ([@ShieldSuite_](https://x.com/ShieldSuite_)), a small Web3 security and tooling studio on X Layer that builds onchain products end to end: Solidity contracts, TypeScript SDKs, web apps, Telegram bots and AI agent integrations.

- Placed in three X Layer hackathons: **Build X S2 (3rd)**, **X Layer X Cup (2nd)** and **Hook X World Cup hackathon (2nd)**.
- Our main product, ShieldSuite, is a token security scanner and agent live on the OKX.AI marketplace (agent #4959).
- Voxro was built from scratch for TapeOut, starting 2026-11-01, launched on X Layer mainnet on 2026-11-21 and opened to the public on 2026-11-25.

## Pre-existing work and credits

- **TapeOut protocol:** TAP-02 netlists, TAP-10 TapeSend and TAP-14 channels, plus the TapeOut Factory, processors, Opener, DeWebHub and SiteRegistry, which are deployed third-party contracts on X Layer. The normative texts and the `DeWebHub.sol` and `@tapekit/send` sources are vendored in [`docs/upstream/`](./docs/upstream/README.md) under their licenses (CC0-1.0 for specs, MIT for code).
- **OpenZeppelin Contracts 5.1** (MIT) and **forge-std** (MIT / Apache-2.0).
- **USD₮0, USDT and OKB** token contracts on X Layer; **OKX Wallet** and **OKX Connect** for signing.
- No prior Voxro code: everything in this repository was written for this hackathon, starting 2026-11-01.

## License

[MIT](./LICENSE) © 2026 ShieldSuite. Vendored third-party files in [`docs/upstream/`](./docs/upstream/README.md) keep their own licenses.

---

Voxro is beta software on mainnet. The contracts are verified but not audited; use small amounts.
