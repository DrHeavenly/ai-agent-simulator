# AI Agent Simulator — context and vocabulary

Use these terms. The avoided term in each entry is what not to say, because it
already means something else in this repo or its parents.

**The Lab**:
Your AI startup's office — the first world. Revenue, the agent fleet,
upgrades, the Cluster, model training, Emergence, the Frontier rack, and the
Mesh gateway. Dispatching prompts (clicking) exists only here.
_Avoid_: cash game, simulator world (the product is the simulator; the world is the Lab).

**The Mesh**:
The decentralized inference mesh — the second world, opened by publishing
your weights. Inference income, Staked revenue, Hosts, Charters, Epochs,
Relics, Schisms, the Job queue. Fully idle by design; no dispatching here.
_Avoid_: chain world, crypto game (it is a mesh of machines running your model).

**Revenue**:
The Lab's spendable currency ($). Client contracts pay it; agents earn it.
Reset by Cluster/Train/Emergence resets. Never spent directly in the Mesh
(see Staked).
_Avoid_: cash, money.

**Inference**:
The Mesh's income currency, earned only from Hosts (tier 0 converts to
Inference). Decimal. Displayed with ◈ prefix.
_Avoid_: tokens, coins.

**Staked**:
One-way staked revenue. The listing ritual: you choose when to lock live
revenue into a figure untouched by any reset. All Mesh purchases price in
Staked or Inference — never volatile revenue.
_Avoid_: wCASH, wrapped anything.

**Agent (fleet)**:
A Lab production unit (Runner → … → Swarm). Tier k trains tier k−1 at the
cascade rate; tier 0 works client contracts for revenue directly. Purchased
vs. deployed are tracked separately (milestones count purchased).
_Avoid_: generator, building, tier (say agent or fleet).

**Host**:
A Mesh production unit (Home Server → … → Hyperscaler). Tier k feeds tier
k−1; tier 0 serves Inference. Someone out there is running your weights.
_Avoid_: validator, miner, tier.

**Reset layer**:
Cluster (I), Train (II), Emergence (III), Open the Mesh (IV, a gateway — not
a wipe), Schism (nested, Mesh-only). Each names what it resets and what it
keeps; the gateway keeps everything.
_Avoid_: ascension, rebirth, prestige (too generic — name the layer).

**Frontier rack**:
The breakthrough sink. Five frontier models, bought once with sparks,
equipped up to 3 into rack slots. Owning is not running — only RACKED models
boost. Certain pairs form Ensembles (extra). The strategy is which 3 of 5
you run.
_Avoid_: pets, heroes, AGI agents.

**Epoch**:
A celebrated Mesh payout event. Hosts trickle Inference; every N seconds (N
shrinks with host count) an epoch settles and pays a burst, with a small
relic chance and a pity counter that guarantees one eventually.
_Avoid_: block, tick, reward.

**Relic**:
A permanent collectible from the Mesh's history (8 designs). Never reset by
anything, including a Schism. The reason epochs stay worth watching.
_Avoid_: loot, drop, artifact.

**Schism**:
Nested Mesh reset. Resets Hosts + Charters (not Staked, not relics) in
exchange for picking one of two mutually exclusive permanent doctrines. The
choice IS the reward; there is no farmable schism currency. Past picks stack
and are shown as doctrine cards.
_Avoid_: fork, prestige.

**Job queue**:
Optional active play in the Mesh. Pending inference jobs accumulate (cap 8,
occasionally priority at 3×); serving one pays an instant burst (~60 s of
income). Idle players lose nothing structural.
_Avoid_: clicker, mempool (there is no clicking in this world; there is serving).

**Roadmap**:
The monotonic ordered checklist (first Runner → … → all Charters). A
completed item never reappears, even if its condition later becomes false.
`roadmapIndex` persists; clicking the item executes/navigates.
_Avoid_: quest, tutorial, goal pill.

**Dispatch log**:
The Lab's watchable idle motion — the agent chatter feed plus the DISPATCH
PROMPT button. The Mesh's equivalent is the epoch feed, not a copy of it.
_Avoid_: chat, log, swarm console.

**Balance config**:
Every tuning number, in `config/balance.yaml`, read through `lib/game/`. A
number in a component is a bug.
_Avoid_: magic number, hardcoded constant.
