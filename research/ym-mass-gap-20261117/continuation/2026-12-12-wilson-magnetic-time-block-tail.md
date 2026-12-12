# An original-period exponential tail for a local magnetic time block

December 12, 2026 UTC · Track A D1/C · exact base 3b37271ae78f9448c1e61dcda6aea90bb2652913 · research only.

**Result.** In the actual time-refined periodic SU(2) Wilson Gibbs path define \(b=\sqrt{\kappa\gamma}\ge2\), \(t_*=\sqrt{\kappa/\gamma}\), and assume \(B\ge2t_*\). On spatial cubic tori of side \(L=4\cdot 2^k,\ k\ge1\), fix one ordinary spatial plaquette p and the time block \(t_c=B/M\in[t_*,2t_*)\) where \(M=2^{\lfloor\log_2(B/t_*)\rfloor}\). Then the original path, with no changed denominator or deleted common thermal energy, satisfies
\[
 \mathbb E_B\exp\left(\frac12 X_{p,t_c}\right)
 \le \exp\{C(1+\log(b)/L)\},\qquad
 X_{p,t_c}=\frac b{t_c}\int_0^{t_c} (1-w_p(U_s))\,ds .
 \tag{1}
\]
At fixed physical volume or larger with \(\log b/L\) bounded this gives exponentially small large-action occupation and all fixed moments for the average across one natural microscopic time block, including fourth moments. This is **not** a bound on a fixed-time plaquette, the complete signed normalized stress or its retained physical propagation.

## 1. Disseminate a genuinely local mark in the original law

Use the actual anisotropic four-dimensional compact Wilson probability with temporal coefficient \(\kappa/a\), spatial coefficient \(a\gamma\), and the plaquette price \(h_p=1-w_p\ge0\) on spatial faces. The temporal link action can be written using the same plaquette price; its original scalar kernel normalizations cancel in ratios. Keep period \(B=N a\) exact, with \(N=Mm\), \(m\ge2\). Tiles have side four in each spatial coordinate and m steps in time. By spatial translation select an xy plaquette whose lower x,y,z coordinate offsets within its tile are all one. The reflection argument works after relabeling any spatial orientation. Place the time mark strictly inside its block:
\[
 G=\exp\left(\frac12\,\frac b m\sum_{j=1}^{m-1}h_{p,j}\right).
\]
The plaquette's vertices are interior to every spatial boundary; omitting a temporal endpoint makes copies unambiguously disjoint, even under the common-plane convention. The mark does not constrain the boundary gauge links.

Site-plane reflection positivity holds directly on the **unfixed** finite Wilson link measure in each of the four directions. Cut the torus at opposite planes of vertices. Every plaquette belongs to one closed half or to a cutting plane (nearest-neighbor faces have normal width at most one lattice step). Condition on the links lying in the two shared planes. The remaining link variables and action separate into two equal mirrored positive weights, with Haar products and all boundary-only plaquettes in the common positive measure. Reflection fixes the in-plane links, taking inverse for the appropriately reoriented normal links off the boundary. Reflection invariance of the action uses the real trace; its coefficient can depend on spatial versus temporal orientation without spoiling any single-axis reflection. Thus \(\langle F\vartheta F\rangle_B\ge0\), and Schwarz gives \(\langle G\rangle_B\le\langle G\vartheta G\rangle_B^{1/2}\) for real G supported in one half. No independence after removing the conditioning or after transferring to another ensemble is claimed.

In each coordinate the number of cells is a power of two. Starting with one layer of occupied cells in that coordinate, reflect the product of marks about the left boundary of the occupied interval (and the opposite plane). The interval fits within one closed half as long as its length is at most half the full coordinate. This doubles it into a disjoint adjacent interval, with exponent 1/2. Iterate to fill that direction and repeat through the other directions. This is the necessary elementary site-plane version of the [chessboard bound](https://www.math.caltech.edu/SimonPapers/93.pdf). At the end,
\[
 \mathbb E_{B,a}G
 \le\left(\mathbb E_{B,a}\prod_{\text{tiles }\nu} G_\nu\right)^{1/Q},
 \qquad Q=M(L/4)^3 .
 \tag{2}
\]
The orientations and positions in reflected copies may differ by reflection, but each \(h_{p,j}\ge0\) remains a genuine native plaquette action. There is at most one copy of each marked spacetime face. The normalized law and exact integer period were kept throughout. This proof needs no link-plane character positivity beyond the displayed site split and no source-mark sign assumption outside the positive G used here.

## 2. Pay the dispersed mark with pressure, then take the physical time limit

The dispersed exponent is bounded pointwise by \((a\gamma/2)\sum_{j,p}h_{p,j}\), because \(b/m=a b/t_c\le a\gamma\) and faces do not duplicate. Hence the right side of (2) is at most
\[
 \left(Z_{B,a}(\gamma/2)/Z_{B,a}(\gamma)\right)^{1/Q}.
 \tag{3}
\]
Here \(Z_{B,a}(\lambda)\) uses spatial weights \(\exp(-a\lambda S)\) including the displayed scalar shifts and unchanged normalized temporal kernels. It is only an upper bound; the tested mark and all probabilities on the left refer to the original \(\gamma\) layer. No analogous step is asserted for a signed change.

Take \(m\to\infty\) first at fixed spatial volume and parameters, preserving B, M and \(t_c\). The standard positive time-transfer limit of the [actual Wilson guard and physical trace](2026-12-12-wilson-electric-guard-light-front.md), for any fixed bounded smooth spatial potential, gives \(Z_{B,a}(\lambda)\to\operatorname{Tr}_{\rm Gauss}e^{-B(D+\lambda S)}\). To identify the left explicitly, its change for j inside the block is the bounded gauge-invariant potential \(-b h_p/(2t_c)\) within that block only. In transfer form the numerator converges to \(\operatorname{Tr}_{\rm Gauss}[e^{-(B-t_c)H^+}e^{-t_c(H^+-b h_p/(2t_c))}]\). Each long piece converges in trace norm by the same fixed-graph norm-resolvent/heat-tail comparison; moving the two bounded interface half marks contributes \(O(a)\) in operator norm at fixed graph. The Feynman–Kac identification for the compact link heat kernel with the final Gauss integration gives exactly \(\mathbb E_B e^{X_{p,t_c}/2}\), without treating \(S\) as commuting with H. For the Gaussian-semigroup and bounded-potential construction one may use the ordinary [Feynman–Kac trace formula](https://doi.org/10.1090/surv/086), here in finite-dimensional compact configuration space with a bounded multiplicative mark. Equivalently the piecewise physical trace ratio defines the bounded-potential Laplace transform.

Use the [Gauss-projected pressure estimate and ground trial](2026-12-12-wilson-gauss-magnetic-mean.md) in the two quantum traces of (3). At \(\gamma/2\) the guard is \(t'_*=\sqrt2 t_*\) and the scale \(b'=b/\sqrt2\ge1\). Since \(B\ge2t_*>t'_*\) and the shifted Hamiltonian is positive, \(\log Z_H^{\gamma/2}(B)\le \log Z_H^{\gamma/2}(t'_*)\le C L^3(1+\log b/L)\). The actual original denominator has \(\log Z_H^\gamma(B)\ge -C (B/t_*) L^3(1+\log b/L)\). Thus the log ratio divided by Q is at most
\[
 C\,4^3\frac{1+B/t_*}{M}(1+\log b/L)\le C'(1+\log b/L);
\]
\(B/(M t_*)<2\) and \(M\ge2\). This proves (1). Both original spatial-volume and temporal-tiling factors are essential. A homogeneous partition comparison at just one fixed spatial time gives no such local bound via this argument.

## 3. Exact scope and falsification

Markov gives \(\Pr_B(X_{p,t_c}\ge R)\le \exp(C(1+\log b/L)-R/2)\). Every fixed power, in particular the fourth moment with an exponential rare-field debit at a smaller rate, follows. For \(v=\ell/t_*\), the original positive magnetic cell average \(\ell\gamma\,t_c^{-1}\int h_p\,ds=vX_{p,t_c}\). On bounded-speed weak-coupling refinements with \(\log b/L\) bounded, these are uniform after the time limit. The estimate does not use any power-scale shrinking **spatial** growth optimization.

It controls duration-weighted occupation, not a spike of vanishing duration at a time endpoint. Jensen's inequality points from the average's exponential to the average of exponential one-time marks, not in the reverse direction. Applying (2) to a single-time value at strength b would disseminate **kicks**, not the bounded bulk perturbation in (3); replacing them by uniform action requires another theorem. There is also no estimate for a source with an unbounded or narrowing time weight, for correlations of exterior-conditioned means, or for smearing the fully normalized physical stress through arbitrary refinement. A massless transverse Maxwell comparator can also have local quadratic Gaussian time-block exponential moments. Log-soft spectra, coherent neutral transmission and hidden low-energy support are not excluded. No inverse-5/2 moment or spectral threshold follows.

[Reproducible structural checks](verify-wilson-magnetic-time-block-tail.mjs): 12 exact period choices, 192 strict-interior tilings, 1,538 dyadic duplications and 36 through-site reflection plus 24 normalized dissemination checks in an independently enumerated finite-spin control. The toy checks validate inequality geometry only; the physical estimates come from the exact Wilson site factorization, continuum transfer and Gauss pressure bounds above.
