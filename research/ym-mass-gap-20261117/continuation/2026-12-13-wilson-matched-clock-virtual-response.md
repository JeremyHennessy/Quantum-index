# Exact first-order clock matching does not remove the virtual magnetic soft line

2026-12-13 UTC · Track A C/D1 · exact base a63f8c4eb8a8a75f76d6e5beecffc109cbc8e3e9 · controlled original compact Wilson comparator, not the homogeneous continuum source.

**Result.** In the actual spatially periodic compact \(SU(2)\) Wilson transfer on a fixed cubic graph, calibrate the x-directed temporal coupling along the magnetic ray so the fundamental kinetic multiplier is **exactly linear after taking its log**. The matched scalar action derivative then agrees exactly with the full first-order cluster splitting, rather than merely agreeing to leading order in coupling. Nevertheless virtual magnetic transitions give a nonzero interband signal one order later. On two small positive physical-frequency bands at fixed original physical period, the matched derivative's squared weight is of order \(\omega^2\); every strict-positive inverse-frequency moment of order \(p>2\) diverges, although every fixed nonnegative forward moment of the guarded action derivative is uniformly bounded. This is an actual source-weighted failure of first-order matching, including the thermal weights at both hot endpoints. It does not settle the required native isotropic stress response.

This asks a different question from path screening. In the [previous linear action-derivative control](2026-12-10-wilson-magnetic-derivative-low-band.md) a mismatched uniform source gave order-one interband weight; the nominally aligned ray was only known to suppress the leading signal with an \(O(\beta^{-1})\) upper on its interband matrix. Here the fundamental log clock is made exact, removing its bare kinetic second-derivative mismatch; the surviving coefficient is computed from the actual complementary Wilson states. The [isotropic three-square hot band](2026-12-12-isotropic-wilson-three-square-scalar-hot-band.md) is instead a spatial open strip at small common coupling, with a different thermal price and leading signed cancellation.

## 1. Complete Gauss transfer and exactly matched coordinate

Use the full compact Gauss subspace on a spatial period-seven cubic lattice, as in the [physical-clock benchmark](2026-12-10-wilson-hamiltonian-clock-detuning.md). Let \(\beta\to\infty\), \(a=\beta^{-1}\) be the time spacing, \(Na\to B>0\), and evaluate at \(\epsilon_\beta=\beta^{-20}\). This strong suppression of the magnetic coupling is part of the comparator. There is no spatial refinement. Put \(r_j(x)=I_{j+1}(x)/I_1(x)\) for highest-weight label \(j\) and \(c_j=j(j+2)\). Define \(x(\epsilon)\) by
\[
 \log r_1(x(\epsilon))=\log r_1(\beta)+\tfrac32\epsilon,\qquad x(0)=\beta .
 \tag{1}
\]
Only x-directed temporal links use \(x(\epsilon)\), others use \(\beta\). Let \(V=\sum_{p\ {\rm spatial}} W_p\), \(W_p=\operatorname{ReTr}(U_p)/2\), and take the actual positive compact transfer \(T_\epsilon=e^{\epsilon V/2}K_\epsilon e^{\epsilon V/2}\), using the ordinary [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349). \(K_\epsilon\) is the full gauge-projected product of normalized temporal convolution operators. Each spatial face has the same real coefficient \(\epsilon\) and is retained. Scalar Haar normalizers for kinetic weights add multiples of \(T_\epsilon\) to its action derivative and thus no unequal-energy weight. Likewise differentiating the vacuum normalization only adds an operator diagonal in the energy basis. Use \(A_\epsilon=T_\epsilon/\|T_\epsilon\|\) and \(J_\epsilon=T_\epsilon'/\|T_\epsilon\|\) for the mark. The latter is a literal uniform magnetic plus x-directed electric action derivative on this ray, in time density units \(a^{-1}\partial_b\) when \(\epsilon=ab\) at fixed \(a\).

Let \(k=r_1(\beta)^8\) and \(P\) be the entire eight-fundamental kinetic cluster. Other kinetic eigenvalues are at distance \(\gtrsim\beta^{-3}\) as proved in the cited benchmark: the first two expansions depend only on total Casimir, and at total 24 the four possible nonzero label multisets have distinct third coefficients. A label at least 5 is separated below \(k\) already at order \(\beta^{-1}\). None of these labels is identified with interacting physical energies. By (1) the exact kinetic action on \(P\), for *all* \(\epsilon\) near zero, is
\[
 PK_\epsilon P=k\,e^{\epsilon D},\qquad
 D=\tfrac32 \#\{\text{x-directed fundamental links}\}\ \text{on }P.
\]
In particular the actual first-order splitting is \(kS\), \(S=D+PVP\), with no finite-\(\beta\) error.

For quantitative perturbation, (1) is real and holomorphic near zero: \((\log r_1)'(\beta)=\frac32\beta^{-2}+O(\beta^{-3})\) and the second derivative on a fixed small complex increment disc is \(O(\beta^{-3})\), from the [Bessel asymptotic](https://dlmf.nist.gov/10.40.E1) or the compact Haar Laplace moments and differentiation. Invert by a contraction on \(|x-\beta|=O(\beta^2|\epsilon|)\), for \(|\epsilon|\le c\beta^{-4}\). The one-link kernel derivative with respect to its coupling has \(L^1\) norm \(O(1/\beta)\) uniformly on this disc: subtract the scalar mean in the derivative, use \(W-1\) and \(\mathbb E_\beta(1-W)=O(\beta^{-1})\); the complex tilt over this increment changes the normalizer by a uniformly bounded nonzero factor. Hence \(\|T_\epsilon-K_0\|\le C\beta|\epsilon|\) there. Choose the constant \(c\) sufficiently small and use the isolated cluster circle of radius comparable to \(\beta^{-3}\). The canonical polar isometry \(\Omega_\epsilon=P_\epsilon P(PP_\epsilon P)^{-1/2}\), with holomorphic two-sided identification off the real axis, is bounded, and \(P_\epsilon-P=O(\beta^4|\epsilon|)\). Its connection at zero is zero. Cauchy estimates on a smaller disc give
\[
 \widetilde T=\Omega_\epsilon^*T_\epsilon\Omega_\epsilon
 =kI+\epsilon kS+\epsilon^2 Q_\beta+O(\epsilon^3\beta^{12}),\quad
 \partial_\epsilon O(\epsilon^3\beta^{12})=O(\epsilon^2\beta^{12}),\quad
 \Omega_\epsilon^*\Omega_\epsilon'=O(\epsilon\beta^8).
 \tag{2}
\]
The exponent 20 is only a convenient explicit margin.

## 2. Actual virtual magnetic limit on the whole cluster

Write \(T_\epsilon=K_0+\epsilon T_1+\epsilon^2 T_2+\cdots\). The standard reduced-resolvent coefficient in (2) is
\[
 Q_\beta=PT_2P+PT_1(1-P)(k-K_0)^{-1}(1-P)T_1P .
\]
For example expand the polar isometry with orthogonal first component \((k-K_0)^{-1}(1-P)T_1P\); its internal second-order normalization cancels one of the two cross terms, leaving this formula. See [Kato, analytic perturbation theory](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf). The full \(PT_2P=O(1)\): the kinetic second term on \(P\) is exactly \(kD^2/2\); its first derivative preserves \(P\) and is bounded there, and the remaining terms contain bounded \(V\) and \(K_0\). The off-\(P\) part of \(T_1P\) comes only from \(\{V,K_0\}/2\).

Multiplication by one \(W_p\) across \(r\) of the occupied fundamental edges changes the total Casimir by \(12-6r+8u\), where \(u\) of the \(r\) shared labels change from 1 to 2 and the others go to 0. On unoccupied touched edges the label toggles from 0 to 1. For \(0\le u\le r\le4\) the difference is zero **only** at \(r=2,u=0\), which stays inside \(P\). Thus the magnetic first step cannot reach any of the other kinetic total-24 states whose gaps were only \(O(\beta^{-3})\). Its finite genuine intermediate spin-network support outside \(P\) is all separated at order \(\beta^{-1}\). The fixed-spin Bessel limit gives the full-cluster matrix limit
\[
 \beta^{-1}Q_\beta\longrightarrow
 \mathsf Q=PV(1-P)(H_E-12)^{-1}(1-P)VP,\qquad
 H_E=\tfrac12\sum_e c_{j_e}.
 \tag{3}
\]
The resolvent on the right is evaluated **only** on the finite reached support, where it is defined. The sign follows from \(k-K_0\sim\beta^{-1}(H_E-12)\) there, not from an assumed positive resolvent. Every magnetic channel reached by one face is included.

## 3. A nonzero original neutral magnetic second coefficient

Take the prior exact orthonormal two-strip states \(A_0,B_0\) (two disjoint fundamental end loops and the long fundamental perimeter) for an \(xy\) three-face strip stretched in the \(x\) direction. Their supports contain respectively four and six x-links. The only one-face toggle staying in the eight-fundamental cluster is the central face, with matrix element \(v=1/8\). Hence this pair reduces the full \(S\) and its block has diagonal \((6,9)\) and off-diagonal \(v\), with gap \(\Delta=\sqrt{145}/4\). The gap here is a difference of limiting slopes, not the physical vacuum threshold.

For diagonal elements of (3), different faces cannot interfere: the respective toggled link-parity supports are distinct, and \(H_E\) preserves each. In the off-diagonal \(A_0\)-to-\(B_0\) entry two toggles would need to equal the single central face boundary. Two distinct elementary faces on the nonaliasing lattice share at most one edge, so their xor has size at least six; two identical faces give zero. This shows \(\mathsf Q_{A_0 B_0}=0\), without requiring this pair to reduce the entire \(\mathsf Q\).

Let \(q_r\) denote a face's diagonal contribution in (3) with \(r\) shared edges of the kind in this strip. The increments of \(H_E\) are half the corresponding Casimir increments above. With \(\chi=2W\), ordinary Haar orthogonality gives:
- \(r=0\): norm squared \(1/4\), energy increment 6.
- \(r=1\) and \(r=3\): the shared edges form one connected arc of the occupied loop. Zero or adjoint label on that arc has squared norm \(1/16\) or \(3/16\). Indeed the norm of \(W_p\chi_{\rm loop}\), with the possible disjoint spectator loop, is \(1/4\) in squared norm, and the shared-arc Haar projection gives a single normalized residual character with coefficient \(1/4\). Internal shared-arc vertices are bivalent. For \(r=3\), the increments are \(-3,9\), and the two signed energy prices cancel exactly.
- \(r=4\): the end plaquette is the same loop. \(\chi^2=1+\chi_2\) gives squared weights \(1/4,1/4\) and energy increments \(-6,10\).
- \(r=2\) is the central plaquette, sharing **two disjoint edges**. In both \(A_0,B_0\), projecting one shared edge to zero has squared norm \(1/16\). This follows by integrating the two fundamental words on that edge; their merged word (or the remaining product for \(A_0\)) contains a private Haar edge and has norm one before the \(1/4\) coefficient. Projecting both shared edges gives the known \(v^2=1/64\) inside \(P\). Thus the orthogonal color weights are \((1,3,3,9)/64\) for \((0,0),(0,2),(2,0),(2,2)\), independently checked below by the exact Haar quadrature. Drop only the \(P\)-term in (3); the other energy increments are 4,4,8.

It follows that \(q_0=1/24,\ q_1=1/21,\ q_2=21/512,\ q_3=0,\ q_4=-1/60\). The face counts for \(r=1,2,3,4\) are \((22,1,0,2)\) for \(A_0\) and \((24,1,2,0)\) for \(B_0\); all other faces are \(r=0\) and the first state has two more. For instance every of the eight occupied links meets four spatial faces, and all across-plane incident faces share just one link of the planar support. Therefore
\[
 \mathsf Q_{A_0A_0}-\mathsf Q_{B_0B_0}
 =2(q_4-q_3-q_1+q_0)=-\frac{19}{420}.
 \tag{4}
\]
The \(r=2\) terms cancel in the difference, but remain in their actual normalized diagonal elements. In the normalized slope pair \(u_-,u_+\) the absolute off-block element is
\[
 \left|\langle u_-,\mathsf Q u_+\rangle\right|
 =\frac{19}{420}\frac{v}{\Delta}
 =\frac{19}{840\sqrt{145}}>0 .
\]
This virtual excursion is neither a favorable sign approximation nor a hand-selected spin probability. It uses the magnetic sign cancellation for \(r=3\) and keeps all local shared-link recouplings.

## 4. Exact action derivative and original physical-period weight

In coordinates \(\Omega_\epsilon\), let \(E_\pm(\epsilon)\) project onto the actual two moving slope groups attached to \(u_\pm\). These may have multiplicities inside the full physical \(P\)-cluster. They converge in norm to the fixed slope groups by (2), after dividing out \(\epsilon k\); the convergence is \(O(\epsilon\beta+\epsilon^2\beta^{12})\). Normalize the projections of the particular \(u_\pm\) to obtain unit vectors in these groups. The compressed derivative is
\[
 \Omega^* T_\epsilon'\Omega=\widetilde T'-[\widetilde T,\Omega^*\Omega'].
\]
Across distinct groups the matrix of \(\widetilde T\) itself vanishes, so \(kS\) contributes \(-\epsilon Q_\beta+O(\epsilon^2\beta^{12})\) there. The derivative's \(2\epsilon Q_\beta\) therefore leaves **one** \(\epsilon Q_\beta\), not zero. The connection term is \(O(\epsilon^2\beta^8)\) since the within-cluster nonscalar transfer is \(O(\epsilon)\). Both mistakes are relevant: replacing the source by the splitting itself hides the surviving term, while ignoring how the states rotate doubles it. Vacuum division tends to one. Consequently the original \(J_\epsilon\) entry between these normalized group witnesses has magnitude
\[
 \epsilon\beta\left(\frac{19}{840\sqrt{145}}+o(1)\right).
\]
All physical cross-group frequencies, in the appropriate positive orientation, are \(\Delta\epsilon\beta(1+o(1))\). Both absolute band energies approach 12. The actual vacuum gap remains bounded below by \(3/2-o(1)\) from the one-link nonconstant bound and the perturbation's operator size. This does not prevent these near differences of excited energies.

Use original-period measures and take \(2h_0a\to\tau>0\), \(2\tau<B\), with genuine blank guards. The positive frequencies receive weights
\[
 w_{ij}=\frac{\lambda_i^{N-2}}{\operatorname{Tr} A_\epsilon^N}
       e^{-2h_0a\omega_{ij}}\, |(J_\epsilon)_{ij}|^2,\qquad E_i<E_j .
\]
No common-energy cutoff or vacuum substitution is made. The normalized traces with \(N'a\to B'>0\) tend to the finite original electric sum \(Z_E(B')=\operatorname{Tr}_{\rm Gauss}e^{-B'H_E}\). This follows by the preceding benchmark's uniform Bessel-order exponential label bound and the min–max comparison for \(K_\epsilon^{1/2}e^{\epsilon V}K_\epsilon^{1/2}\), whose factor after taking \(N'\) powers is \(e^{O(N'\epsilon\|V\|)}=1+o(1)\). The weighted squared Hilbert–Schmidt norm between the full two groups dominates the displayed single witness. Therefore the window centered at \(\Delta\epsilon\beta\), of relative half-width \(1/2\), carries at least
\[
 (\epsilon\beta)^2\left(\frac{19^2\,e^{-12B}}{840^2\,145\,Z_E(B)}+o(1)\right).
\]
The contribution of these two groups is also \(O((\epsilon\beta)^2)\) by (2)–(3) and fixed cluster dimension; no claim about that window's other pairs is needed. Exact plateau subtraction changes none of it. Thus each \(\sum_{\omega>0}\omega^{-p}w_{ij}\) with \(p>2\) diverges at least as a positive constant times \((\epsilon\beta)^{2-p}\).

For completeness the forward-moment control survives the unbounded bare temporal derivative. For \(|x-\beta|=o(1)\), the normalized central character \(f_j=\chi_j/(j+1)\) satisfies \(|f_j-1|\le Cc_j(1-W)\) by its finite sum of cosine characters. Hence
\[
 |\partial_x r_j|
 =|\mathbb E_x[(W-\mathbb E_x W)(f_j-1)]|
 \le C c_j\,\beta^{-2};
\]
the Haar moment of \((1-W)^2\) is \(O(\beta^{-2})\). The clock derivative \(x'=O(\beta^2)\) pays this on each link. At any fixed positive time \(h_1a\to b>0\), the bounded operator \(K_0^{h_1}K_\epsilon'K_0^{h_1}\) has uniform norm because the exponential label factors beat the polynomial Casimir. Comparing \(A_\epsilon^{h_1}\) with \(K_0^{h_1}\) costs \(O(\epsilon\beta^2)\) in norm, and the raw derivative \(O(\beta)\) costs at most another factor of \(\beta\). Magnetic and half-weight terms are bounded or differ by \(O(\epsilon\beta)\). This proves \(\|A_\epsilon^{h_1}J_\epsilon A_\epsilon^{h_1}\|=O(1)\). Taking \(h_1=\lfloor h_0/2\rfloor\) in the weights above gives forward moment bounds by the trace ratio with \(N-2-4h_1\) steps and \(\sup_{\omega\ge0}\omega^p e^{-2(h_0-h_1)a\omega}<\infty\), for every fixed \(p\ge0\). This retains all high common thermal energies.

## 5. Decision and independent checks to date

The comparison falsifies the proposal that **exact** matching to the first-order magnetic/kinetic splitting plus forward moment control is already sufficient for inverse-frequency order greater than two. A phase convention or a first-order derivative audit cannot eliminate the virtual operator (3). It is a contribution to the time Bohr measure of the stated anisotropic weak-magnetic ray, **not** the project's \(\sigma\) on the physically normalized homogeneous four-dimensional near-null stress window. Nothing here rules out an additional native source cancellation, controls the ambient complete magnetic covariance at fixed physical spatial separation, or proves the mass gap. Nor should one infer mass generation from the comparator's positive vacuum gap. A source-specific second-order cancellation or an unrelated connected estimate is required; do not optimize the rate of the already-paid first-order match.

The [fixture](verify-wilson-matched-clock-virtual-response.mjs) independently checks all strip-face incidences in 42 placements/orientations, the one-face Casimir exclusion, the actual shared-edge zero projections using the degree-four exact 24-quaternion quadrature, and the rational coefficient \(-19/420\). The standard Haar orthogonality, Bessel expansion and cluster perturbation are credited separately; this is internal verification, not external peer review.
