# Exact mixed-cut rank at n=40 in the S6-trivial sector

2026-12-06 UTC · Track B · base `fddd32a5bdd00d88f3ad5c56f2122d3a69226231`. Use all 15 pair cuts and 10 unordered triple cuts, at the inclusive cutoff (K=⌊n/4⌋), and take the permutation-fixed sector only.

| n | K | Ambient | Pair domain | Triple domain | Known matching kernel | Pair rank | Mixed rank | Surviving |
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| 32 | 8 | 54 | 33 | 6 | 5 | 28 | 34 | 20 |
| 40 | 10 | 91 | 41 | 7 | 5 | 36 | 43 | 48 |

The grade-32 line reproduces the [earlier dense certificate](TRIVIAL-MIXED-CUT-RANK-N32-2026-12-06.md); the grade-40 line is new. The rank in the full invariant space is not measured here. The critical grade n=64 did not complete in this window; its independently reproduced ceilings 130 and 152 are not rank certificates.

## Exact rank certificate

For highest vectors v and u of weights a and b and r between zero and min(a,b), use the tensor highest vector with terms c_i F^i(v) F^(r-i)(u) after symmetric multiplication. With ordinary powers of the lowering operator F and c_0=1, the recurrence is

`c_(i+1)=-c_i (r-i)(b-r+i+1)/[(i+1)(a-i)]`.

It follows by cancelling adjacent terms using `E F^i v=i(a-i+1) F^(i-1)v`. Equivariant multiplication constructs degrees two, three and four from degree partitions 1+1, 2+1 and 2+2. Equal-weight factors of degree one or two have highest multiplicity one; swapping identical factors gives parity (-1)^r, so their odd products vanish. Exact multiset dimensions and the application of E verify the generated highest spaces. Every denominator at these grades is a unit at 65521, including each nonzero modular pivot used for basis changes. Each constructed vector lifts over the local ring, and modular independence plus the characteristic-zero multiset count justifies pruning at the known multiplicity.

The image of a marked cut after S6 averaging is computed by commutative polynomial multiplication after coupling the two weight-k factors to the singlet. Their cup has c_i=(-1)^i. The certificate may discard all final monomial coefficients except those with at least one exponent zero. A nonzero minor after this coordinate projection is already a lower bound on the unprojected rank. A separate unprojected calculation also returned 36 and 43 at n=40.

Exact independent upper counts: the cut domains have dimensions `sum m_2(k)m_4(k)` and `sum m_3(k)(m_3(k)+1)/2`, where m_d(k) is the difference of multiset weight counts at k and k+2. For the [reviewed matching module](FULL-MATCHING-ISOTYPE-REFEREE-2026-12-03.md), admissible sorted even pair-spin triples contribute their number of distinct active labels minus one when positive. Here `n>=6 floor(K/2)+2`. Both computed ranks meet the respective ceilings, so matching relations exhaust the kernel in this isotype at these grades. The ambient count, but not the cut-image rank, also follows from the classical binary sextic invariant degrees [Cléry, Faber and van der Geer, §3](https://link.springer.com/article/10.1007/s00208-016-1510-2).

A separate internal referee checked the recurrence and local-ring lifting and independently reproduced the upper counts. [Exact arithmetic fixture](verify-trivial-mixed-cut-rank-n40.mjs). This does not settle the growing-cutoff rank, originality, or the physical energies of the surviving states. The next mathematical test is to bound the excess kernel on a growing progression or construct an extra family. The frozen manuscript and readiness B are unchanged.
