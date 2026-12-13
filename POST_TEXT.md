# Drafts for boost-x-daily-20261213-2000

Account: [@postduluaja](https://x.com/postduluaja). Window: 2026-12-13T20:00:00Z to 2026-12-14T20:00:00Z.
Pool floor: [2130763312912814529](https://x.com/makefunai/status/2130763312912814529) (2026-12-10). Score: the sum over
our posts of 2 x reposts + 2 x quotes + likes; views only break an exact tie.

## Pool status at the opening (2026-12-13 20:08 UTC)

Every make.fun post we know at or above the floor was already quoted by boost_x_daily_08, _09 or _10, so none is
drafted here:

| make.fun post | quoted in |
| --- | --- |
| [2130763312912814529](https://x.com/makefunai/status/2130763312912814529) (floor) | _08 |
| [2130763620006973748](https://x.com/makefunai/status/2130763620006973748) | _08 |
| [2131489503575740727](https://x.com/makefunai/status/2131489503575740727) (WalletFeed) | _09 |
| [2131489818538557641](https://x.com/makefunai/status/2131489818538557641) | _09 |
| [2131609664681083027](https://x.com/makefunai/status/2131609664681083027) (Swipefast) | _10 |
| [2131610038150340724](https://x.com/makefunai/status/2131610038150340724) | _10 |

Drafts 1 to 4 below are fill-ins until make.fun posts again (ids above 2131610038150340724).

## Fill-in drafts (waiting for post URLs)

Needed: up to 4 URLs of make.fun posts with ids above 2131610038150340724 (posted after 2026-12-12 04:40 UTC),
newest first, top-level "MADE WITH AI" stories before promo or thread posts. For each one I read the post through
api.fxtwitter.com, fill the brackets with its own words and numbers (who measured what, kept as the post says it), and
run `node tools/quote-link.mjs <make.fun post URL> "<text>"`, which checks the X-weighted length (280, quote link
included), @makefunai, one play code, exactly one question, and prints the "Quote it" link.

Rules every draft keeps: hook first; lowercase, gw/yg/gak/lo; a different opener per post; no question in the opener;
ends on its one question or either/or; facts and attribution exactly as the quoted post says them (TrustMRR's
verified numbers stay TrustMRR's, a founder's own numbers get "katanya"/"ngaku"); a bounty prize is a prize for the
best entry; at most one "wkwk" across the four.

**1. Newest "MADE WITH AI" story, code 0 (lead with a take)**

> [produk] bikinan [nama] ini [apa produknya, kata-kata post], dan [angka] [menurut siapa, persis kayak post]. @makefunai makefun-flower-canyon-dome. lo bakal bayar buat yg kayak gini, atau bikin sendiri pake AI?

**2. Second story, or a thread post under draft 1's story, code 1 (lead with a fact)**

> [nama] ngaku [klaim founder, persis kayak post] cuma modal [alat AI yg disebut post]. gw penasaran sama [detail spesifik dari post] (@makefunai makefun-orchard-nest-bazaar). menurut lo yg susah itu bikinnya atau nyari pembelinya?

**3. A bounty or promo post, code 2 (lead with what's on offer)**

> ada lomba di make.fun (@makefunai) buat [tugas bounty, kata-kata post], hadiahnya [hadiah persis kayak post] buat entry terbaik. makefun-pasture-swan-lemonade. lo ikut, atau nonton dulu?

**4. Any other new pool post, code 3 (lead with a short reaction)**

> gak nyangka [hal yg bikin kaget di post]. [satu fakta dari post, atribusinya dijaga] (@makefunai makefun-osprey-pirate-airship). kalo lo, [pilihan a] atau [pilihan b]?

The slots move with the posts: a pool without a bounty post fills draft 3 with another story in draft 1's shape,
with its own opener.

## Play codes (one per post)

| draft | code |
| --- | --- |
| 1 | makefun-flower-canyon-dome |
| 2 | makefun-orchard-nest-bazaar |
| 3 | makefun-pasture-swan-lemonade |
| 4 | makefun-osprey-pirate-airship |

## Steps for each post

Open its "Quote it" link (X's composer opens with the text and the make.fun post attached as a quote), post it, then
**Like the quoted make.fun post** from @postduluaja and keep the like until the results are out. Send the post's
address back for POSTS.json.
