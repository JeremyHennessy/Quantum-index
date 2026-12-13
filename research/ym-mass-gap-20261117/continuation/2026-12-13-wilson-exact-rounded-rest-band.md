# Exact rounded charge removes the ultra-soft cutoff on mesoscopic Wilson tori

December 13, 2026 UTC · Track A C/D1 · exact base c25b46c542cef425d6ea129a180c638b76e425aa. Original Gauss Hamiltonian and Gibbs period; ordered time limit before any spatial variation. Research only.

**Advance and restriction.** In the actual compact Wilson rest problem, no positive-frequency floor is needed for the connected quartic bound when the spatial torus has \(N\le\eta_0\Delta/g\) plaquettes. This is a growing spatial size window as \(g/\Delta\to0\), not a volume limit at fixed coupling. It improves the extensive norm in the existing global-smallness approach by using the actual connected covariance and the factorial local charge. At larger volumes the [previous exponential-floor theorem](2026-12-13-wilson-connected-exponential-rest-band.md) still applies, with its original bound. The result bounds all strictly positive weight in a window, not an inverse moment or absence of weight.

## 1. Statement in the original signed units

Keep the [actual ordered Wilson setting](2026-12-13-wilson-connected-exponential-rest-band.md#1-statement-in-original-units). On a finite cubic spatial torus with sides at least four, \(H=\Delta h=\Delta(k+xV)\), \(k=\sum_e C_e\) is the integer SU(2) Casimir sum, \(x=g/\Delta\), \(\kappa=1/(2\Delta)\), and \(V=\sum_p(1-w_p)\) is the genuine Wilson plaquette potential. \(N\) is the number of plaquettes (also links), and \(M=\|V\|\le2N\) upstairs. Keep the full Gauss physical subspace, original thermal period \(B\ge48\kappa\) and \(Z_B=\operatorname{Tr}_{\mathrm{Gauss}} e^{-BH}\). The complete **ordered, spatially constant signed rest source** is \(S=\Delta(k-xV)\); \(U=\frac12\mathcal E[(I-\mathcal E)V,\Gamma_0 V]\) is the same dimensionless neutral virtual operator as in the previous theorem.

For some absolute constants \(x_0,\eta_0,C,c>0\), assume \(0<x\le x_0\), \(xN\le\eta_0\), and \(\kappa g\le10^{-7}\). Then for every \(0<\Omega\le\Delta/2\) take the full strictly positive band \(J=(0,\Omega]\), with **no** raised lower cutoff:
\[
 \left\|\frac{S-2\Delta x^2U}{\sqrt N}\right\|_{J,B,*}
 \le C\Delta e^{-c B/\kappa}\big(x^3+x^2\Omega/\Delta\big),\qquad
 \left\|\frac{S}{\sqrt N}\right\|_{J,B,*}^{\,2}
 \le C\Delta^2 x^4e^{-2cB/\kappa}.                                 \tag{1}
\]
The balanced norm uses both true Gibbs energy legs at the same original period, with no restriction on their absolute energies. The usual original oriented bound multiplies the norm by \(e^{B\Omega/4}\). At \(x=0\) the signed source is conserved and all these strictly positive weights are exactly zero. We do not claim that the left side of (1) has a specified power of \(\Omega\) at fixed \(x>0\).

## 2. Exact period phase, with a holomorphic bounded remainder

Set \(h(z)=k+zV\). The interaction picture makes \(U_z(t)=\exp(it h(z))\) a **norm-holomorphic bounded operator function of \(z\)** at fixed real \(t\): the free \(k\) unitary is independent of \(z\), and the \(j\)-th time ordered integral of rotated \(V\)'s has norm bounded by \((|t|M)^j/j!\). Integrals of strong operator orbits suffice; no norm continuity of \(t\mapsto e^{itk}\) or boundedness of \(k\) is assumed. For real \(z\) the series is the actual unitary by bounded perturbation of the self-adjoint compact rotor generator. Since \(e^{2\pi i k}=I\),
\[
 \|U_z(2\pi)-I\|\le e^{2\pi |z|M}-1 .
\]
For \(M>0\), take \(r=(16\pi M)^{-1}\). On \(|z|\le r\) the bound is at most \(e^{1/8}-1<1/4\). The norm-convergent Mercator series \(L(z)=(2\pi i)^{-1}\log U_z(2\pi)\) and bounded \(G(z)=zV-L(z)\) are analytic on a neighborhood of this closed disk, with \(\sup_{|z|=r}\|G(z)\|\) bounded by an absolute constant. These are the standard [principal logarithm and Mercator construction](https://epubs.siam.org/doi/10.1137/1.9780898717778.ch11), here applied only near the identity for bounded operators. Define \(Q_*(x)=k+G(x)=h-L(x)\) for real \(x\) in the disk. It is an exact function of the true \(h\), hence has **zero** matrix element between distinct true energies (also within a degenerate energy, it is scalar). In the stated narrow spectral strips it is the exact nearest-integer charge of \(h\). There is no evaluation of the approximation near an artificial zero of the Boltzmann weights.

The relevant novelty of using this global analytic function is not its existence, but the match of its coefficients to the previously paid **local** charge, which permits an exponentially small nonlocal tail with the original thermal normalization.

## 3. All coefficients match the stopped connected charge

Write \(A(z)=\sum_{j\ge1}z^j A_j\) for the purely formal local generator and \(D(z)=\mathcal E F(z)\) for the integer-\(k\)-neutral formal interaction in the [all-order construction](2026-12-13-wilson-connected-exponential-rest-band.md#2-local-factorial-normal-form-actual-charge-no-convergent-unitary-assumption). Thus \(e^{\mathrm{ad}_{A(z)}}h(z)=k+D(z)\). On the finite Peter–Weyl core, every fixed formal coefficient is legitimate: Wilson multiplication has finite representation steps, rotations and grade maps preserve these steps at each order, and all operations act on finite supports at the specified order. In particular, the coefficient of the exact time-ordered integral agrees with the same formal Duhamel solution on this core (all intermediate label sets at a fixed order are finite).

Let \(Y(z)=e^{A(z)}\) **formally only**. The coefficient differential equation for \(Y U_z(t)Y^{-1}\) is generated by \(i(k+D(z))\), with initial value the identity. Since every coefficient of \(D\) commutes with \(k\), its unique formal solution is \(e^{itk}e^{itD(z)}\), exactly the original clock at order zero. Therefore at \(t=2\pi\), the formal conjugate of \(U_z\) is \(e^{2\pi i D(z)}\), with constant term \(I\). Taking the formal Mercator series gives \(Y L(z)Y^{-1}=D(z)\); formal \(\log e^X=X\) is valid degree by degree here since \(X\) has positive degree, without any convergence assertion about \(Y\). Subtract from the formal conjugate of \(h\):
\[
 Q_*(z)=Y(z)^{-1}kY(z)
       =k+\sum_{j\ge1} z^j Q_j\qquad\text{at the level of coefficients}.     \tag{2}
\]
These \(Q_j\) are the exact signed coefficients from the prior theorem, in particular \(Q_1=(I-\mathcal E)V,\ Q_2=[\Gamma_0 V,\mathcal E V]+U\). Equality of bounded positive-degree coefficients on the dense core proves equality as operators. Although \(Q_*\) is unbounded through its common constant part \(k\), its difference from the stopped charge \(q_m=k+\sum_{j=1}^m x^j Q_j\) is bounded. The analytic Cauchy bound at radius \(r\) yields
\[
 \|Q_*(x)-q_m\|\le C_1(x/r)^{m+1}
 \quad(x/r\le1/8).                                                   \tag{3}
\]
No generic bounded generator of an evolution was used to symmetrize the spectral density. The exact charge is not substituted for the renormalized observable or for \(H\).

## 4. Why the nonlocal tail is small in the true connected thermal norm

The exact bounded remainder \(R=Q_*(x)-q_m\) need not be local. It acts on the at most \(N\) links of this finite torus. The bounded-operator bridge construction of the [connected rest proof](2026-12-13-wilson-connected-rest-band.md#2-bounded-link-operators-have-exact-local-wilson-bridge-scores) works also with the **entire** spatial link set. To keep the exact period, use the two original nonshrinking blocks with \(12\kappa\le\ell\le24\kappa\). The product free-kernel ratio costs at most a fixed constant per link; all touched magnetic couplings cost \(e^{C\ell g N}\), also no worse than a fixed constant per link in the admitted regime. Thus the normalized path score has sup norm at most \(C_2^N\|R\|\) and depends on at most \(C_3 N\) transverse coordinates in its two adjacent blocks, including the original Gauss-seam variables. At opposite centers the two interiors are disjoint; conditioning on retained anchors gives the exact two-mark path identity, with the retained **ambient** covariance rather than only the conditional covariance. The time-distance part of the real Dobrushin estimate in the [thermal regeneration proof](2026-12-12-wilson-thermal-bridge-regeneration.md) then gives, after taking the covariance square root,
\[
 \left\|\frac{R}{\sqrt N}\right\|_{J,B,*}
 \le C_0^N e^{-c B/\kappa}\|R\|                                       \tag{4}
\]
after increasing a fixed \(C_0>1\). In detail its support-cardinality factor is at most \(C N\) in the squared norm, canceled by \(1/N\). Temporal distance is at least \((M_{\mathrm{time}}/2-4)_+\) even for the whole spatial slice, where the influence graph has no seam shortcut. Use the trivial bound in overlapping-anchor cases. Equation (4) is allowed to be exponentially expensive in volume; it would be useless for an order-one extensive error.

Take \(m=\lfloor1/(4D x)\rfloor\ge3\), with the same degree constant \(D\ge1\) that paid the connected factorial norm in the [previous proof](2026-12-13-wilson-connected-exponential-rest-band.md#3-paying-growing-supports-in-the-original-connected-law). Choose a fixed
\[
 \eta_0\le\min\{1/(256\pi),\;(\log8)/(8D(1+\log C_0))\}.
\]
Then \(x/r=16\pi xM\le32\pi xN\le1/8\), and
\[
 C_0^N(x/r)^{m+1}
 \le \exp\big(N\log C_0-(m+1)\log 8\big)
 \le \exp[-(\log8)/(8D x)] .
\]
Hence even the entire nonlocal remainder is exponentially small with the **original connected** temporal factor. In every strictly positive band \(Q_*\) contributes nothing, so \(q_m\) has exactly the same band coefficients as \(-R\), with no division by \(\omega\). This is the step that removes the earlier \(1/\epsilon\) loss. All consequences depend on the small **total** scale \(xN\), even though the resulting bound has a volume-uniform prefactor.

Finally apply the [exact original source identity (4)](2026-12-13-wilson-connected-exponential-rest-band.md#4-keep-the-whole-signed-source-including-the-neutral-piece), not a linearized source. The two charged families pay the geometric recurrence at \(\Omega/\Delta\le1/2\), higher terms \(j\ge3\) of the stopped local charge cost \(O(x^3)e^{-cB/\kappa}\) from the earlier factorial norm, and the paid \(q_m\) remainder is exponentially small. Restoring \(\Delta\) yields (1), with the complete neutral \(U\) still present. No finite-difference argument about an eigenvalue shift is used to cut out small *physical* frequencies.

## 5. An actual compact control against unrestricted global phase unwrapping

The small norm used in the clock construction cannot be expected uniformly from small local \(x\) alone. Consider a graph made of many genuine open square faces, linked by bridge edges, with no extra face on a bridge. The bounded-degree chain can be arranged with bridges joining different vertices. The class-function sector for the holonomy on each square, independent of every bridge, is gauge invariant and exactly reducing for the kinetic and magnetic terms: each link Casimir on a square acts as its class Casimir and a bridge derivative vanishes, while the potential is the sum of literal square multipliers. This is a spatial-graph control, not the interacting cubic torus.

On one such square, after dropping the irrelevant scalar from \(V\), the dimensionless Hamiltonian is the [exact class operator](2026-12-13-wilson-actual-virtual-short-score.md#1-original-gauss-square-and-exact-neutral-kernel) with \(k_j=4j(j+2)\) and off-diagonal magnetic entries \(-x/2\). The lowest two branches are isolated at \(x=0\) with energies 0 and 12. Their second shifts are \(-x^2/48\) and \(+x^2/120\), from the actual resolvent denominators \(12,20\); the class-angle center involution sends \(x\) to \(-x\), so the simple branches are even analytic. Their dimensionless gap thus has noninteger displacement
\[
 \delta(x)=E_1(x)-E_0(x)-12=\tfrac7{240}x^2+O(x^4)>0
\]
for sufficiently small fixed \(x>0\). Use \(L\) squares, \(L\) the nearest integer to \(1/(2\delta(x))\). The all-low and all-first-excited product vectors, in the actual reducing sector, have period-phase difference \(e^{2\pi i L\delta(x)}=-1+O(\delta(x))\). No choice of a **common scalar phase** can bring both close enough to \(I\) for the small Mercator neighborhood above. This fails in a benign tensor-sector control, not because of a false numerical value, gauge violation or any inverse-frequency calculation. It proves a limitation of the global near-identity method, not the nonexistence of a different source-local charge or the sharpness of \(xN\le\eta_0\).

**Boundaries.** A total low-band bound at fixed original period, even quartic and with no cutoff, does not pay the weighted inverse-5/2 integral. It allows a \(\delta\)-scale positive line with weight much larger than \(\delta^{5/2}\). The Maxwell/log-soft, small positive hot differences with a gapped vacuum, hidden state and coherent transverse controls remain relevant. Nothing here transfers the ordered small-\(x\) regulator to logarithmic-coupling isotropic refinement, certifies the physically normalized continuum stress, or proves a common dense-family threshold.

**Independent internal checks.** [Portable fixture](verify-wilson-exact-rounded-rest-band-2026-12-13.mjs) compares 340 rational entries of the formal dressed charge with a separately implemented exact time-integration and Mercator expansion, including 340 checks for the cancellation of all time powers other than the linear term; it includes a repeated kinetic grade and a single-square character matrix. It checks 36 explicit tail balances and five converged truncations of the phase-wrapping control. The finite numerics support the argument; the norm, finite-box and analyticity results are proved above. Credit the [canonical Wilson Hamiltonian](https://doi.org/10.1103/PhysRevD.11.395), existing [integer-charge prethermal method](https://arxiv.org/pdf/1509.05386#page=9), and [one-square radial formulation](https://scoap3-prod-backend.s3.cern.ch/media/files/84451/10.1103/PhysRevD.109.074501.pdf#page=25). The distinct contribution is matching all local coefficients and paying the residual at the true original period with a connected normalization.

**Next decisive step.** Look for genuinely local source-resolved control at fixed nonzero \(x\) in volumes beyond the total-perturbation condition, or establish a true small-frequency power using the interacting normalized source. Do not replace the missing physical estimate with a more generous global analytic disc or infer it from the unweighted band.
