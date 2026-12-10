# The actual matched Wilson derivative has a bounded first inverse-frequency cost between distinct slopes

December 10 UTC · Track A D1 · fixed spatial regulator, original physical thermal period. This uses the **same** anisotropic compact Wilson comparison and uniform co-varied action derivative as the [previous leading-cancellation check](2026-12-10-wilson-magnetic-derivative-low-band.md), without replacing either coupling by a differently tuned path. The former \(O(\beta^{-1})\) inter-band bound was much too large compared with the true \(\beta^{-7}\) Bohr window. Keeping the exact finite-beta kinetic slope and using the one-plaquette SU(2) tensor selection gives an \(O(\beta s)\) entry and a bounded first inverse-frequency primitive for every pair of distinct limiting slopes in the complete eight-fundamental cluster. It is not an estimate for the native isotropic stress or for all thermal states.

## 1. Same transfer and a two-scale off-cluster estimate

Work on the full Gauss-invariant Hilbert space of the spatial side-seven torus. For \(s\ge0\) at each fixed temporal parameter \(\beta\), let
\[
 T(s)=M_s K(s) M_s,\quad M_s=e^{sV/2},\quad
 V=\sum_p \operatorname{Re}\operatorname{tr}U_p/2,\qquad
 \beta_x(s)=\beta+\beta^2s .
\]
The x-axis temporal links use \(\beta_x(s)\), all others \(\beta\). This is the [compact positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf) with normalized link convolutions \(r_j(x)=I_{j+1}(x)/I_1(x)\), supported on the true gauge subspace throughout. Evaluate at \(s=\beta^{-8}\), with physical step \(a=\beta^{-1}\), \(Na\to B>0\), and \(A(s)=T(s)/\|T(s)\|\).

Put \(k=r_1(\beta)^8\) and let P be the **full** \(K(0)\) projection onto eight fundamental links, all others trivial; \(Q=1-P\). The previously proved [third-order Bessel separation](2026-12-10-wilson-hamiltonian-clock-detuning.md#1-specify-the-actual-sequence-and-isolate-its-real-cluster) gives \(g\gtrsim\beta^{-3}\) from k to its other kinetic values, with distinct-total-Casimir finite tuples separated at order \(\beta^{-1}\). All kinetic transfers \(K(s)\) preserve each link-label projection, including P. On the bounded interval of s here, \(\|K'(s)\|=O(\beta)\): a normalized one-link derivative with respect to its coupling has convolution norm bounded by \({\mathbb E}|t-{\mathbb E}t|\le2{\mathbb E}(1-t)=O(\beta^{-1})\) for \(t=\operatorname{Re}U\), and the chain factor is \(\beta^2\) on finitely many x links. Hence the moving kinetic complement changes in norm by \(O(\beta s)=o(g)\). On P its eigenvalues differ from k by \(O(s)\), by the sharper fixed-label calculation below. Since \(\|T(s)-K(s)\|=O(s)\), the whole actual moving spectral cluster near k has rank \(\operatorname{rank}P\) and \(|\lambda_i(T(s))-k|=O(s)\) uniformly there, by the separation and min–max principle.

**Selection specific to the Wilson magnetic multiplier.** Multiplication by a fundamental plaquette changes each of its four labels by the Clebsch–Gordan alternatives \(j\mapsto j\pm1\) (the negative index absent). If t of those four carried \(j=1\), and u of these t are raised to two rather than lowered to zero, then the total Casimir change is
\[
 3(4-t)-3(t-u)+5u=12-6t+8u,
 \qquad 0\le u\le t\le4 .
\]
It vanishes only at \(t=2,u=0\); that toggle leaves eight fundamentals and all other labels trivial, thus stays in P. Gauge projection and intertwiner relations can kill admitted transitions, but cannot introduce a different link-label tuple. It follows that \(QVP\), and also \(Q\{V,K\}P\), have range only in the finite sum of link-label sectors reached in a single move with total Casimir different from 24. Call its projection \(Q_{\rm dir}\le Q\). On \(Q_{\rm dir}\) the distance from any \(\lambda_i\) in the actual cluster to the kinetic spectrum stays \(\gtrsim\beta^{-1}\) by the first Bessel coefficient; the full complement still needs \(g\gtrsim\beta^{-3}\). No assumption deletes resonant *indirect* paths.

Write a normalized actual cluster eigenvector as \(\psi_i=p_i+q_i\), with \(p_i=P\psi_i\), \(q_i=Q\psi_i\). In bounded-operator norm \(T-K=s\{V,K\}/2+O(s^2)\) uniformly in \(\beta\), while \(Q(T-K)P\) has its leading piece in \(Q_{\rm dir}\). The exact outside equation gives
\[
 \|q_i\|
 \le C\big(\beta s+\beta^3s^2+\beta^3s\|q_i\|\big)
 =O(\beta s)
\]
after absorption. The term \(\beta^3s^2\) uses the full complement resolvent and the last term retains *all* exterior transitions. In the regime \(s=\beta^{-8}\) both are paid. This improves the generic \(O(s/g)\) displacement because an actual single magnetic step has no resonant complement from P.

## 2. Preserve the finite-beta slope and use the exact external eigen-equation twice

Write \(D_\beta=(P K'(0)P)/k\). It is diagonal on P, with entries \(\beta^2(\partial_\beta\log r_1) n_x\) where \(n_x\) counts occupied x links. \(D_\beta\to D=P(\sum_{e\parallel x}c_{j_e}/2)P\). To check both the expansion and its variation, the one-link \(r_1(x)={\mathbb E}_xt\), with density proportional to \(e^{xt}\sqrt{1-t^2}\); \(\partial_x r_1=\operatorname{Var}_x(t)\) and \(\partial_x^2r_1={\mathbb E}_x[(t-{\mathbb E}_xt)^3]\). Elementary endpoint bounds give \({\mathbb E}_x(1-t)^p\le C_p x^{-p}\) and the rescaling \(x(1-t)\) converges with moments to the Gamma law of shape \(3/2\) and unit rate. Thus \(r_1\to1,\ x^2\partial_x r_1\to3/2\), and \(\partial_x^2\log r_1=O(x^{-3})\). With finitely many occupied links, for \(0\le v\le s\) this pays \(\|P K''(v)P\|=O(\beta)\). Hence
\[
 P K(s)P = k(P+sD_\beta)+O(\beta s^2),\qquad
 P K'(s)P=kD_\beta+O(\beta s).
\]
Both estimates use **the same** \(D_\beta\), rather than independently substituting its limit. This matters: \(O(\beta^{-1})\) is not small on the collapsing frequency scale.

A second useful cancellation is in the true kinetic complement. Directly using the eigen-equation on the upper external leg,
\[
 \langle q_i,(K-k)q_j\rangle
  =(\lambda_j-k)\langle q_i,q_j\rangle
      -\langle q_i,Q(T-K)\psi_j\rangle
  =O(\beta s^2).
\]
This avoids charging \(\|K-k\|\,\|q_i\|\,\|q_j\|=O(\beta^2s^2)\). Put \(S_\beta=D_\beta+PVP\). The magnetic first-order contribution between \(p_i,p_j\) is \(sk\langle p_i,V p_j\rangle+O(s^2)\); whenever one endpoint is in Q the cost is \(O(s\|q_i\|+s\|q_j\|)=O(\beta s^2)\). Therefore, for the entire cluster,
\[
 \langle\psi_i,(T-k)\psi_j\rangle
   =sk\,\langle p_i,S_\beta p_j\rangle+O(\beta s^2).
\]
The projected eigenvectors are an almost orthonormal basis of P with Gram error \(O(\beta^2s^2)\) (dimension fixed); polar orthonormalization shows that the rescaled actual spectrum \((\lambda_i-k)/(ks)\) converges with multiplicities to the eigenvalues of \(S=D+PVP\). This again controls whole slope subbands, not only two test vectors. For two distinct limiting slopes \(\eta_i\ne\eta_j\) the actual physical frequency has magnitude
\[
 |\omega_{ij}| = a^{-1}|\log(\lambda_i/\lambda_j)|
     =\beta s\bigl(|\eta_i-\eta_j|+o(1)\bigr).
\]
The common vacuum normalization cancels in this ratio.

## 3. Pay the true directional mark at that Bohr scale

The actual mark \(J_{\rm ray}=T'(s)/\|T(s)\|\) is the time-density derivative for the physical parameter \(s/a\) along the specified ray; differentiating the vacuum divisor adds only a spectrally diagonal term. Precisely
\[
 T'(s)=\{V,T(s)\}/2+M_sK'(s)M_s .
\]
For the kinetic term use \(\|M_sK'M_s-K'\|=O(\beta s)\) and its exact P block above. Since \(K'\) preserves P, the exterior term has cost \(O(\beta\|q_i\|\|q_j\|)=O(\beta^3s^2)=o(\beta s)\). For the magnetic term the two eigenvectors give \((\lambda_i+\lambda_j)\langle\psi_i,V\psi_j\rangle/2=k\langle p_i,Vp_j\rangle+O(\beta s)\). Thus \(\langle\psi_i,T'\psi_j\rangle=k\langle p_i,S_\beta p_j\rangle+O(\beta s)\). For distinct eigenvectors the previous exact off-diagonal equation for \(T-k\) makes the first term \(O(\beta s)\). In particular, between any distinct limiting slope subbands,
\[
 \left|(J_{\rm ray})_{ij}\right|\le C\,|\omega_{ij}|.
\]
The constant may depend on the fixed spatial torus and the finite collection of distinct limiting slopes; it is uniform through temporal refinement. No spectral gap of the Liouvillian is assumed, and no operator-domain inversion is invoked.

Use the same positive physical guards \(2h_0a\to\tau,\ 0<2\tau<B\), \(h=2h_0+1\), and the original Gibbs weight \(\lambda_i(A)^{N-2h}|(A^{h_0}J_{\rm ray} A^{h_0})_{ij}|^2/Z_N\) for \(E_i<E_j\). All tested Bohr energies are strictly positive and all common cluster energies tend to 12; the [full actual period normalization](2026-12-10-wilson-magnetic-derivative-low-band.md#full-original-period-weights-and-uniform-derivative-moments) stays finite and positive. The sum over **all distinct-slope pairs in this identified cluster** of the guarded weight divided by \(\omega_{ij}^{2}\) is uniformly bounded (fixed finite multiplicities and bounded entries of the first primitive). The corresponding unweighted sum is \(O((\beta s)^2)\). This pays the scale missed by the earlier leading-only estimate. No estimate is asserted inside one limiting slope, outside this cluster, under spatial refinement, or for stronger inverse powers. Exact plateau subtraction alone would not prove any of it.

## Scope and controls

The previous **single-face** actual action derivative on the same interacting sequence carries order-one weight on a selected soft band. Hence the present result relies on the signed match of the two genuine coupling directions and its exact finite-beta normalization, not on a claim that a local magnetic derivative, gapped vacuum, or uniformly smooth source is enough. An arbitrary quartic in the locally admissible section is also not justified as a matched derivative. Replacing the complete locally measured normalized isotropic stress by this uniform anisotropic derivative would change the observable and the limit. This is a quantitative comparison mechanism to test, not a general mass-generation result; Maxwell, logarithmically soft spectra and hidden states are not excluded. Any native use must prove the exact directional identity or a remainder bound in the required original-period source norm, pay degeneracies within a band as well as the whole ambient neutral contribution, and improve the single inverse-square payment before claiming the physical inverse-5/2 stress moment.

[Internal verification script](verify-wilson-matched-ray-bohr-payment.mjs) exhausts the 81 allowed local label changes (six total-Casimir-preserving moves, all retained), checks twelve independent tilted Haar moment pages, and compares 84 finite-beta normalized secants with actual endpoint derivatives without unstable subtraction of near-equal means. This checks the distinctive selection and finite-beta slope identities, not the full operator proof or external peer review.
