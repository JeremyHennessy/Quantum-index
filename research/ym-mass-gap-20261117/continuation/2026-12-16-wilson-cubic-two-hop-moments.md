# Exact two-hop coherent spreading in the cubic Wilson \(E=48\) shell

December 16 UTC · Track A C/D1 · base f9a7172aae616b74cf3f746f34c6021111dd602b. Actual compact SU(2) Wilson electric-shell compression, tori \(L\ge5\), unnormalized fundamental face-trace units.

Let \(u\) be one elementary square carrying highest weight 4 on each of its four links and vacuum elsewhere. In the whole Gauss-invariant electric shell let \(R=P_{48}(K) W P_{48}(K)\). This is the first-order physical magnetic operator, **not** the Hamiltonian at fixed interaction or the signed stress observable. Its normalized spectral measure at \(u\), denoted \(\nu_u\), satisfies
\[
 \langle u,R^2u\rangle=\frac{24}{5},\qquad
 \langle u,R^4u\rangle=\frac{1312}{25},\qquad
 \nu_u\bigl(\{|\lambda|\ge\sqrt{12/5}\}\bigr)\ge\frac{9}{82}.
\]
These constants are independent of volume. The isolated open dimer would put all this seed's weight at \(|\lambda|=\sqrt{2/5}\). It does not approximate even the supported first-order spectral distribution of this actual ambient seed. This result upgrades the [one-step leakage test](2026-12-16-wilson-dimer-exterior-leakage.md) by resolving all true two-hop output states and their coherent interference.

## 1. Exact reachable configurations through two hops

The one-face spin action is the standard compact [Wilson recoupling](https://arxiv.org/abs/hep-lat/9911019). If every affected highest weight is \(t_i\), the allowed face changes are \(s_i=\pm1\) with no negative output; equal electric energy reads \(2+\sum_i s_i(t_i+1)=0\). In the seed \(u\), an exterior face touches at most one of the four occupied links. There are 12 such neighboring faces, three per seed edge. The only resonance is to lower the touched link \(4\to3\) while bringing the other three links from 0 to 1. Its squared norm is \(2/5\) by the exact one-edge Haar/CG calculation, even when endpoint colors are entangled. All 12 outputs are orthogonal by their distinct link center flips. The seed face itself is not resonant (four equal 4s), and the entirely vacuum faces change energy by 6.

Fix one first-hop face \(p\), with newly occupied detour edges forming its three other sides. Another face \(q\) different from the seed face and \(p\) shares at most one edge with each of those two faces. If it touches both a detour edge and a remaining original weight-4 link, the labels on \(q\) are \(4,1,0,0\); no allowed signs give zero energy change. If it touches the weight-3 shared seed edge, it cannot touch any detour edge (that would share two edges with \(p\)); it is not resonant. A face touching only a detour link or no occupied link is not resonant either. Thus, except for reversing the first hop, the only second hops are exterior faces touching a *different* weight-4 seed edge, disjoint in links from \(p\).

For completeness, the seed face now has labels \(3,4,4,4\), on which no signs give zero. The first-hop face \(p\) itself has labels \(3,1,1,1\); the two degree-two intermediate detour vertices force all three detour labels to agree after the return step by Gauss invariance. The only resonance consistent with that is to lower all three to zero and raise the weight-3 link back to 4, returning to the unique original square intertwiner. This uses the entire Gauss electric projection; it does not remove alternatives merely because an intertwiner basis was not listed.

## 2. Coherent return and double detour

The return through a single face contributes \(2/5\) to the \(u\)-component of \(R^2u\), by self-adjointness and the one-face norm. The 12 returns therefore add, not average, to \(24/5\). For any link-disjoint unordered pair of exterior faces on distinct original edges, the two ordered paths give **the identical vector**. In fact after projecting each move to the designated link representations it acts only on its own link tensor factors; the other move neither changes those representations nor its energy step. The projectors commute with Gauss rotations, so equality in the full link tensor space is equality after imposing Gauss. The two projected moves each have squared norm factor \(2/5\) for every allowed state on the other links. The composed vector has squared norm \(4/25\); adding both copies produces \(16/25\). There is no positivity assumption for paths on overlapping faces.

There are \(18\) disjoint face pairs from opposite seed edges (two edge pairs, nine choices each). For each of the four adjacent edge pairs, exactly two of the nine choices overlap in an edge: the two transverse extensions to the same side of the plane share the vertical edge at their common vertex. The other seven choices are link-disjoint. Thus there are \(18+28=46\) double detours. Distinct unordered pairs have distinct parity flips. Otherwise the symmetric difference of two, three, or four distinct elementary boundaries would vanish; any one face in such a set has four edges and shares at most one with each of the at most three others, so at least one edge cannot cancel. Every pair is also distinct in parity from the original return. This proves orthogonality **after** combining the two path orders and gives
\[
 \|R^2u\|^2=(24/5)^2+46(16/25)=1312/25 .
\]
An independent/no-cross-term multiplication would incorrectly give half of each double-detour contribution.

## 3. What this controls, and what it does not

For \(X=\lambda^2\), Cauchy–Schwarz gives \(\mathbb P(X\ge\tfrac12\mathbb E X)\ge (\mathbb E X)^2/(4\mathbb E X^2)=9/82\). No total-energy cutoff, whole-volume partition, or numerical diagonalization is used for this bound. The analytic count shows spreading to 46 separate double detours in two resonant steps and certifies wider first-order support; it does not classify the entire orbit under indefinitely many steps. The separate exploratory labels-only reachability search was stopped at a 100,000-state cap. It over-approximated positive transitions by necessary admissibility alone and establishes neither that many true states nor closure.

This result does not pay the low-frequency signed-source target. Within any exactly selected bare shell, the leading rest source still diagonalizes with \(R\). The relevant next test is the source-vector spectral measure after **virtual-source insertion**, not a higher unsourced moment of \(R\). The true stress response is quadratic in a complete physical source between eigenstates of the full transfer. Neither this carrier measure nor a thermal weighting on bare eigenvalues substitutes for those physical pairs. The Maxwell, hidden low states, log-soft and retained-exterior controls remain open as appropriate; no inverse-5/2 value or mass threshold follows. Readiness B and frozen manuscript unchanged.

[Fixture](verify-wilson-cubic-two-hop-moments-2026-12-16.mjs) independently enumerates all spin changes on adjoining faces and verifies the necessary vertex test and exact shell at each listed hop. It reproduces 12 first hops and 47 distinct two-hop outputs (including the common return), and checks the reversed orders and exact moment arithmetic (432 assertions). Nonvanishing and equality of the two-order amplitudes come from the analytic Haar/CG calculation, not the admissibility enumeration.
