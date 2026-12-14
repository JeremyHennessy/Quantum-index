# Paper I: source norms and the rare-field boundary at the original Wilson period

December 14, 2026 UTC · Track B1 · exact reviewed base e806a77da9d3fcefe2047afd4dedc8f4ef41c694. Additive theorem and internal adversarial reconstruction for the central signed-path result. The frozen manuscript is unchanged.

**Outcome.** The signed original-path cutoff on fundamental SU(2) and standard SO(3) pays any unchanged mark with a finite original-Wilson \(\mathrm L^p\) norm for a fixed sufficiently large finite \(p\), without a \(\beta\)-dependent supremum, a special exponential action envelope, or a loss in the per-hit cutoff scale. A witness-scaled Hölder step is essential. Even in fundamental SU(2), **no** such bound can hold uniformly with arbitrary marks measured in \(\mathrm L^p\) for \(1\le p<2\): a single admissible physical seam and a coherent original field give exponential amplification. These are bounds at finite lattice spacing, not a stress spectral estimate.

## 1. Setting and statement

Retain the actual nonaliasing periodic isotropic four-dimensional lattice, original period \(N\), probability Haar, full Gauss closure and singly exposed cube list \(J\) of [Paper I, Theorems I and II](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md). There is at most one partial rotation per marked vertex and step, distinct cubes are face-disjoint within their strip, and shared spatial faces across strips are charged at most twice. In this section the Wilson representation is fundamental SU(2) or standard SO(3); in both cases the group dimension is three. Let \(\ell(g)^2=v(g)=1-\operatorname{Re}\operatorname{tr}\rho(g)/\dim\rho\), let \(m=|J|\), and write \(W_h(U)=\exp(-\beta S_h(U))\) for the actual edited action density. Only the indicated temporal faces change. The original law is \(d\mu=W_0(U)dU/Z\), with \(h=1\) in \(W_0\). Define the **positive** relative density
\[
 R_J(U)=\int_{G^J}W_h(U)/W_0(U)\,dh .
\]
No renormalization of either action or projected source is made. There are constants \(q_0>1\) and \(C\) depending only on the preceding local geometry and representation such that, for \(1\le q\le q_0\), \(\beta\ge1\),
\[
 \|R_J\|_{L^q(\mu)}\le C^m\beta^{-3m/2}.                         \tag{1}
\]
For \(m=0\) the left side is identically one. In particular, for any measurable complex original-field mark \(F\in L^{p_0}(\mu)\), \(p_0=q_0/(q_0-1)\), and the same central masks or tails and kernels as in Paper I,
\[
 |{\cal I}_J(F)|\le C^m\|F\|_{L^{p_0}(\mu)}\prod_j b_j,\qquad
 b_j=\begin{cases}
       \min(1,D_j\beta^{-3/2}) & \text{finite mask},\\
       \exp[-c\,r_j\log(1+r_j/\beta)] & \text{tail of radius }r_j.
     \end{cases}                                                 \tag{2}
\]
Here \(D_j\) is the sum of squared irrep dimensions in the actual mask. The result pays the absolute sum of integrated tuples and the inclusion–exclusion approximation of identity with these factors. The norm may be strengthened to any \(L^p\) with \(p\ge p_0\), or the mark may be an indicator, whose cost is \(\mu(E)^{1/p_0}\). The source is a function of the **original** lattice fields only, not reevaluated at the cutoff rotations. The same proof can use a deterministic original-field envelope for the separately qualified lifted class with per-hit bandwidth at most a fixed multiple of \(\sqrt\beta\); it does not apply to arbitrary lifts.

## 2. Witness-scaled comparison, with no loss in the cutoff power

Put \(A_p^h=\beta v(P_p(U;h))\) and \(T=\beta\sum_j\ell(h_j)^2\). Let \(E\) be the face set altered by the list, so \(|E|\le C_E m\). At most \(L\) actual occurrences enter each face and each hit occurs in at most \(D\) such places; count occurrences, including possible inverse copies, not just distinct variables.

The bi-invariant chord and telescoping of the literal edited word give
\(\ell(P_p(U;1))\le \ell(P_p(U;h))+\sum_{\mathrm{occ}(p)}\ell(h_{j(a)})\).
Squaring with Cauchy–Schwarz over the occurrences, and using exact cancellation on the unedited faces, gives
\[
 \beta(S_0-S_h)\le\sum_{p\in E}A_p^h+2LD\,T .                      \tag{3}
\]
The literal six-face cube comparisons independently give \(\sum_p\nu_p A_p^h\ge c_w T\), where \(\nu_p\le2\) is the count of actual witness charges. These are pointwise facts on the same original and edited fields; they assume no independence between neighboring cubes or any small-field event. In both representations \(\ell\) is a scalar multiple of the norm chord and \(c_w=1/6\) is available from the six terms.

Take a fixed \(\delta>0\) with \(3\delta<1/6\), set \(a=\delta c_w/4\), and choose \(0<u_0\le\delta\) such that \(u_0(2LD+a)\le\delta c_w/2\). For \(q=1+u\) with \(0\le u\le u_0\), ordinary Hölder in the twists, **against the witness-scale reference**, gives
\[
 R_J(U)^q\le
 \left(\int e^{-aT}\,dh\right)^{q-1}
 \int \left(W_h/W_0\right)^q e^{a(q-1)T}\,dh .
\]
At \(q=1\) this is an equality. Integrating against \(\mu\) changes the second integrand to
\[
 Z^{-1}W_h\exp[u\beta(S_0-S_h)+auT]
 \ \le\ Z^{-1}
 e^{-\delta c_w T/2}
 \exp[-\textstyle\sum_p(1-\delta\nu_p-u\mathbf1_{p\in E})A_p^h].
                                                                    \tag{4}
\]
The proof spends \(\delta\nu_p\) to keep the witness damping; it does not charge that factor twice. The remaining weakening fractions are nonnegative, below \(1/6\), and their sum is \(O(m)\).

**Same original clock, even at unequal ends.** For fixed rotations, bound the \(U\) integral of the last exponential by the weaker unmarked envelope on the **same** lattice. Put each altered temporal plaquette into its positive central convolution on its original step. Put half the weakening of a spatial plaquette into each neighboring half-action, retaining distinct \(M'_{t,L/R}\). The Wilson path with Gauss integration is the trace of
\[
    (R'_{t,L})^*\Pi V_t(h)\Pi R'_{t,R},
       \qquad R'_{t,X}=K_t'{}^{1/2}M'_{t,X}.
\]
Central convolution intertwines both endpoint group actions; a fixed rotation is unitary before \(\Pi\) and contracting after it. Square-root position-space positivity is neither used nor implied. The \(2N\) Schatten factors at original period have
\(\|R'_{t,X}\|_{2N}^{2N}\) equal to the true unrotated partition with that **one copied half-action** at both ends and that temporal law at all \(N\) steps. Each formally repeated weaker law is compared with \(Z\) at original \(N\). In [fundamental SU(2)](PAPER-I-SU2-TRANSFER-NORMALIZATION-2026-12-13.md#2-an-arbitrary-batch-of-weakened-plaquettes-with-the-full-original-gauss-trace) and [standard SO(3)](PAPER-I-SO3-AFFECTED-FACE-REFEREE-2026-12-14.md#3-original-period-price-for-the-actual-face-set) the arbitrary small affected-face cost is \(\exp(C\sum_p\epsilon_p)\): one-direction positive sandwiches and cyclic Schatten Hölder, then scalar Hölder over the face-direction classes under the unchanged law. The microscopic difference between the two representation-specific trivial-mode exponents is immaterial here. A spatial face is counted in at most two copied half-factor comparisons, and a temporal face occurs in both ends of its one step. The factor \(1/2\) from each \(2N\)-norm root pays these multiplicities. In particular the integral at fixed \(h\) is at most \(Z C^m\). We have compared only positive repeated norms, never ordered an arbitrary heterogeneous cyclic product.

Both \(\int e^{-aT}dh\) and the remaining \(h\)-integral in (4) have the scale \(C^m\beta^{-3m/2}\) by local Haar volume and compactness, with its product over the rotations. These factors occur to total power \((q-1)+1=q\). Taking the \(q\)-th root proves (1) for \(q_0=1+u_0\). Using unweighted Haar Jensen instead gives only \(\beta^{-3m/(2q)}\) by that route; that loss would invalidate the advertised saturation at large window.

For (2) use [the actual shared-face Fourier bound](PAPER-I-ANALYTIC-SHIFT-AND-ATTRIBUTION-2026-12-13.md) on **unweakened** \(W_h\) at each fixed \(U\). The holomorphic continuation is of the actual trace plus inverse trace, including all rotations on shared faces in their original order. The right translation moves the inverse-representation exponential to the left; averaging independent directions and taking the normalized character reduces the estimate to the Casimir scale even for nonconjugate directions. The compact counting bound pays \(C^m\beta^{3m/2}\prod b_j\int W_h\,dh\) for the absolute central tuple sum. Neither \(F\) nor the positive witness envelope was differentiated. The preceding norm and original-field Hölder cancel the \(\beta^{3m/2}\) exactly and justify absolute summation and inversion. For the identity replacement terms use only the surviving hit set of that term. No arbitrary marked denominator is divided out.

## 3. Falsification at \(p<2\) on a genuine compact Wilson path

It is not enough to bound \(\|R_J\|_1\) or prove locality, and then assert \(L^q\) control at an arbitrary exponent. Work on the side-\(L\) four-dimensional cubic periodic lattice with \(L\) a multiple of eight, \(V=L^4\), and take a **single** fundamental SU(2) singleton cut at one end of a spatial link at one original time step. Its edit shifts the angle of exactly one specified temporal plaquette on configurations in a fixed circle subgroup. It has a genuine single-exposure cube. Let \(b\) be the unit oriented coordinate of this plaquette, and \(Q\) the real orthogonal projection onto the image of the edge-to-plaquette difference \(d_1\).

At each nonzero lattice wavevector the symbol is wedge multiplication by the nonzero difference vector, of rank three, and at zero it vanishes. Thus \(\operatorname{Tr}Q=3(V-1)\); exact period-preserving translations and coordinate permutations make all \(6V\) diagonal entries equal, so \(\alpha=\langle b,Qb\rangle=(V-1)/(2V)\). Pick a real edge field with curl \(Qb\), scale it by \(t\), and exponentiate each edge into the common circle. This gives actual compact \(U\), not a sampling of nonintegrable plaquette data. A single edit with angle \(-t\alpha\), or its inverse according to orientation, leaves all other plaquette angles unchanged. Since \(v=1-\cos\) on this subgroup and \(\|Qb\|^2=\alpha\), the exact actions give
\[
 S_0=\tfrac12 t^2\alpha+O(t^4),\quad
 S_h=\tfrac12 t^2\alpha(1-\alpha)+O(t^4).
\]
At fixed \(q>2\), choose finite \(L\) so \(q\alpha>1\). For some sufficiently small **fixed** \(t\), \((q-1)S_0-qS_h>0\). Continuity gives product neighborhoods of \(U,h\), open in the full compact configuration space, with the same strict inequality bounded below by \(c>0\). Their probability-Haar measures are strictly positive and independent of \(\beta\). Consequently
\[
 \int R_J^q\,d\mu
   =Z^{-1}\int e^{(q-1)\beta S_0(U)}
                    \left(\int e^{-\beta S_h(U)}dh\right)^q\,dU
   \ \ge c_1 e^{c\beta}.
\]
Use \(Z\le1\) and the actual neighborhood in the inner integral **before** its \(q\)-th power. Thus the trivial-color mask, whose kernel is 1, already rules out uniform (2) for arbitrary \(1<p<2\) by positive norm duality. The case \(p=1\) would imply bounds for larger \(p\) by probability-space norm monotonicity and also fails. The dual marks can be gauge invariant: the relative density is invariant after the single twist Haar integral changes variables by conjugation at its marked vertex. This is an exponential lower for a family of norm-dual probes, not a claim that every fixed probe or the physical stress is amplified. It gives neither failure nor success at the endpoint \(p=2\), and does not determine the optimal exponent for multi-hit lists.

An independent local control sets the edge field to the boundary four-edge cochain of the same face, with signs. Its curl has value 4 at that face and twenty surrounding values of magnitude 1. Erasing the selected face by the single actual edit gives the weaker explicit obstruction whenever \(q>36/16=9/4\), without a lattice projection. The full symbol improves it to any \(q>2\) with the indicated finite-volume choice.

For a distinct Gaussian check, take the centered law on the exact real 2-form space with density proportional to \(e^{-\beta\|x\|^2/2}\) and integrate the same single-face edit over real Haar. Completing one square gives \(R(x)=\sqrt{2\pi/\beta}\exp(\beta x_p^2/2)\), where \(x_p\) has variance \(\alpha/\beta\). Thus at \(q<1/\alpha\) the exact norm is \(\sqrt{2\pi/\beta}(1-q\alpha)^{-1/(2q)}\); beyond this range the Gaussian norm is infinite. At \(q=2\) its relative factor is \(V^{1/4}\). This is an endpoint failure of volume-uniformity in the massless Gaussian comparator, not an endpoint result for the compact interacting law.

## 4. Manuscript decision and limits

- This is an internal pass for a principal dependency of Paper I. State bounded unchanged marks first; for the two exact affected-face actions, support finite original-Wilson \(L^{p_0}\) and the no-go on \(p<2\). Keep the generic compact pressure bound, the fixed hard limits, twist-dependent bandwidth and site/midpoint statements separate.
- [Lassalle, Proposition 4 and proof of Theorem 1](https://www.numdam.org/article/AIF_1978__28_1_115_0.pdf#page=12) supplies the Fourier contour move, not the original interacting relative density comparison. [Faria da Veiga–O’Carroll, Theorem 4, (82)–(83)](https://arxiv.org/pdf/2205.07376#page=30) pays a different prescribed scaled plaquette generating function by Hölder and multireflection, not arbitrary \(L^p\) inputs and genuine signed central seam sums. [Draper–Gupta §3.3 (50)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS3) gives the projectors and split-site path identity, not relative-norm domination of the unchanged original path at the kinetic edit. Hölder, norm duality, the curl projection and ordinary group Fourier tools are classical. The application of the exact affected-face and relative compact cube bounds together with the saturation exponent is a **nontrivial scoped extension** in this comparison, not certified scientific priority.
- The signed normalized physical stress still needs a paid physical-unit \(L^p\) budget and a connected low-frequency estimate. Even if (2) applies to a particular finite-spacing mark, it does not compare a signed or rare *relative* expectation, bound exterior means, pay arbitrary terminal refinement, rule out common hot near-degeneracies, or produce the inverse-\(5/2\) moment. Its positive method also has appropriate compact Abelian and Gaussian analogues. The coherent and rare-field controls are retained, not excluded. No change to readiness B, no external peer review or common mass gap claim.

[Independent checks](verify-paper-i-original-lp-2026-12-14.mjs) give 69,885 nonzero Fourier modes across three tori, 25 literal compact amplification tests on the independent four-edge field, 2,048 reversed quaternion chord checks and 54 Gaussian weighted norm references. The proof, not these samples, establishes the estimates and the full noncommuting and volume-uniform guards.
