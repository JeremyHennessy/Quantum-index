# Uniform forward time-derivative bounds miss a true Wilson action derivative's soft thermal band

December 10 UTC · Track A D1 · actual anisotropic compact SU(2) control. The [physical-clock benchmark](2026-12-10-wilson-hamiltonian-clock-detuning.md) uses a four-direction nonlinear marking function to witness strict-positive transitions at fixed physical period. Here a small genuine temporal anisotropy makes even the **linear Wilson action derivative of a single spatial plaquette** retain order-one weight on a collapsing physical frequency band, while **all fixed nonnegative frequency moments** are uniformly bounded. A spatially uniform co-varied derivative cancels the leading block exactly in the limiting splitting matrix. This separates ordinary action differentiation and smoothness from an actual source-specific cancellation. The native isotropic stress is not replaced by either comparator.

## Actual fixed-volume transfer with matched small couplings

Use the spatial period-seven cubic torus and the full compact physical Gauss Hilbert space. Use the [positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf), \(T=M_s K M_s\), \(M_s=\exp(sV/2)\), with \(V=\sum_p v_p\), \(v_p=\operatorname{Re}\operatorname{tr}U_p/2\). The normalized temporal convolution on an x-axis link has coupling \(\beta_x=\beta+\beta^2s\), elsewhere \(\beta\), and \(s=\beta^{-8}>0\). Set \(a=\beta^{-1}\), \(A=T/\|T\|\), and \(Na\to B>0\). This tiny anisotropy is on real temporal plaquettes, not an auxiliary perturbation applied after reconstruction.

Put \(r_j=I_{j+1}/I_1\), \(k=r_1(\beta)^8\), and use the complete kinetic eight-fundamental cluster \(P\) of the isotropic temporal convolution as reference. At bounded labels the [Bessel expansion and its derivative](https://dlmf.nist.gov/10.40) give
\[
 \partial_\beta\log r_j(\beta)=c_j/(2\beta^2)+O_j(\beta^{-3}),\qquad c_j=j(j+2).
\]
In the tilted kinetic transfer \(K\), the space \(P\) stays exactly invariant; each finite-label product changes relatively by \(O(s)\), and
\[
 PKP=k(P+sD+O(s/\beta)),\qquad
 D=P\,\frac12\sum_{e\parallel x}c_{j_e}\,P .
\]
All other kinetic values stay at distance \(\gtrsim\beta^{-3}\) from \(k\). For tuples with every \(j_e\le4\) this follows from the third-order separation in the physical-clock benchmark and the \(O(s)\) perturbation on that finite set. For a tuple with \(j_e\ge5\), its product is at most \(r_5\) at the actual coupling on that edge by monotonicity in the index, and that value is below \(k\) by order \(\beta^{-1}\). This argument does not assume an \(O(s)\) bound for the kinetic change on *all* labels.

For the magnetic perturbation use \(\|T-K\|=O(s)\) and the Riesz circle at distance comparable to \(g\asymp\beta^{-3}\) from the complement, obtaining \(\|P_s-P\|=O(s/g)\). The polar isometry \(\Omega=P_s P(PP_sP)^{-1/2}\) has external component \(O(s/g)\) and \(P\Omega-P=O((s/g)^2)\). Both kinetic blocks are preserved before perturbation, so compression of \(K-kI\) differs from its \(P\) compression by \(O((s/g)^2)\). The first variation is \(\{V,K\}/2\), compressed to \(kPVP+O(s)\). Therefore
\[
 \Omega^*(T-kI)\Omega/(ks)=S+O(\beta^{-1}),\qquad S=D+PVP .
\]
In the error estimate \(s/g^2=O(\beta^{-2})\) and \(k\to1\). Each distinct slope of the finite **full** \(S\) has a whole moving spectral band of \(A\); its projection in these coordinates converges at rate \(O(\beta^{-1})\), by the finite-matrix Riesz estimate for the fixed distinct slopes. This does not assert that a slope is simple.

## The physical two-strip block and actual directional derivative

In an xy strip of three adjacent faces with length along x, let \(a_0\) be the two disjoint fundamental end loops and \(b_0\) the fundamental perimeter. Their normalized character wavefunctions are orthogonal singlets in \(P\). The two supports have respectively four and six x-edges. A magnetic face can stay in \(P\) only if it shares exactly two fundamental edges, since multiplication toggles edge parity and all occupied labels in \(P\) are fundamental. The central face is the unique such face for either support. Its toggle is the other support and every occupied vertex then has degree two, with a unique invariant contraction. The matrix entry is \(v=1/8\): in the strip tree gauge with three independent Haar holonomies \(U_1,U_2,U_3\), integrate \(\frac12\chi(U_1)\chi(U_2)\chi(U_3)\chi(U_1U_2U_3)\) using \(\int\chi(U)U\,dU=I/2\). Thus the pair reduces \(S\), and its exact block is
\[
 D=\begin{pmatrix}6&0\\0&9\end{pmatrix},\quad
 PVP=\begin{pmatrix}0&1/8\\1/8&0\end{pmatrix},\qquad
 \eta_+-\eta_-=\sqrt{145}/4.
\]
The compression of \(v_{p_0}\), the single central face, is the very same off-diagonal matrix on this pair. The diagonal entries vanish by parity. This pair is used **only as a unit-vector witness in the true slope bands**, not as a replacement physical Hilbert space.

Let \(b_p=s_p/a\) be the physical magnetic parameter on that plaquette. The exact time-density derivative for changing \(b_{p_0}\) with the other couplings held fixed is
\[
 J=\frac{1}{a\|T\|}\,\partial_{b_{p_0}}T=\{v_{p_0},A\}/2 .
\]
Differentiating the vacuum division contributes only a scalar multiple of \(A\), which has no unequal-energy elements. \(\|J\|\le1\). If \(u_\pm\) are the two normalized slope eigenvectors, direct diagonalization gives
\[
 |\langle u_-,v_{p_0} u_+\rangle|^2
  =\frac{(1/8)^2(9-6)^2}{(9-6)^2+4(1/8)^2}=\frac9{580}.
\]
Their normalized projections in the actual moving full bands have the same limiting squared \(J\) entry, since the guard-free transfer eigenvalues on the bands tend uniformly to one. Their energy difference is positive with all cross-band frequencies \((\sqrt{145}/4)\beta^{-7}(1+o(1))\). Both band energies tend to 12, while the vacuum gap has lower limit at least \(3/2\), by the one-link \(r_1\) bound on the complement of the constant state and the \(O(s)\) magnetic perturbation.

There is a useful opposite check. Vary the **uniform** magnetic coupling and the x-axis temporal coupling along the same ray, with scaled derivative insertion \(J_{\rm ray}=(\partial_s T+\beta^2\partial_{\beta_x}T)/\|T\|\), where the partial derivatives treat the two couplings separately. Its compression to the full moving cluster is \(D+PVP+O(\beta^{-1})\), and the limiting inter-slope entry vanishes throughout the cluster, not merely on the pair. To bound the derivative on the displaced coordinates, the one-link normalized convolution obeys \(\|\partial_{\beta_x}K\|=O(1/\beta)\) on the finite tensor product: the derivative kernel has \(L^1\)-norm \(\mathbb{E}|t-\mathbb{E}t|\le2\mathbb{E}(1-t)=O(1/\beta)\) by the SU(2) Haar density and Laplace's bound. The kinetic derivative is diagonal and preserves \(P\), so the displacement error of the scaled derivative is \(O(\beta(s/g)^2)\). The magnetic factors contribute \(O(\beta s)\), and the restricted Bessel derivative gives \(D+O(\beta^{-1})\). This proves an \(O(\beta^{-1})\) **upper** bound on the ray's moving off-block, not an \(O(\beta^{-7})\) bound. More generally for a constant linear combination of the two uniform derivative directions with coefficients \(c,d\), the leading inter-slope matrix element on the pair is \((c-d)\) times that of \(V\): the source must align with the actual joint splitting, not just be an action derivative.

## Full original-period weights and uniform derivative moments

For integer guard length \(h_0\) take \(2h_0 a\to\tau\), \(0<2\tau<B\), and \(h=2h_0+1\). On the original-period strictly positive Bohr measure count ordered \(E_i<E_j\) once, with weights
\[
 w_{ij}=
 \frac{\lambda_i^{N-2h}}{Z_N}\,\left|(A^{h_0}JA^{h_0})_{ij}\right|^2
 =\frac{\lambda_i^{N-2}}{Z_N}\,e^{-2h_0a\omega_{ij}}|J_{ij}|^2,
 \quad
 Z_N=\operatorname{Tr} A^N,\quad \omega_{ij}=E_j-E_i.
\]
This identity retains the original period, both excited endpoints, and the physically normalized mark. The actual \(Z_N\) and \(Z_{N-2}\) tend to the same finite \(Z_E(B)=\operatorname{Tr}_{\rm Gauss}e^{-(B/2)\sum_e c_{j_e}}\). Indeed each temporal coupling is \(\beta+O(\beta^{-6})\). The [Bessel recurrence](https://dlmf.nist.gov/10.29) and index monotonicity yield \(r_j(x)^n\le(1+4/x)^{-n\lfloor j/2\rfloor}\) at either link coupling, for \(n=N,N-2\); polynomial tensor multiplicities are summably dominated uniformly. The two-sided min–max sandwich by \(e^{\pm2ns\|V\|}\) after vacuum division is unchanged from the original physical-clock control.

For every fixed \(p\ge0\),
\[
 \sum_{\omega>0}\omega^p w_{ij}
 \le \frac{Z_{N-2}}{Z_N}\,\|J\|^2
        \sup_{x\ge0} x^p e^{-2h_0a x},
\]
with \(p=0\) interpreted as the constant factor before the exponential. This is uniform for each p and uses the total row sum of \(|J_{ij}|^2\) rather than a common-energy cutoff. Yet in a strictly positive interval centered at \((\sqrt{145}/4)\beta^{-7}\), with half-width half that number, the limiting inferior of the mass is at least
\[
 \frac{9\,e^{-12B}}{580\,Z_E(B)}>0.
\]
The full block Hilbert–Schmidt norm dominates the single pair of projected unit vectors; thermal factors on these bands converge uniformly, so this lower bound also covers any slope multiplicity. Consequently the guarded inverse-frequency cost of **every** order \(p>0\) diverges at least as \(\beta^{7p}\) along these pages. In particular a representation of the strict-positive \(J\) entries as \(\omega_{ij}Q_{ij}\) would require the squared guarded weight of the putative time primitive \(Q\) to diverge at least as \(\beta^{14}\). Merely having uniformly finite forward derivatives of \(J\) cannot establish the primitive bound. Exact plateau subtraction never touches the tested interval.

## Decision

This strengthens the countertest from a chosen nonlinear symbol to a **literal linear local action derivative**, with a matched direction in the same transfer as a positive cancellation control. It changes no native source, and neither proves nor refutes actual cancellation of the full isotropic stress. The model has fixed spatial volume with a deliberately anisotropic clock; even a sharp cancellation of these two bands would not control a continuum source or every common thermal energy. The next useful step is a Wilson-specific estimate on the complete native directional insertion's moving-band projections, or direct physical connected decay in the required limit order. Do not infer this estimate from generic forward smoothness, positivity, removal of exactly equal energies, or relative smallness of unscaled couplings. No inverse-5/2 moment, common threshold, or manuscript claim has been closed.

[Internal verification script](verify-wilson-magnetic-derivative-low-band.mjs): independently enumerates 2,058 strip geometries and 4,235,364 face comparisons; computes the Haar coefficient on 512 exact degree-two cubature points; checks 35 rotated derivative entries and 72 guarded spectral inequalities. These checks are not an independent external referee or a numerical substitute for the transfer proof.
