# Fixed-basis seam probabilities do not determine proper-color deletion

December 9 UTC · Track B, theorem-level primary literature audit plus a gauge-invariant information counterexample. A seamed expectation can measure the desired projector if the operator and the location are chosen correctly. But even the **complete** site-singlet probability distribution in a single fixed basis, all individual link labels, and the uncompressed transfer spectrum at **every** period do not determine a different proper-color cutoff's effect on the low physical band. The counterexample is on an actual SU(2) spin-network subspace with abstract positive transfers, not on the Wilson transfer itself. A second exact control separates the site seam from the kinetic midpoint even for a projector commuting with the kinetic operator.

## 1. What the closest precedents establish

| Claim | Primary text and exact locus | Substantive comparison |
|---|---|---|
| Positive Wilson split and single-insertion trace | [Draper–Gupta §3.1–3.2, (38)–(42)](https://arxiv.org/html/2610.23681v1#S3.SS1) | Spatial half-action on both sides of the temporal kernel and the finite periodic single-observable trace are established; their long temporal limit in (42) measures the top eigenstate. Neither the split nor measuring a representation projector is new. Do not conflate their anisotropic SU(3) numerical extrapolation with our finite isotropic SU(2) estimates. |
| Fixed-intertwiner seam and recoupled readout | [Draper–Gupta §3.3, (49)–(54), in particular (51)–(53)](https://arxiv.org/html/2610.23681v1#S3.SS3) | These are exact rank-one singlet multiplicity projectors per incident-link label tuple (with other endpoint indices summed). In a basis adapted to any one proper-subset fusion, summing the terms with low partial color gives its site-seam expectation, by the same operator kernel. That measurement is a direct application of the established projector construction. A fixed table of diagonal probabilities is not data in every adapted basis. |
| Energy-aware selection of Gauss singlets | [Balaji et al. §2.2](https://arxiv.org/html/2509.25865v3#S2.SS2) | The site-energy cutoff uses the sum of the incident single-link Casimirs in a Kogut–Susskind reduced electric basis. That sum is constant in our fixed-label counterexample, while the cross-cut decision changes maximally. Our operator is not another expression for their cutoff. |
| Periodic dissemination | [Biskup–Chayes–Starr Theorem 2.4, (2.23), p. 619](https://www.math.ucla.edu/~lchayes/lchayes_website_folder/new_publications_folder/bcs_quantum.pdf#page=9) | Positivity relative to all block reflections plus disjoint commuting spatial operator insertions yields a bound by fully disseminated operators. This strategy is classical. Their theorem neither identifies our Wilson kinetic cut nor yields by itself the complete interacting cut-specific bad-set estimate, band norm and time-ordered signed-window budget. |
| Manuscript Theorem 2 | [Frozen statement and proof](MANUSCRIPT.md#2-compact-wilson-soft-proper-subset-deletion) | The candidate extension is a **quantitative** bound on deletion of specified low partial color at genuine isotropic Wilson midpoint, on the whole true low transfer band and original-period signed traces. Neither the seam operator, Gauss coupling, nor ordinary compression algebra should be advertised as new. The difference below is substantive; overall originality is not yet certified. |

The familiar single-cut CG multiplicities and [classical noncrossing basis](https://www.math.umd.edu/~millson/papers/hmsvfinalversion.pdf#page=11) still do not settle the quantitative common-kernel theorem: that separate comparison concerns several noncommuting cuts at once and does not follow from the one-cut seam either.

## 2. Exact same-spectrum obstruction on physical gauge singlets

Use six equal SU(2) carriers \(V_n\) of dimension \(d=n+1\), at one cubic vertex. On the subspace with carriers \(56\) in the singlet, the other four must form a singlet. A real orthonormal CG basis \(e_k\), \(k=0,\ldots,n\), couples \(12\) and \(34\) each to spin \(k\) (highest weight \(2k\)), then to spin zero. Complete to a real CG basis on the entire six-carrier singlet space, taking the other allowed \(56\) sectors orthogonal to this subspace.

Let \(v=S_{13}S_{24}S_{56}\) be the normalized product of pair singlets. Independently of any 6j formula, the reduced density of \(S_{13}S_{24}\) on carriers \(12\) is \(I/d^2\): each SU(2) singlet gives its one-carrier maximally mixed marginal. The \(2k\) irrep of \(12\) has dimension \(2k+1\) and no multiplicity there. Consequently \(|\langle e_k,v\rangle|^2=(2k+1)/d^2\). Rephase the real \(e_k\) to take these overlaps nonnegative. The projection \(P\) of \(13\) to the **zero** partial color restricts to \(|v\rangle\langle v|\) on the \(56=0\) subspace: if both pairs \(13\) and \(56\) are singlets, \(24\) must also be a singlet.

For every \(d\) a positive multiple of four choose \(\epsilon_k=+1\) on the first and last quarters of indices, \(-1\) on the middle half. Since \(2k+1+2(d-1-k)+1=2d\), exactly half of the reflected pairs have each sign and \(\sum_k\epsilon_k(2k+1)=0\). Thus \(w=\sum_k\epsilon_k\langle e_k,v\rangle e_k\) is a **real** normalized vector orthogonal to \(v\), with precisely the same probabilities for every \(e_k\) and every full chosen-basis outcome, including outside the \(56=0\) sector. Yet \(Pv=v\), \(Pw=0\).

To realize the labels in the genuine gauge Hilbert space, assign \(V_n\) to three disjoint return routes pairing the six outward neighbors **geometrically** (these geometrical pairings need not equal the CG fusion pairings). Use \(+x\to +x+y\to +y\), \(-x\to -x-y\to -y\), and \(+z\to +z-y\to +z-2y\to -2y\to -z-2y\to -z-y\to -z\) in lattice units, each completed via the common center. A spatial torus with lengths at least seven avoids identifications, and the routes share no other site. Put the trivial irrep on every unused link. At each other route vertex the two nontrivial incident carriers admit a unique invariant, using the dual carrier on reversal; all other vertex intertwiners are fixed. Peter–Weyl orthogonality with normalized edge matrices identifies the central invariant space isometrically with the corresponding physical fixed-spin sector. This is the standard [spin-network embedding](https://arxiv.org/abs/gr-qc/9411007); the lattice example supplies the exact sector and preserves the local \(P\).

On that finite physical sector of dimension \(D\) set
\[
 A_+=\lambda I+(1-\lambda)|v\rangle\langle v|,\qquad A_-=\lambda I+(1-\lambda)|w\rangle\langle w|,\quad 0<\lambda<1.
\]
These abstract positive contractions have identical eigenvalues \(1,\lambda,\ldots,\lambda\). For **every** integer \(N\ge1\), \(A_\pm^N=\lambda^N I+(1-\lambda^N)|v\text{ or }w\rangle\langle v\text{ or }w|\). Hence all normalized probabilities in the same fixed site-singlet basis, all individual link probabilities, and \(Z_N=1+(D-1)\lambda^N\) agree exactly. Other sites' singlets are fixed. But their normalized cross-cut \(P\) expectation differs by \((1-\lambda^N)/Z_N\). For \(e^{-u}>\lambda\), the band action \(\|P\Pi_u\|\) is exactly \(1\) versus \(0\). Deleting \(P\) gives \(Q A_+ Q|_{\operatorname{Ran}Q}=\lambda I\), whereas \(Q A_- Q\) on that range retains top eigenvalue \(1\). This holds regardless of the original-lattice Euclidean period length. It does not construct two Wilson actions with the same data, or contradict Wilson-specific dynamics. It proves a nonimplication from one-basis abundance data plus spectra alone, even strengthened to exactly known data for all periods.

For a quantitative diagnostic with diagonal probabilities \(p_k\) in this \(56=0\) sector, the sharp bounds from that information alone are
\[
 \left(\max(0,\,2\max_k t_k-\textstyle\sum_k t_k)\right)^2
 \ \le \operatorname{Tr}(\rho\,|v\rangle\langle v|)\le\
 \left(\textstyle\sum_k t_k\right)^2,\qquad
 t_k=|\langle e_k,v\rangle|\sqrt{p_k}.
\]
Represent the positive \(\rho\) as a Gram matrix: the expectation is the squared length of a vector sum with individual norms \(t_k\). The upper bound aligns them; the reverse triangle inequality gives the lower, achieved by opposing the longest segment or closing a polygon in a plane when none dominates. This also constructs real positive densities of rank at most two attaining the bounds. The obstruction above attains both endpoints with real rank one for its chosen infinite family. If measurements explicitly use the \(13\)-adapted basis or off-diagonal polarization, the missing one-time expectation is accessible; neither this result nor the primary source says it is unmeasurable.

## 3. A site seam is not a kinetic-midpoint seam

Restrict to the physical gauge subspace. Let \(M\) be the original half spatial action and \(C\) the kinetic operator, so \(R=C^{1/2}M,\ T=R^*R\). Write the normalized polar partner \(A=RR^*/\Lambda,\ \Lambda=\|T\|\). For a gauge-invariant projection \(P\) commuting with \(C\) (as the recoupled proper-subset color projectors do),
\[
 \frac{\operatorname{Tr}(P A^N)}{\operatorname{Tr}(A^N)}
 =\frac{\operatorname{Tr}[(M C P M)T^{N-1}]}{\operatorname{Tr}(T^N)}.
\]
Indeed cyclicity writes \(R^*PR\) in the marked step and \(P\) commutes with \(C^{1/2}\). The kinetic factor \(C\) is replaced by \(CP\) in **one link in time**. The site-seam expectation \(\operatorname{Tr}(P T^N)/\operatorname{Tr}(T^N)\) corresponds to a site insertion between its two spatial half weights as in (52), with adjacent ordinary kinetic factors; commute with \(C\) alone does not change the site expression into the midpoint one. This is an observable distinction, not a normalization discrepancy.

Exact two-dimensional control: \(C=\operatorname{diag}(1,1/4)\), \(M=\begin{pmatrix}2&1\\1&2\end{pmatrix}\), \(P=\operatorname{diag}(1,0)\). The common trace at \(N=1\) is \(25/4\); the site value is \(17/25\), the midpoint value \(20/25\). For each \(N>0\) the matrices \(T^N\) and \((RR^*)^N\) equal the same scalar linear polynomial in their respective arguments (interpolate at the two unequal positive eigenvalues). The coefficient of the linear term is strictly positive, so the distinction survives **every** positive period, including even allowed periods of an otherwise compatible abstract example. The calculation does not assert an actual Wilson mass difference.

## 4. Why a directly measured midpoint expectation is still not the signed theorem

Even if the correct same-period midpoint expectation were given, in the commuting control \(P A=A P\) one has exactly
\[
 \frac{\|P A^\ell\|_{S_{N/\ell}}}{Z_N^{\ell/N}}
 =\left(\frac{\operatorname{Tr}(P A^N)}{Z_N}\right)^{\ell/N}.
\]
An estimate solely of order \(\exp(-cm)\) for one marked thermal expectation cannot generally yield the same order for a short \(\ell\)-step blank factor uniformly in \(N\). The frozen proof uses a **repeated marked midpoint rare-cost** estimate to avoid this dilution, then independent signed-window endpoint clearance and full-period Hölder budgets. Those additional hypotheses must remain part of any comparative theorem. Unmarked period data also do not establish signed correlations with the physically normalized source. This is not a claim that every direct measurement is uninformative or that an extensive gapped physical phase must have small global heat trace.

Classification: the seam formula, one-basis projectors, single-cut adaptation and group recoupling are established or direct consequences. The work's coupled low-color Wilson band/period estimate is a nontrivial quantitative extension of the comparisons checked here, **priority unresolved**. The dimension/common-kernel priority and the rank-increment audit have separate dependencies. No change to frozen manuscript, readiness B, physical spectral targets, or authorization to contact or publish.

[Exact executable fixture](verify-site-seam-vs-midpoint.mjs): 64 carrier dimensions divisible by four, 1,431,040 reference marginal entries, 28 projector algebra identities, 126 exact same-period matrix checks in seven dimensions, and 320 endpoint-vs-midpoint assertions through period 160. Internal reconstruction and exact checks only; not a separate referee or proof of originality.
