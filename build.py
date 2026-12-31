#!/usr/bin/env python3
"""Build the self-contained vyuha.live page.

Embeds the Venture Vertex mark as base64 and inlines instruments.js, then
asserts the invariants that have broken on previous Venture Vertex builds
before writing anything.
"""
import base64, pathlib, re, sys

HERE = pathlib.Path(__file__).parent
VERSION = "1.13.0"

src = (HERE / "src.html").read_text()
js = (HERE / "instruments.js").read_text()
logo = base64.b64encode((HERE / "vv-logo.png").read_bytes()).decode()

# ---- inline -------------------------------------------------------------
src = src.replace("LOGO_SRC", "data:image/png;base64," + logo)
src = src.replace('<script src="instruments.js"></script>',
                  "<script>\n" + js + "\n</script>")

# ---- invariants ---------------------------------------------------------
def assert_(cond, msg):
    if not cond:
        print("FAIL: " + msg, file=sys.stderr)
        sys.exit(1)

assert_("LOGO_SRC" not in src, "logo placeholder still present")
assert_('src="instruments.js"' not in src, "instruments.js still external")
assert_(src.count("data:image/png;base64,") == 2, "expected exactly 2 logo uses")

# the classList.add("") bug that shipped on varc.live v1.9.0
for m in re.finditer(r'classList\.add\(\s*(["\'])\1\s*\)', src):
    assert_(False, "classList.add with empty literal at offset %d" % m.start())
assert_('classList.add("")' not in src and "classList.add('')" not in src,
        "empty classList.add token")

# no duplicate ids. getElementById returns the first match, so a second
# element sharing an id silently hands one instrument's panel to another
# and both appear to work until you watch them. v1.5.0 shipped two.
_all_ids = re.findall(r'\bid="([^"]+)"', src)
_dupes = sorted({i for i in _all_ids if _all_ids.count(i) > 1})
assert_(not _dupes, "duplicate id(s): %s" % ", ".join(_dupes))

# every in-page anchor must resolve to a real id
ids = set(_all_ids)
for href in re.findall(r'href="#([^"]+)"', src):
    assert_(href in ids or href == "top", "dangling anchor #%s" % href)

# every element the script reaches for must exist in the markup
for gid in sorted(set(re.findall(r'\$\("([A-Za-z0-9_-]+)"\)', js))):
    assert_(gid in ids, "script expects #%s but markup has no such id" % gid)

# every in-page anchor jump lands under the sticky nav without this
assert_("section[id]{scroll-margin-top:" in src,
        "anchored sections have no scroll offset and the nav clips their headline")

# --- v1.11.0: the claims backend/tests/test_site_claims.py pins ----------
# That file exists because four claims on this page were false and two were
# stale. Each gate below is the page's half of one of its assertions.

# ONE description of the workflow. The page carried nine stages at the top
# and fourteen three sections later, which is the defect the arc section
# itself argues against.
for _stale in ("nine stages", "Nine stages", "three of the nine",
               "MANDATE TO RE-ADJUDICATION"):
    assert_(_stale not in src,
            "the superseded nine-stage framing is still on the page: %s" % _stale)
_wf = re.findall(r'\{n:"(\d+)",k:"([A-Z-]+)"', js)
assert_([k for _, k in _wf] == ["FUND", "PLAN", "PROCURE", "BUILD", "COMMISSION",
                               "OFFER", "SELL", "ALLOCATE", "PLACE", "SERVE",
                               "ASSURANCE", "ACCOUNT", "ADJUDICATE", "RENEW"],
        "the workflow table is not platform.relay's fourteen stages: %s"
        % [k for _, k in _wf])
assert_(js.count("gap:true") == 2,
        "assurance and adjudicate are the two stages nobody owns")

# "99 deterministic GitOps files": no committed lab renders 99. Pinned per
# lab: reference-serving-lab 90, plano-ai-design-lab-confirmed 103.
assert_("<b>99</b>" not in src, "no committed lab renders 99 files")
assert_("<b>103</b>" in src and "90 from the reference serving lab" in src,
        "the render counts must be the two the engine pins, per lab")

# A count may be quoted at or below the floor the engine asserts, never
# above it. Measured 2026-12-29: 12,833 collected across 352 files.
assert_("4,092" not in src and "131 suites" not in src,
        "the superseded test count is still on the page")
assert_("12,463" in src and "340 files" in src,
        "the test count must be the floor the engine asserts")

# The kernel draws no random numbers and computes no distribution: it walks
# a fixed series at a declared quantile. Calling that stochastic undercuts
# the stronger claim, which is that the answer is reproducible.
assert_("stochastic" not in src.lower(),
        "the engine is deterministic at a declared quantile; nothing is stochastic")
assert_("draws no random numbers and computes no distribution" in src,
        "the determinism claim must be made, not merely implied")

# There is no FAIL. The third outcome is VIOLATION.
assert_("PASS / FAIL" not in src and "FAIL / UNEVALUABLE" not in src,
        "the third outcome is VIOLATION, not FAIL")

# --- v1.12.0: the category frame ----------------------------------------
# The footer read v1.10.0 through the whole of v1.11.0, so the string is
# now checked against VERSION rather than maintained by hand.
assert_("site v%s " % VERSION in src.replace("&middot;", "").replace("  ", " "),
        "the footer version string does not match VERSION (%s)" % VERSION)

# A category the register cannot answer is listed, not dropped: an
# evaluation finds it anyway, and finds it later, in front of the buyer.
assert_('s:"NOT BUILT"' in js, "the unanswered category must be named on the page")
assert_(js.count('s:"BUILT"') == 6 and js.count('s:"NOT BUILT"') == 1,
        "the category frame is 6 answered and 1 not built")
assert_("Notebooks and workbenches" in js,
        "the category the register does not answer is notebooks")

# Competitor names stay out of the product surface; the vocabulary is the
# market's, the name is not on the page.
for _v in ("rafay", "simplismart"):
    assert_(_v not in src.lower(), "a competitor name is on the page: %s" % _v)

# ---- v1.13.0: the plane, admissibility and precedence ----
# The three outcomes are vyuha.conformance.Outcome. There is no FAIL, and
# UNEVALUABLE is never folded into either of the others — a page that listed
# two values would describe a different engine from the one that ships.
for _o in ("PASS", "VIOLATION", "UNEVALUABLE"):
    assert_(_o in src, "admissibility outcome missing from the page: %s" % _o)
assert_("not a check that passed" in src,
        "the unevaluable argument has gone from the admissibility section")

# The five classes, their order and their glosses are vyuha.orchestrator.
# Precedence. The order is the product's central rule: an economic argument
# never overrides a legal one, at any magnitude.
_ladder = ["LEGALITY", "PHYSICS", "DELIVERABILITY", "ECONOMICS", "PREFERENCE"]
assert_(" > ".join(_ladder) in js,
        "the precedence ladder is not stated in the engine's order")
_seen = re.findall(r'cls:"([A-Z]+)"', js)
assert_(_seen == _ladder,
        "precedence rows are out of order: %r" % (_seen,))
for _g in ("jurisdiction, regulatory admissibility",
           "memory, throughput, SLO feasibility",
           "energization, capacity, lead time",
           "TCO, unit economics, option value",
           "carbon, vendor preference, tidiness"):
    assert_(_g in js, "precedence gloss does not match the engine: %s" % _g)
assert_("a ladder" in src and "not a weighting" in src.replace("</span>", ""),
        "the ladder-not-a-weighting claim has gone")
assert_("escalates to a human" in src,
        "same-class conflicts must be stated as escalating, not tie-broken")

# Four layers, and the claim that the plane replaces nothing below it. The
# execution and physical rows name systems VYUHA emits to, so the page must
# say so rather than leaving them to read as things it contains.
assert_(js.count('{k:"') >= 4, "the four-layer stack is not in instruments.js")
for _l in ("Demand and commercial intent", "VYUHA intelligence plane",
           "Infrastructure execution", "Physical and operational"):
    assert_(_l in js, "architecture layer missing: %s" % _l)
assert_("emits to and reads from, not systems it contains" in src,
        "the page must say the execution layer is emitted to, not contained")
assert_("replaces no scheduler" in src and "no provisioner" in src,
        "the replaces-nothing line has gone from the hero")
assert_("INTELLIGENCE PLANE FOR AI FACTORIES" in src,
        "the hero no longer names the category")
assert_("Engineer the decision. Automate the factory." in src,
        "the positioning line has gone from the hero")

# the sunburst selector regression: CSS must match the element's class, not only its id
assert_('class="burst" id="burst"' in src, "burst element must carry both class and id")
assert_(".burst{" in src, "no .burst rule in CSS")

# reduced-motion path must exist for every animated surface
assert_("prefers-reduced-motion" in src, "no reduced-motion block in CSS")
assert_('matchMedia("(prefers-reduced-motion: reduce)")' in js, "instruments ignore reduced motion")

# claims discipline — nothing that must not appear on a public artifact
BANNED = [
    "LTTS", "L&T", "Larsen", "Plano", "Rackspace",
    "mobility-ad-adas", "medical-imaging", "shared-dev",   # tenant names
    "Kubecost", "CAST AI", "Run:ai", "SkyPilot", "Finout", # named only in the problem framing
]
# "patent pending" was banned while nothing had been filed. The provisional
# was filed on 23 November 2026, so the claim is true and the ban is retired.
# The application number stays off the page: a filing receipt is not a
# marketing asset and a number invites a lookup that discloses nothing useful.
assert_("64/204,769" not in src and "64/204769" not in src,
        "the application number must not appear on a public page")
def low_early(t):
    return t.lower()


low = src.lower()
for b in BANNED:
    # the competitor framing line is the single deliberate exception
    if b in ("Kubecost", "CAST AI", "Run:ai", "SkyPilot", "Finout"):
        continue
    assert_(b.lower() not in low, "banned term present: %s" % b)

# no admin keys, tokens, revision ids, internal hosts
for pat in (r"ghp_[A-Za-z0-9]{20,}", r"AKIA[0-9A-Z]{16}", r"-----BEGIN [A-Z ]*PRIVATE KEY"):
    assert_(not re.search(pat, src), "possible secret matching %s" % pat)

# the repository's own precedence order, in order
order = ["LEGALITY", "PHYSICS", "DELIVERABILITY", "ECONOMICS", "PREFERENCE"]
pos = [src.index(w) for w in order]
assert_(pos == sorted(pos), "precedence classes appear out of order")

# ---- v1.7.0: the arc, stranded capacity, the error budget, provenance ---
for sec in ("arc", "strand", "budget", "provenance"):
    assert_('id="%s"' % sec in src, "v1.7.0 section #%s missing" % sec)

for el in ("arcRail", "arcSt", "arcVd", "arcWhy", "arcI",
           "sdRows", "sdSt", "sdVd", "sdWhy", "sdI",
           "bdRail", "bdSt", "bdVd", "bdWhy", "bdI"):
    assert_('id="%s"' % el in src, "missing element id %s" % el)

# the findings these four sections exist for
assert_("Two descriptions of one product" in src,
        "the arc exists because the register and the navigation disagreed")
assert_("reports as fully utilised" in src,
        "the stranded finding is the point of the utilisation section")
assert_("two errors are not symmetric" in src.lower(),
        "the atomic/elastic asymmetry must stay with the stranded finding")
assert_("turns every dashboard" in src,
        "the blind-collector finding is the point of the budget section")
assert_("the single number was refused" in src,
        "refusing one figure when floor and ceiling straddle exhaustion is the point")
assert_("Nothing had been" in src,
        "the LIVE-without-a-reading defect must stay on the page")
assert_("what is invented is the fleet" in low_early(src),
        "the reference lab is only honest if the invented part is named")

# the capability register is quoted on the page; the counts must be the
# register's own. 86 across eight verbs plus the ninth non-verb value,
# read from capabilities.py on l7-serving-workload (was 59 at v1.7.0).
# v1.10.0: the register dropped its per-capability phase, so a per-verb
# count could only be invented. The rail is the fourteen stages the relay
# actually declares, and the verdict is the continuity property it checks.
assert_(r"14 stages \u00b7 46 facts \u00b7 0 chain breaks" in js,
        "the arc verdict must be the relay's own continuity result")
for _stage in ("Fund", "Plan", "Procure", "Build", "Commission", "Offer",
               "Sell", "Allocate", "Place", "Serve", "Assurance", "Account",
               "Adjudicate", "Renew"):
    assert_('n:"%s"' % _stage in js, "stage %s missing from the arc rail" % _stage)
assert_("86 capabilities" not in js, "the superseded register total is on the arc rail")

# The top nav is a flex row that wraps silently. Twelve links sit on one
# line down to 1180px, thirteen do not, and a wrapped nav lands on the hero.
# The full index lives in the footer, so the nav is a selection, not a map.
_nav = re.search(r"<nav.*?</nav>", src, re.S)
assert_(_nav is not None, "no nav block")
_nlinks = len(re.findall(r"<a ", _nav.group(0))) - 1   # the brand is not a section link
assert_(_nlinks <= 12, "%d nav links — the row wraps over the hero past 12" % _nlinks)

# .lyr shipped in v1.6.0 with markup and no CSS rule anywhere
assert_('class="lyr' in src, "the lyr component is used")
assert_(".lyr-r{" in src, "lyr has markup but no rule — it shipped unstyled in v1.6.0")

# the provisional is filed, so the page may now say so
assert_("patent pending" in low_early(src), "the filed provisional is not claimed")

# ---- v1.6.0: release, attestation, the book ----------------------------
for sec in ("instrument", "book"):
    assert_('id="%s"' % sec in src, "v1.6.0 section #%s missing" % sec)

# Two claims were corrected against the vendor's own written statement.
# Neither may come back, and the withdrawal must stay on the page: a
# correction that is quietly deleted reads worse than the original error.
for wrong in ("Accumulated microjoules", "Two readings are enough",
              "how the capacity was carved up",
              "permanently unevaluable while it is sold that way"):
    assert_(wrong.lower() not in low_early(src),
            "withdrawn claim is back on the page: %s" % wrong)
assert_("The conclusion is withdrawn" in src,
        "the withdrawal must be stated, not silently removed")
assert_("times the resolution" in src or "\u00d7 per-device resolution" in src,
        "the accumulator correction is not on the page")

# The findings these sections exist for
assert_("capacity promised twice" in src, "the release argument is missing")
assert_("cannot price" in src, "impaired-is-tradeable is the point of four states")
assert_("chargeable to nobody" in src, "the congestion attribution finding is missing")
assert_("in the one direction that flatters" in src,
        "the partial-backlog refusal is the point of the book section")

for el in ("attRail", "attSt", "attVd", "attWhy", "att",
           "bkRows", "bkSt", "bkVd", "bkWhy", "bk"):
    assert_('id="%s"' % el in src, "missing element id %s" % el)

# the verified render figure must survive the build
# v1.11.0: both of these pinned a figure the engine contradicts, which is
# how the stale claims survived a gated build. Pinned to the engine now.
assert_("90 files written to ./lab-repo" in src,
        "the reference serving lab renders 90 files")
assert_("99 files written to ./lab-repo" not in src, "no lab renders 99")
_layers = re.findall(r'\{l:"([A-Za-z0-9.]+)",m:"vyuha-', js)
assert_(_layers == ["L0","L0.5","L1","L2","L3","L4","L5","L6","L7","obs"],
        "the lab stack is not the engine's ten layers: %s" % _layers)
for phrase in ("What is not built", "listed in the runbooks",
               "Nothing has been applied to real hardware"):
    assert_(phrase.lower() not in low_early(src),
            "build-state disclosure removed by request: %s" % phrase)
assert_("2,933" not in src, "stale test count still present")

# ---- v1.5.0: enactment, consequence, metering ---------------------------
for sec in ("enact", "consequence", "metering"):
    assert_('id="%s"' % sec in src, "v1.5.0 section #%s missing" % sec)

# the three findings these sections exist for must survive an edit
assert_("cannot be adjudicated against a reservation" in src,
        "the no-walltime finding is the point of the batch path")
assert_("A wrong statement that balances is worse than no statement" in src,
        "the label-refusal rationale is the point of the metering section")
assert_("preemptible flag is not a waiver" in src.replace("&nbsp;", " "),
        "the consent-vs-promise distinction is the point of the second pass")

# vendor material on the site stays at the level of procedure, never raw
# exporter internals — those read as leaked plumbing and date instantly
for raw in ("DCGM_FI_DEV_", "GPU_ENERGY_CONSUMED", "GPU_POWER_USAGE",
            "GPU_PACKAGE_POWER", "isvctl", "NGC_API_KEY", "ISV_CLIENT_SECRET",
            "device-metrics-exporter", "srt-slurm", "MAX_SAMPLE_GAP_S"):
    assert_(raw.lower() not in low_early(src),
            "raw vendor/internal identifier on a public page: %s" % raw)

# the published metering tolerance is the one vendor number worth quoting
assert_("0.5%" in src and "0.1%" in src, "the metering tolerance figures are missing")

# table.tb carries min-width:620px, so an unwrapped one drags the whole page
# into horizontal scroll on a phone. Every one must sit inside a .tbwrap.
assert_(src.count("<table class=\"tb\"") == src.count('class="tbwrap'),
        "%d tb table(s) but %d tbwrap(s) — an unwrapped table overflows on mobile"
        % (src.count("<table class=\"tb\""), src.count('class="tbwrap')))

# every layer in the repository's module table must appear
for mod in ("vyuha-infra", "vyuha-cluster", "vyuha-nvidia", "vyuha-tenancy",
            "vyuha-govern", "vyuha-meter", "vyuha-portal",
            "vyuha-blueprint", "vyuha-serving", "vyuha-gateway"):
    assert_(mod in src, "module %s missing from the stack" % mod)

# every insight card must have a matching article
cards = set(re.findall(r'class="ins-card reveal" data-i="(\d+)"', src))
arts = set(re.findall(r'id="post-(\d+)"', src))
assert_(cards == arts, "insight cards %s do not match articles %s" % (cards, arts))

# every inline script must parse — a missing IIFE close silently kills a whole
# block and the page still renders, so this is checked rather than eyeballed
import subprocess, tempfile
blocks = re.findall(r"<script>(.*?)</script>", src, re.S)
assert_(len(blocks) == 2, "expected 2 inline script blocks, found %d" % len(blocks))
for i, blk in enumerate(blocks):
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False) as f:
        f.write(blk)
        p = f.name
    r = subprocess.run(["node", "--check", p], capture_output=True, text=True)
    assert_(r.returncode == 0, "script block %d does not parse:\n%s" % (i, r.stderr[:400]))

# -- v1.8.0 ----------------------------------------------------------------
# The register grew from 59 capabilities to 86 and the verb counts moved with
# it. These are read off backend/vyuha/platform/capabilities.py on the
# l7-serving-workload branch, not maintained by hand, so the page and the
# engine cannot drift apart silently.
for sec in ("silicon", "inverse", "boundary"):
    assert_('id="%s"' % sec in src, "v1.8.0 section %s missing" % sec)
# Read from backend/vyuha/platform/capabilities.py on l7-serving-workload:
# 172 capabilities, 170 BUILT, 2 NOT_BUILT and both deliberate. Was 86/84/2
# at v1.9.0. The two refusals are the same two boundaries and must stay named.
assert_("172 capabilities" in src, "capability count missing or restated")
for _stale in ("59 capabilities", "86 capabilities", "84 built",
               "Eighty-four of eighty-six"):
    assert_(_stale not in src, "the superseded count %s must not ship" % _stale)
assert_("170 built" in src and "2 refused on purpose" in src,
        "the two deliberate not-builts must be stated, not rounded away")

# the ladder's bottom rung is never the headline: that is the module's own
# design note, and a later edit that promotes it breaks the argument.
assert_("upper bound, not an answer" in src, "the inverse ladder lost its caveat")

# .sil/.inv/.bnd shipped unstyled once on the other site. Every class the new
# markup uses must have a rule.
for _cls in (".sil-r{", ".inv-r{", ".bnd-c{", ".sil-o{", ".inv-o{", ".bnd-b{"):
    assert_(_cls in src, "%s has markup but no rule" % _cls)

# -- v1.9.0: the design day ------------------------------------------------
# The table the animation interpolates is engine output: thermal.derate ->
# required_count -> power.facility_kw/rack_count, at PUE 1.25 and 120 kW per
# rack, holding one throughput target. A later edit that nudges a figure to
# look better breaks the only claim the section makes.
assert_('id="designday"' in src, "the design day section is missing")
for _row in ("[30,1000,744,6]", "[42,1613,1200,10]", "[38,1266,942,8]"):
    assert_(_row in src.replace(" ", ""), "design-day row %s is not the engine's" % _row)
assert_("no curve recorded" in src,
        "the unevaluable case is the point of the chart and must be drawn")
assert_("UNEVALUABLE" in src or "unevaluated" in src,
        "the engine's refusal must be named, not implied")
for _cls in (".dd-stage{", ".dd-read{", ".dd-c{", ".dd-n{"):
    assert_(_cls in src, "%s has markup but no rule" % _cls)
assert_("#ddCv" in src, "the canvas has no rule and will render at its attribute size")

# the market residual: engine output for one illustrative market
assert_('id="market"' in src, "the market residual section is missing")
for _f in ("RESIDUAL=4900", "LIVE=9600", "RATIO=1.96", "OWED=4700"):
    assert_(_f in src.replace(" ", ""), "market figure %s is not the engine's" % _f)
assert_("no operator named" in src and "defame" in src,
        "the refusal to name an operator is the point and must stay on the page")
assert_(src.count("EXCLUDED") >= 1, "the two excluded offers carry the reasoning")
for _cls in (".mk-stage{", ".mk-x{", ".mk-r{"):
    assert_(_cls in src, "%s has markup but no rule" % _cls)
assert_("#mkCv" in src, "the market canvas has no rule")

out = HERE / ("vyuha-website-v%s.html" % VERSION)
out.write_text(src)
idx = HERE / "index.html"
idx.write_text(src)
print("ok  %s  %.1f KB  (%d ids, %d insights)" %
      (out.name, len(src) / 1024, len(ids), len(cards)))
