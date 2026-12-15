# The first retained magnetic-pressure drift is genuinely nonzero on the compact Wilson Gauss space

December 15, 2026 UTC · Track A C/D1 · base 8aa0e5665c11e71f7602752ab4591ebcb7a4c270. Same filled periodic compact SU(2) spatial tori, full Gauss law and original-period ordered hot limit as the [full retained pressure bound](2026-12-15-wilson-hot-retained-pressure-uniform.md). This concerns the **actual angular compression** of the original hot generator, not autonomous evolution under that compression.

**Result.** For the literal retained magnetic pressure \(B_z=Q_z P\) and conditional free energy \(\mathcal W_z=\log\Pi e^{zP}\), the first remaining angularly retained drift is
\[
 Q_z\mathcal L_z B_z=2z^5\{W_2,W_4\}+O(z^7)
\]
on regular finite-volume charts, where \(W_{2j}\) are the coefficients of \(\mathcal W_z\). The coefficient is nonzero on a legitimate periodic \(L=8\) Gauss configuration, and hence on an open set of the real regular Gauss phase space. In particular the earlier \(O(|z|^5)\) order of the full retained drift cannot be improved in coupling on this fixed torus. By contrast, if endpoint normals are coplanar *at every vertex*, the full angularly retained drift vanishes **exactly for every real \(z\)**. This falsifies extrapolation of the coplanar cancellation to broad neutral configurations. No actual low Bohr band is bounded by the calculation.

## 1. The precise endpoint system

For a stored link \(e:x\to y\) write \(J_{x,e}=p_e\), \(J_{y,e}=-\mathrm{Ad}_{U_e^{-1}}p_e\). These are the outgoing moment maps of the source and target gauge actions. They commute across distinct half-edges, have the same local Lie–Poisson sign (up to a single common Lie-algebra normalization), and \(\sum_{e\ni x}J_{x,e}=0\) is Gauss. Write \(I_e=|J_{x,e}|=|J_{y,e}|\), \(n_{x,e}=J_{x,e}/I_e\). On nonzero lengths, \((I_e,n_{x,e},n_{y,e})\) determines the orbit modulo the axial angle; the only freedom in reconstructing \(U_e\) with \(\mathrm{Ad}_{U_e}n_{y,e}=-n_{x,e}\) is that angle. Thus a gauge-invariant angular conditional function depends on the endpoint normals and lengths and its bracket is the ordinary sum of local spin brackets:
\[
 \{F,G\}=\text{(common nonzero factor)}\sum_{x,e\ni x}
       I_e^{-1}\, n_{x,e}\cdot
       (\partial_{n_{x,e}}F\times\partial_{n_{x,e}}G).
\]
This is the standard endpoint description, cf. [Freidel–Speziale’s cotangent-bundle parametrization](https://arxiv.org/abs/1001.2748), used here with the Wilson conditional Gibbs density. Gauge-invariant ambient extensions calculate the reduced bracket; no arbitrary constrained differentiation is needed and radial extensions of the axes drop out of the cross products. The exact [conditional Gibbs bracket](2026-12-15-wilson-hot-retained-free-energy.md) gives \(Q_z\mathcal L_zB_z=\{\mathcal W_z,\partial_z\mathcal W_z\}\). Center parity makes \(\mathcal W_z\) even. In particular the zero coefficient at order \(z^3\) is exact, and order \(z^5\) is \(4\{W_2,W_4\}+2\{W_4,W_2\}=2\{W_2,W_4\}\). The previously established finite-polymer expansion supplies differentiation in \(z\); finite charts away from zero lengths also suffice here. Lengths are Casimirs of this bracket, not necessarily integrals of motion of the **actual** generator.

## 2. Closed formulas for the two interacting coefficients

For each plaquette \(p\) let \(C_{p,j}\) be the product over its four corners of \(\mathrm P_j\) of the dot between the two incident outward axes, \(j=1,2\) and \(\mathrm P_j\) the ordinary Legendre polynomial. In the spin-\(j\) irrep, averaging a link's axial angle projects onto its normalized weight-zero vector. The overlap when changing axis is \(\mathrm P_j(n\cdot m)\), and reversing the axis contributes \((-1)^j\); four such factors multiply to \(+1\). The character identities for \(F_p=(1/2)\operatorname{tr}U_p\) give
\[
 A_p=\Pi F_p^2=(1+C_{p,1})/4,\qquad
 D_p=\Pi F_p^4=(2+3C_{p,1}+C_{p,2})/16 .
\]
Different face squares are independent under the **conditional Haar reference** if they share no link. A nonempty mod-two cycle of at most four distinct elementary faces cannot survive: each new face shares at most one boundary edge with a chosen face, which needs four **other** faces to close it. Using the fourth cumulant and the same half-turn identity yields
\[
 W_2=\tfrac12\sum_p A_p,\qquad
 W_4=\tfrac1{24}\sum_p(D_p-3A_p^2)+\tfrac14\sum_{\{p,q\}:p\ne q,\,p\cap q=e}
        \operatorname{Cov}_\Pi(F_p^2,F_q^2).
\]

For each adjacent pair orient both traces to start with the common stored edge \(e:x\to y\); a trace equals its reverse in SU(2). Write \(b_p,b_q\) for the outward axes of the remaining paths at \(x\), \(a_p,a_q\) at \(y\), and \(c_p,c_q\) for the products of the two interior corner dots of the paths. Write \(n_x,n_y\) for the outward axes of the common edge and \(v\cdot_\perp w=v\cdot w-(v\cdot n)(w\cdot n)\) in the appropriate frame. Then
\[
 \operatorname{Cov}_\Pi(F_p^2,F_q^2)=\frac{c_pc_q}{32}
 \left[(b_p\cdot_{\perp x}b_q)(a_p\cdot_{\perp y}a_q)
 -\big(n_x\cdot(b_p\times b_q)\big)\big(n_y\cdot(a_p\times a_q)\big)\right].
\]
To derive it, fix the common angle and average the other three links. Their spin-one matrices contribute the rank-one projections onto axial vectors, giving \((1-c_p b_p\cdot R_e(\theta)a_p)/4\) for the conditional \(F_p^2\); the three outward transport signs give the minus. The common angle covariance of the transverse trigonometric dot products uses the cosine–sine Gram matrix \(\tfrac12 I\). Proper transport maps \(n_y\) to \(-n_x\), reversing the oriented transverse-area comparison between endpoint axes; this gives the displayed minus between the two products. This is not an independent-link law for the actual tilted Wilson measure; it is exactly the Taylor coefficient computed with its defining conditional Haar reference.

## 3. Exact Gauss witness and exact coplanar exclusion

Set \(U_e=1\) and take unit rational momenta constant along each coordinate line (the directions may differ between lines). At every vertex the outgoing and incoming terms cancel in each axis direction, hence Gauss is exact. Use the deterministic rational lines of [attached verifier](verify-wilson-hot-endpoint-spin-drift-2026-12-15.mjs), \(L=8\), seeds 2 and 3. Direct evaluation of the above polynomials and their first derivatives modulo the prime 65521, in the unit normalization of the bracket, gives respectively:
\[
\begin{array}{c|rrr}
 &W_2&W_4&\{W_2,W_4\}\\ \hline
 2&65318&23933&41609\\
 3&54&26860&35232\\
 {\rm coplanar\ control\ 2}&64026&20081&0.
\end{array}
\]
Only rational inputs and denominators invertible at that prime occur; the nonzero residues certify nonzero rational evaluations, not numerical roundoff. The independent direct SU(2) character quadrature in the fixture checks the self and transverse pair formulas, including the orientation sign. Nonparallel line axes make the gauge stabilizer at the identity-link point discrete modulo the center, so the phase reduction is regular there. The nonzero bracket persists on an open neighborhood, where one can also perturb the positions to ordinary nonsingular Gauss Gaussian charts. The unchanged Gibbs law has positive measure on regular open phase sets, so for small \(z\) the \(L^2\) norm of the retained drift at this fixed torus has a lower bound \(c_L|z|^5\) as well as the previous upper. This does not certify a volume-normalized lower bound as \(L\) grows.

For the exact coplanar assertion, momentum reversal is anti-Poisson and leaves the axial orbits and every \(\Pi e^{zP}\) invariant. In endpoint variables it sends \(n_{x,e}\) to \(-n_{x,e}\). If the normals at each vertex lie in a plane, independently rotate by \(\pi\) around that plane's normal to send them all to their negatives. This is a genuine vertex gauge rotation in SU(2) after lifting from SO(3). Lengths are unchanged; differences of axial holonomies are invisible on the quotient. Thus the coplanar shape is fixed by reversal in the angular gauge quotient. The bracket of the two invariant functions is odd under reversal and must vanish there, including all orders, not just the fourth conditional cumulant.

## 4. What is proved and the next obstruction

The exact neutral angular pressure dynamics does not commute with the retained pressure everywhere. The new leading coefficient is a local interacting endpoint-spin current, zero on a substantial restricted comparator but literally nonzero in the actual admissible noncoplanar law. The previously paid odd force size has a sharp coupling order at a fixed torus; it cannot be made higher simply by declaring the pressure exactly conserved under its compression. Neither the bracket nor the associated auxiliary time scale is the physical hot spectral measure. In particular the innovations \((1-Q_z)\mathcal L_z\) still couple the retained sector back to the full dynamics. A true comparison controlling that feedback over submagnetic times, or a distinct source-specific cancellation on genuine physical states, remains required. Maxwell, logarithmically soft spectra, hidden states, coherent contributions and rare-field amplification are not removed by this computation. No inverse moment, mass gap, publication or external priority claim.
