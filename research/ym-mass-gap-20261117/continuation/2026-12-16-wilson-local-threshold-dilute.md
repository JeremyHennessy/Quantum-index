# Exact first-band transport pays the interacting local Wilson threshold in dilute boxes

December 16 UTC · Track A C/D1 · base 7223d459ceacdf3b07e6811c96d8dabfaaa31dff. Actual compact ordered SU(2) Wilson Hamiltonian on large even tori in the known strongly electric product phase. Neither a fixed-period thermodynamic result nor a continuum proof.

**Result.** The same quasi-local vacuum dressing, with a fixed sufficiently narrow flow filter, also maps the **complete true isolated 6- and 9-descended Gauss bands** to \(P_6(K)\) and \(P_9(K)\) exactly, uniformly in volume. Thus the local \(K_{B_R}\ge9\) event from the [exact active-threshold note](2026-12-16-wilson-local-active-threshold.md) receives **no virtual leakage from the whole first physical band** in this particular dressed chart. For \(c_\pm=1\pm C_0g\), its actual Gibbs probability satisfies
\[
 p_9(g,B)\le C_R\big(e^{-9c_-B}+V e^{-12c_-B}\big)
 \quad\text{if }Ve^{-6c_-B}\le1,
 \qquad
 p_9(g,B)\ge c_R e^{-9c_+B}
 \quad\text{under the same condition}.
\]
Here \(V\) is the number of spatial sites and \(B\) is the original thermal period, large enough by a fixed constant. In particular \(Ve^{-3c_-B}\le1\) gives the improved interacting comparison-rate bracket \(c_Re^{-9c_+B}\le p_9\le C_Re^{-9c_-B}\), allowing growing boxes under explicit dilution. This pays a real source input that previously had only its bare reference rate. The extra volume factor from multiple low excitations remains unpaid outside this regime.

## 1. Why one and the same flow transports the occupied bands

For even tori large enough that a shortest length-four cycle is a unit plaquette, the physical bare Gauss eigenvalues below 9 are 0 and 6. A nontrivial link component of energy below 9 has at most five links; the Gauss degree restriction and even cubic girth force one fundamental square. Two disjoint components already cost 12. At bare 9 the fundamental hexagon exists; the half-integer kinetic grid puts the next possible level at least at \(9.5\).

Let \(H_s=K-sW\). In the [exact vacuum dressing](2026-12-15-wilson-dressed-vacuum-cooling.md), first choose the real even flow kernel \(w\) with \(\widehat w(0)=1\), supported strictly inside both the known full-link-space ground gap and \((-1/4,1/4)\). The prior quasi-local identity and form proof apply for this choice, giving \(c_-(s)K\le G_s=U_s^*(H_s-E_s)U_s\le c_+(s)K\), where \(c_\pm(s)=1\pm C_0s\) with a constant depending on the fixed filter but not \(V\). **After** choosing this filter and deriving the form bound, restrict \(C_0g\le1/100\). By min–max on the complete physical Gauss Hilbert space, every sorted relative physical level is between \(c_-(s)\) and \(c_+(s)\) times its matched bare eigenvalue, with multiplicity. For example the upper side of the full 9-descended band is at most \(9c_+(s)\), while all higher levels are at least \(9.5c_-(s)\); the margin is at least \(0.315>1/4\). The 6 and 9 bands are likewise separated from one another and from the ground. This is not an assertion about spacings **within** either band.

The generator of the already chosen \(U_s\) acts with the exact spectral inverse \(i/\omega\) on differences between either of these complete bands and its complement, because those differences are outside \(\operatorname{supp}\widehat w\). In the physical sector the derivative of the band projection is therefore exactly its commutator with \(iD_s\): for vectors on opposite sides of the contour both give the off-band matrix element of \(\partial_s H_s=-W\) divided by the corresponding signed energy difference. Both diagonal blocks vanish in the projection derivative. This is the same transport identity used for the vacuum, now with the two verified cluster-to-complement separations; see [Bachmann et al.](https://arxiv.org/abs/1102.0842) and [Nachtergaele–Sims–Young](https://arxiv.org/pdf/1810.02428). Gauge covariance of \(D_s\) makes the restriction exact, even if unphysical charge sectors have unrelated energies. Integrate from \(s=0\) to get \(U_gP_E(K)U_g^*=P_{E,\mathrm{true}}(g)\) for both \(E=6,9\). In the \(G\) chart the local threshold event is orthogonal to \(P_0+P_6\) since \(K_{B_R}\le K\) and both commute in that bare chart. This is stronger than approximate vacuum alignment or any assumption that the dressed \(G\) commutes with all of \(K\).

## 2. True Gibbs upper bound with a paid two-component term

Let \(Q=1-P_0-P_6\) in the dressed Gauss space. It commutes with \(G\); translation covariance and the form bound give
\[
 p_9(g,B)\le \frac{\operatorname{Tr}\big(Q K_{B_R}e^{-BG}\big)}{9 Z_G}
 \le \frac{C_R}{V Z_G}\operatorname{Tr}\big(Q G e^{-BG}\big).
\]
The first inequality uses the spectral projection of the local positive \(K_{B_R}\), not operator monotonicity of an exponential. For the second sum the fixed ball's translates and use \(K\le G/c_-\). Trace terms can be taken in true \(G\) eigenvectors and are absolutely bounded at positive \(B\); the exact ground gives \(Z_G\ge1\). Since \(x e^{-Bx}\le C e^{-(B-1)x}\) on \(x\ge0\), and \(Q\) removes exactly the first two sorted clusters, min–max gives
\[
 \operatorname{Tr}(QG e^{-BG})\le C\operatorname{Tr}_{K\ge9} e^{-(B-1)c_- K}.
\]

Use the positive bare Gauss polymer representation at \(B'=(B-1)c_-\) as in the [bare rate proof](2026-12-16-wilson-local-active-threshold.md#3-bare-local-probability-has-endpoint-9-not-merely-6). Let \(S\) be the sum over all nonempty labeled component weights, \(S_h\) the same restricted to component energy \(9\) or larger. Anchored sums give \(S\le CV e^{-6B'}\) and \(S_h\le CV e^{-9B'}\), without requiring independence on overlapping components. A configuration of total bare energy at least 9 contains either one heavy component or at least two nonempty components. Removing compatibility while **summing positive weights only** bounds its unnormalized trace by \((S_h+S^2/2)e^S\). Under \(V e^{-6c_-B}\le1\), \(e^S\) is bounded by a volume-independent constant; the shift by 1 in \(B\) costs only fixed factors. Substitution gives the claimed two-term upper bound. The term \(V e^{-12c_-B}\) is the cost of using the **global** two-component indicator before converting to a local event. It is not an acceptable fixed-\(B\) thermodynamic upper.

## 3. Matching comparison scale and meaning for the source

The fundamental hexagon \(\psi\) from the local threshold proof is an actual normalized bare Gauss vector in \(P_9(K)\) with \(K_{B_R}=9\), fully supported within the ball. Its rank-one projector is dominated by the local event. By exact band transport and the upper energy comparison, \(\langle\psi,e^{-BG}\psi\rangle\ge e^{-9c_+B}\). Also \(Z_G\le Z_{c_-K}\le\exp(C V e^{-6c_-B})\) by min–max and the unrestricted positive polymer sum. This establishes the lower probability bound in the dilute region; it is **not** a lower bound on the actual signed stress matrix element.

The previously proved local forward source budget now has the explicit value
\[
  C_R g^2 e^{-9c_-B}+C_R g^4 e^{-6c_-B}
\]
when \(V e^{-3c_-B}\le1\), alongside its exact momentum-average and fixed-mode interpretations. The second term from the original source remainder still allows activity at the first-band thermal rate; we have not removed it, changed the mark, or used any gap between nearby levels inside a cluster.

**Next step.** Replace the global pair term by an actual bound for nearby occupied components of the interacting dressed state at the original period, using the exact band exclusion as the low-density first-virial check. The band proof alone neither constructs local particle number nor makes the full heat trace small in general. A scalar energy form cannot justify replacing an interacting local pair probability by the product of two global densities. This result does not transfer to Maxwell or the weak-coupling continuum, close the physical inverse-\(5/2\) moment or remove hidden neutral modes. Manuscript readiness B remains unchanged.

[Independent fixture](verify-wilson-local-threshold-dilute-2026-12-16.mjs) checks 1,938 band margin, two-term endpoint and orientation assertions, including a two-level witness for the distinction between undressed and transported event. The full compact Gauss transport and heat bounds are analytic.
