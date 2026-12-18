# The actual sampled Wilson crossing: large reduced weights, vanishing normalized iterated contribution

December 18, 2026 UTC · Track A/C–D1 · even periodic \(L^3\), compact \(SU(2)\), strong-electric Hamiltonian. At every actual periodic body-diagonal momentum sufficiently near the continuous \(E\)-sector crossing, the two appropriate Wilson energy branches have a nonzero leading dissipative inverse-fifth contribution. Its precise fixed-box, \(u\downarrow0\) formula has the full Gibbs denominator. After that limit, the sum over the near-crossing diagonal fibers tends to **zero** as \(L\to\infty\) at fixed positive thermal period, despite a growing partition-multiplied signal. This rules out promoting the finite-order effect to a fixed-period normalized divergence by that order of limits. It is not the physical refinement or a result on the full Brillouin zone.

## 1. Actual periodic fibers and the original source

Use the [complete quadratic \(E\) symbol](2026-12-18-wilson-diagonal-E-crossing.md) and [actual nonzero quartic interaction](2026-12-18-wilson-crossing-quartic-nonzero.md). On the positive body diagonal near \(q_*=\arccos(8539/20505)\), let \(\lambda_f(q)=d\) be the flat eigenvalue and \(\lambda_d(q)\) the simple other eigenvalue in the \(E\) multiplicity space continued through the crossing. Write \(\delta(q)=\lambda_d(q)-d\). The two multiplicity branches are separated from the other three in a fixed neighborhood and \(|\delta(q)|\asymp|q-q_*|\). The spatial \(E\) irrep counts twice; the flat and dispersive projections each have rank two within the translation fiber. Their separate projections extend analytically on the diagonal through \(q_*\) because the flat coordinate is exactly dark throughout the line at quadratic order and the dispersive eigenvalue is simple on its fixed orthogonal complement there. No signs from unrelated irreps enter. The actual finite Laurent \(D_*(q)\) is common to the sufficiently large even boxes. Consequently, on some fixed interval \(J\) around \(q_*\),
\[
 0<c\le M(q):=\|P_f(q)D_*(q)P_d(q)\|_{\rm HS}^{2}\le C .
\]
The lower bound follows from the exact nonzero coupling at the center and continuity, not from fitting near-degenerate eigenvalues on a grid.

Consider one actual \(q=2\pi j/L\) in \(J\), and take \(t=u^2\downarrow0\) **with \(L\) fixed**. There is no exact grid resonance (proof below). The exact continued branches have positive separation \(\omega=t|\delta(q)|+o_{L,q}(t)\), and their cross-projection rest-mark norm squared is \((16/V)t^4 M(q)+o_{L,q}(t^4)\), \(V=L^3\). Indeed the original field in the parallel frame is \(2uG'/\sqrt V\) up to sign. The commuting subtraction \(2(G-9I)\) from \(uG'\) leaves \(2t^2D_*+O_L(t^3)\) before that prefactor. Exact spectral projections tend to the respective quadratic projections on this fixed fiber; Kato transport is used only at the actual allowed coupling on this finite box ([Kato, II §§4,6](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=122)). Neither the coupling nor the limiting energy of a state is inferred from a truncated discrete momentum count.

Put \(Z_L^0(B)=\operatorname{Tr}_{\rm Gauss}e^{-BK}\), for any **fixed** positive original thermal period \(B\). The two branches converge to actual energy 9 as \(u\downarrow0\); their individual Gibbs factors converge to \(e^{-9B}/Z_L^0(B)\). Bounded perturbation at fixed \(L\) and trace-class \(e^{-BK}\) justify the partition limit by ordered eigenvalue bounds (the spatial action's scalar shift cancels in probabilities). For the positive frequency count that takes each pair once, its normalized dissipative factor is \(p_{\rm lower}(1-e^{-B\omega})\). Thus the contribution of this pair of irreps satisfies the **exact iterated inner limit**
\[
 \lim_{u\downarrow0} I^{\mathrm{cross}}_{5,L,q}(u;B)
 =\frac{16B\,e^{-9B}}{V Z_L^0(B)}
           \frac{M(q)}{|\delta(q)|^4}.
\]
This statement concerns the original signed source and complete original Gibbs denominator. It rules out an actual source-selection cancellation on these nearby sampled pairs, while not requiring the finite-\(L\) spectrum to contain an exactly tuned crossing.

## 2. Exact arithmetic bound for every sampled momentum

Set \(a_*=20505\), \(h=17078\), \(z_*+z_*^{-1}=h/a_*\), \(|z_*|=1\). For every positive integer \(m\),
\[
 R_m=a_*^m(z_*^m+z_*^{-m})\in\mathbb Z,\qquad
 R_0=2,\; R_1=h,\quad R_{m+1}=h R_m-a_*^2 R_{m-1}.
\]
Modulo \(1367\mid a_*\), \(R_m\equiv h^m\not\equiv0\). Hence \(2a_*^L-R_L\) is a nonzero **positive** integer. As \(|1-z_*^L|^2=(2a_*^L-R_L)/a_*^L\), any grid value in \(J\) obeys
\[
 |q-q_*|\ \ge\ L^{-1}|1-z_*^L|\ \ge\ L^{-1} a_*^{-L/2}.
\]
The first inequality is elementary \(|e^{is}-1|\le|s|\), with \(e^{iLq}=1\). This lower bound is exponentially weak in a lattice side, but is already sufficient once the thermal trace is kept. No deep irrationality measure, uniform nearest-point separation, or claim that the quartic-wide annulus contains a sample is required.

At the other extreme, nearest grid points have \(|q-q_*|\le\pi/L\). Consequently the formula multiplied by \(Z_L^0(B)e^{9B}/B\) grows at least as \(c L\) there. Continued-fraction convergents to \(q_*/(2\pi)\) give a subsequence with error \(O(L^{-2})\) and even \(L\), by doubling numerator and denominator when necessary. On that subsequence this reduced expression grows at least as \(c L^5\). These are statements about a partition-multiplied diagnostic, **not** a lower bound of that size on the physical normalized response.

## 3. Full free thermal weight wins in this ordered limit

Place one unit \(xy\)-plaquette at each spatial anchor \((2i,2j,z)\). There are \(V/4\) pairwise edge-disjoint choices on the even torus. For every subset, the product of their normalized fundamental loop characters is a gauge-invariant eigenstate of \(K\) with energy six times its size. Distinct subsets are orthogonal because a plaquette on an unshared link contributes a fundamental factor against the constants. Include the empty subset and sum its independent Boltzmann factors:
\[
 Z_L^0(B)\ge (1+e^{-6B})^{V/4}.
\]
No approximate factorization of the interacting ensemble is used: this is a subset of genuine free physical eigenstates in the \(u\downarrow0\)-first denominator. There are \(O(L)\) body-diagonal fibers in \(J\); insert the lower arithmetic separation into the exact limit. Their summed normalized ordered contribution satisfies
\[
 0\le
 \lim_{u\downarrow0}\sum_{q\in J,\;Lq/(2\pi)\in\mathbb Z} I^{\mathrm{cross}}_{5,L,q}(u;B)
 \le C_B L^2 a_*^{2L}(1+e^{-6B})^{-L^3/4}
 \ \xrightarrow[L\to\infty]{}\ 0.
\]
The factor \(L^2\) uses at most \(O(L)\) fibers, \(V=L^3\), and \(L^4\) from the fourth inverse separation. For fixed period the exponential of the spatial volume defeats even the very weak exponential arithmetic bound. Summation and the \(u\downarrow0\) limit commute only because the fibers in that box are finite. No such interchange is asserted on a growing band of general many-particle states.

## 4. The same upper limit holds for all quadratically split transitions in the zero-slope band

This extension does not require a transverse crossing classification. Use the original rational 22-loop unit-cell basis. The zero-slope projection \(P_0\) is rational (it is the Euclidean orthogonal projection onto a rational matrix kernel). The vacuum-relative quadratic coefficient \(P_0 F_2(k)P_0\), extended by zero on its unused complement, is a fixed rational matrix Laurent polynomial by the [linked coefficient construction](2026-12-18-wilson-excited-linked-quartic.md). For a periodic character \(k=2\pi(j_1,j_2,j_3)/L\), its entries belong to \(\mathbb Q(\zeta_L)\) with \(\zeta_L=e^{2\pi i/L}\). Clearing a **fixed**, volume-independent denominator \(D_0\) makes each entry an algebraic integer; its characteristic polynomial is monic, so each \(D_0\lambda\) is an algebraic integer. Two distinct quadratic eigenvalues \(\lambda,\lambda'\) generate an extension of degree at most \(22^2\) over \(\mathbb Q(\zeta_L)\) by adjoining the two roots in turn.

Now bound every algebraic conjugate of \(D_0(\lambda-\lambda')\) by a fixed absolute constant: an embedding sends \(\zeta_L\) to another root of unity, so all substituted matrix entries are bounded by the fixed sum of absolute Laurent coefficients, and every conjugate root is still an eigenvalue. Enlarge this absolute bound to at least 2. The nonzero integer norm of the difference in the field obtained by adjoining both roots is at least one in absolute value. Dividing out the other at most \(22^2\varphi(L)-1\) bounded factors proves
\[
 |\lambda-\lambda'|\ge c\,e^{-C L}
\]
uniformly over **all** momenta and different quadratic levels in those fibers. Exact coincidences do not enter this claim. No unproved number-theoretic input or spectral spacing at nonzero \(u\) is hidden here.

Using the same fixed-box positive-frequency argument as in §1, each cluster pair split quadratically has its limiting charge bounded by \(C_B e^{C' L}/(V Z_L^0(B))\), since the canonical quartic \(D_*(k)\) also has a uniformly bounded finite Laurent symbol. There are \(V\) momentum fibers and at most a fixed number of pairs in each. Hence the **entire quadratically split part of the bare zero-slope band** has a vanishing normalized contribution in this iterated fixed-period limit, by §3. This does not pay exactly coincident quadratic spaces that can split at higher order, other bands, or bounds uniform in \(u,L,B\); those are genuine distinctions, not discarded small error terms.

## 5. Which joint limit is still missing

A coupling-dependent resolved crossing window has width \(t=u^2\) in momentum (the \(t\delta(q)\) detuning and \(t^2\) mixing must be comparable). A box of radius \(O(t)\) about the three-dimensional crossing contains at most one grid point once \(L t\) is small; the same spacing implies that any such point is on the body diagonal. Its presence is not assured. The presently established admissible interval \(u\le cV^{-4}\) forces \(Lt=O(L^{-23})\). Therefore the continuum annulus integration from a two-level model cannot be justified by the known controlled regime. Nearest-grid and convergent estimates do not make this window dense or provide a remainder small along a tuned \(L,u\) sequence.

The actual nonzero quartic source is now separated from two failed extrapolations: a continuum momentum integral inside an unresolved grid, and treating a partition-multiplied free diagnostic as a full Gibbs signal. This neither excludes an effect in a joint scaling limit nor establishes physical inverse-5/2 summability. The surviving work must control the unmodified source locally in the genuine Gibbs state, or establish a refinable joint regime with a uniform physical remainder and actual sample counts. Do not chase a better rational angle exponent for the ordered fixed-period result: it would not change the conclusion.

[Independent arithmetic fixture](verify-wilson-crossing-sampled-kms-2026-12-18.mjs) verifies 512,338 checks of the modular recurrence, edge-disjoint packing and detailed-balance scaling. It does not simulate Wilson or prove a joint continuum estimate.
