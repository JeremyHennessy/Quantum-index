# Native quantum Wilson obstruction to transplanting signed flux in an undebited Gibbs norm

December 12, 2026 UTC · Track A D1 · exact base 583900b3abc629eb7225afa6c18a5cfbc7fd0afd · finite-regulator research only.

**Result.** On the genuine full Gauss-invariant interacting SU(2) Wilson space, multiplication by the bounded normalized trace of one spatial plaquette has an **unbounded commutator action** on the standard same-period Gibbs operator Hilbert norms. This holds already for the exact isotropic discrete-time Wilson transfer in its kinetic-midpoint representation and also for the true time-refined Hamiltonian at fixed spatial mesh. It holds for both endpoint Gibbs norms, the balanced symmetric norm, and the Kubo–Mori norm, with explicit divergent lower bounds. Thus simply replacing the classical signed energy flux's Euclidean product by one of these quantum thermal products and costing each local multiplier by its sup norm cannot work. The witnesses are genuine high Gauss-singlet Wilson states and are not the literal normalized scalar stress; neither its norm cost nor its near-front amplitude is thereby shown to diverge.

## 1. Keep the literal interacting transfer

Use a finite nonaliasing periodic spatial lattice with one ordinary four-link spatial plaquette p. Work on the full physical Gauss Hilbert space in probability product Haar. At temporal spacing \(a>0\), write the native transfer \(T=MKM\), kinetic midpoint \(A=K^{1/2}M^2K^{1/2}\), where K is the exact product of normalized Wilson heat **step factors** (not a heat semigroup) restricted to the Gauss space, and \(M\) the usual bounded positive half spatial multiplication. Their common spectrum follows by polar passage through \(K^{1/2}M\); no replacement of the thermal period or physical sector. Eigenspace and normalization conventions are those of the [actual time-refined Wilson construction](2026-12-12-wilson-electric-guard-light-front.md) and [original positive transfer](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7). Identity factors cancel in normalized norms.

First verify that the **interacting midpoint logarithmic energy** \(H=-a^{-1}\log A\) differs from \(H_0=-a^{-1}\log K\) by a bounded self-adjoint operator at each fixed regulator. If \(\|\log M^2\|\le aV_*\), order gives \(e^{-aV_*}K\le A\le e^{aV_*}K\) directly. For every \(\epsilon>0\), the same comparison holds after adding \(\epsilon I\) to A and K: enlarge the upper bound using \(e^{aV_*}\ge1\), and shrink the lower likewise. The logarithm is operator monotone on strictly positive operators, as follows from its ordinary resolvent integral and inverse order. Hence
\[
 -V_*I\le -a^{-1}\log(A+\epsilon I)+a^{-1}\log(K+\epsilon I)\le V_*I.
\]
As \(\epsilon\downarrow0\), each negative logarithm increases monotonically in its own functional calculus, with uniform lower bounds at fixed regulator. Thus the associated positive-shifted closed forms have the same domain; their difference is bounded by \(V_*\|v\|^2\) there. Polarization extends it to a bounded self-adjoint operator on the full physical Hilbert space, and the representation of a closed semibounded form gives \(H=H_0+V\) with the same operator domain and \(\|V\|\le V_*\). This is a form theorem, **not** a claim that the exponential preserves this operator comparison. At fixed spatial mesh in the actual time-refined Hamiltonian \(H=(2\kappa)^{-1}\sum_e C_e-\gamma\sum_p w_p\) the analogous bounded difference is immediate. \(V_*\) can depend on the regulator and volume; no uniformity in them is asserted.

The chosen bounded multiplication is \(F=w_p=\tfrac12\Re\operatorname{Tr}U_p\), with \(\|F\|_\infty=1\), real and gauge invariant. In the discrete-time statement it is the ordinary multiplier in midpoint coordinates, exactly what a direct norm transplant would need to handle. Do not identify it with the polar image of a split-site observable without proof. In the actual time-refined Hamiltonian it is the literal local magnetic multiplication.

## 2. Physical singlet ladder survives in separated windows

Let \(\psi_j(U)=\chi_j(U_p)\), the ordinary SU(2) character with highest weight j on the specified plaquette holonomy. These are genuine Gauss-singlet vectors, and orthonormal since \(U_p\) is probability Haar under independent product Haar (integrate any of the four distinct link variables). Each participating link has pure irrep j by Peter–Weyl with the appropriate dual under reversed orientation, and every other link has label zero. Consequently \(H_0\psi_j=e_j\psi_j\) with
\[
 e_j=-4a^{-1}\log r_j(\beta),\quad r_j(\beta)=I_{j+1}(\beta)/I_1(\beta)
 \quad\text{in discrete time},
 \qquad e_j=2j(j+2)/\kappa \quad\text{in the time-refined Hamiltonian}.
\]
The adjacent gap \(\Delta_j=e_{j+1}-e_j\to\infty\) in both cases. For fixed \(\beta>0\), the [positive Bessel series, DLMF 10.25.2](https://dlmf.nist.gov/10.25.E2) gives \(I_{j+2}/I_{j+1}\sim\beta/(2(j+2))\): divide by leading series term, and bound the positive correction by \(\exp(\beta^2/(4(j+2)))-1\). Thus the discrete-time gap grows logarithmically, not quadratically in j. The continuum-time adjacent gap is \((4j+6)/\kappa\). The exact character recursion gives
\[
 F\psi_{j+1}=(\psi_j+\psi_{j+2})/2 .
\]

Take windows of half-width \(d_j=\sqrt{\Delta_j}\) in fixed energy units around \(e_j\) and \(e_{j+1}\), disjoint for large j. Let P_l,P_h be the *interacting* spectral projections of H onto the two windows. By the spectral theorem and \(H-H_0\) bounded, \(\|(I-P_l)\psi_j\|,\|(I-P_h)\psi_{j+1}\|\le V_*/d_j\). Normalize the nonzero projected vectors to \(v_l,v_h\); each changes by at most \(2V_*/d_j\). Thus \(|\langle v_l,Fv_h\rangle|\ge1/4\) for all sufficiently large j at the fixed regulator. This proves actual transfer weight between widely separated interacting spectral windows, not an assertion that interacting energies are bare link labels. Degeneracy causes no issue; the windows are not assumed rank one.

## 3. The signed commutator still amplifies. Symmetry does not repair it.

For the original finite period \(B>0\) (\(B=Na\) in discrete time), put \(\rho_B=e^{-BH}/\operatorname{Tr}_{\rm phys}e^{-BH}\) and
\[
 \|X\|_{\alpha,B}^2=\operatorname{Tr}\big(\rho_B^\alpha X^*\rho_B^{1-\alpha}X\big),\quad 0\le\alpha\le1 .
\]
Take the finite-rank physical projection \(X=|v_h\rangle\langle v_h|\), which is selfadjoint. Its squared norm is at most \(Z^{-1}e^{-B(e_{j+1}-d_j)}\). The spectral corner \(P_h[X,F]P_l=XF P_l\) is orthogonal to the opposite corner in every one of these Hilbert products, since both spectral projections commute with \(\rho_B\). Orthogonal corner compression is contractive for each norm. The corner's squared norm is at least
\[
 (16Z)^{-1}\exp\{-B[(1-\alpha)e_{j+1}+\alpha e_j+d_j]\}.
\]
This follows by factoring the rank-one norm, retaining the matrix element \(\langle v_h,Fv_l\rangle\), and applying lower spectral weight bounds within the two windows. The opposite corner \(P_l[X,F]P_h=-P_lFX\) has the same estimate with \(\alpha\) and \(1-\alpha\) exchanged. Therefore, *uniformly for every* \(\alpha\in[0,1]\),
\[
 \|[X,F]\|_{\alpha,B}^2 / \|X\|_{\alpha,B}^2
 \ \ge\ \frac1{16}\exp\{B(\Delta_j/2-2d_j)\}\ \longrightarrow\ \infty .
\]
There is no unsigned overestimate in the obstruction: the two signs lie in distinct orthogonal physical spectral corners. In the balanced norm the multiplication on either side is already unbounded; at the unilateral norm one side is contractive and the other carries the obstruction. The same uniform lower bound also holds after integrating the **squared** norms over \(\alpha\) to obtain the [canonical Kubo–Mori–Bogoliubov norm](https://math.camden.rutgers.edu/files/Toth_036.pdf#page=3). A fixed corresponding shifted energy constant in H cancels in \(\rho_B\) and in the ratio. Refinement, cooling and broadening volume are not needed, and no one-sided resource or scattering assumptions enter.

## 4. Scientific decision and boundaries

The [signed classical cancellation](2026-12-12-wilson-signed-coherent-energy-front.md) uses ordinary products and an unweighted gradient–divergence adjoint pair before committing to spatial weights. For the quantum problem, a proof that merely treats each bounded factor encountered in those manipulations as bounded on a single original Gibbs operator Hilbert space would require a false step even for F above. Multiplication by a plaquette is harmless in operator norm and can nevertheless move high-to-lower energy with much larger Gibbs weight. This is an actual compact interacting Wilson obstruction, not only an abstract 2×2 or temperature-zero example. It remains possible that the literal stress response has special energy-weighted cancellations. The current test vectors are finite-rank but not local stresses, their energy differences diverge rather than approach the cone, and the result does not rule out local uniform bounds for the particular commutator generated by the source. It does not classify signed Gibbs derivatives of the interacting state at low Bohr frequency. The adjoint proof never drops the total normalization or treats field rarity as relative suppression.

Next pursue a genuinely **source-restricted two-sided thermal budget**, or direct amplitude control using the existing [original signed four-copy corner estimate](2026-12-12-wilson-signed-source-color-retention.md), rather than a uniform Gibbs multiplier bound. Preserve the same physical period, the full common-energy center and exact stress normalization. Maxwell oscillator analogues also have unbounded thermal multiplication for suitable high-to-low probes, so this is a proof-mechanism obstruction, not evidence of interaction-induced mass. Log-soft/hidden spectra, on-cone neutral propagation, coherent/stochastic background costs and the first inverse-5/2 moment remain open.

[Reproducible controls](verify-wilson-quantum-thermal-flux-obstruction.mjs): SU(2) character recurrence, finite bounded-coupling ladder-window comparisons, explicit Gibbs amplification factors and finite positive logarithm form checks. These verify ingredients, not a simulation of the full interacting 4D theory or external peer review.
