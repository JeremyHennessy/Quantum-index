# Separated signed Wilson electric action: an actual plaquette–rectangle frame

2026-12-12 UTC · Track A C/D1 · exact base 730425f0aa73fd2ba19207dbcbca3c0e3c2e6e1d. Original isotropic SU(2) Wilson transfer, fixed spatial regulator. This concerns the bare temporal-action sector, not identification with the entire physically normalized stress.

**Result.** Every nonzero real signed temporal plaquette weight on a fixed ordinary spatial torus has genuine separated nonstatic weight at sufficiently small positive coupling, with the original magnetic factors present. The assertion also holds at every other finite positive coupling outside at most a discrete set for that fixed torus. At strong coupling a contact-free midpoint source norm squared has a lower bound \(c\beta^{10}\|w\|_2^2\). There are nonzero signed weights for which every elementary plaquette test vanishes; on the stated even tori \(\beta^{10}\) is the correct order for exactly those plaquette-blind weights. This is a bound on the **visibility** of the electric source, not decay, sign control for the full mixed source, or a physical mass-gap bound.

## 1. Keep the original marked transfer and subtract only constants

Work on the gauge-invariant \(L^2\) space of spatial edge fields on a fixed three-dimensional torus with each side at least 5, no short aliases, and all Wilson couplings \(\beta>0\). Use the original positive Wilson site transfer [Lüscher, §II](https://bib-pubdb1.desy.de/record/396349/files/7611148.pdf#page=7):
\[
 T=M C M,\quad M=e^{-\beta S_{\mathrm{sp}}/2},\quad
 S_{\mathrm{sp}}=\sum_p (1-\chi_1(U_p)/2).
\]
The tensor central kinetic convolution \(C\) is divided by its trivial single-edge eigenvalue, a scalar convention only. Its eigenvalues on edge highest weight \(n\) are \(k_n=I_{n+1}(\beta)/I_1(\beta)\). Let \(\Lambda,\Omega\) be the positive principal eigenpair, \(\|\Omega\|=1\), and \(K=T/\Lambda\), \(Q=I-|\Omega\rangle\langle\Omega|\). This finite compact positive heat has a simple Perron eigenvector; the normalization is not an adjustable relative-coupling fit. The transfer is injective on the physical space because the kinetic coefficients are positive and \(M\) is positive and invertible at fixed regulator.

Mark one genuine time step by the real signed sum
\[
 J_w=\Lambda^{-1}\,\text{original step with insertion}\ 
             \beta\sum_{e} w_e(1-\tfrac12\Re\operatorname{Tr}U_{0e}),
\quad w_e\in\mathbb R .
\]
Do not make a spatial multiplication replacement. Use the polar unitary of \(C^{1/2}M/\sqrt\Lambda\) and write \(\xi=C^{1/2}M\Omega/\sqrt\Lambda\); then \(\|\xi\|=1\). The [earlier direct temporal-action identity](2026-12-02-actual-temporal-action-not-contact.md) holds by linearity for these real coefficients, even though its noncontact proof used nonnegative weights:
\[
 q_w=QJ_w\Omega,\qquad
 \|K^{-1/2}q_w\|^2=\operatorname{Var}_{\xi}(D_w),\qquad
 D_w(\vec n)=\sum_e w_e\,d_{n_e},\quad
 d_n=\beta\partial_\beta\log k_n .
 \tag{1}
\]
Here \(K^{-1/2}\) is evaluated on the displayed source domain, not assumed bounded. The proof differentiates each actual kinetic factor with the magnetic \(M\) held fixed and subtracts its scalar trivial coefficient times \(K\). That scalar affects no off-diagonal transition. Factorial decay makes \(D_w\xi\) a legitimate vector. In particular \(d_0=0\), \(d_1>0\) for all \(\beta>0\) and \(d_1\to1\) at small \(\beta\). For the strict sign one can use the Riccati Bessel proof in the cited predecessor; for uniform small-\(\beta\) estimates the [Bessel recurrence and derivative](https://dlmf.nist.gov/10.29) give \(d_n=n+\beta(I_{n+2}/I_{n+1}-I_2/I_1)\), hence \(|d_n|\le n+2\) for \(0<\beta\le1\). The normalized spectral labels \(\vec n\) here are used only in the source on the right of (1); they are **not** physical energies.

## 2. Magnetic dressing supplies both needed loop amplitudes

For a simple fundamental spatial loop \(\ell\), \(L_\ell=\chi_1(U_\ell)\) has Haar norm one. It is a simultaneous kinetic degree eigenvector with label 1 on its edges and 0 elsewhere. Distinct edge sets give orthogonal loops, since one can integrate an edge present in only one factor. For every elementary plaquette \(p\) and every planar \(1\times2\) rectangle \(R\), we now show
\[
 \langle L_p,M\Omega\rangle=\tfrac12\beta+O(\beta^2),\qquad
 \langle L_R,M\Omega\rangle=\tfrac18\beta^2+O(\beta^3)
 \qquad(\beta\downarrow0).
 \tag{2}
\]
Implied constants may depend on the fixed spatial torus.

At a vertex touched by positive edge labels a physical invariant needs at least two such incident edges. Their finite support graph therefore contains a cycle, and nonaliasing requires at least four distinct edges. The [positive Bessel series](https://dlmf.nist.gov/10.25.E2) gives \(k_n\le\beta^n\) for \(n\ge1,\ 0<\beta\le1\): bound the numerator by \(e^{1/4}(\beta/2)^{n+1}/(n+1)!\) and the denominator below by \(\beta/2\). With \(\Pi_0=|1\rangle\langle1|\), \(\|C-\Pi_0\|\le\beta^4\) on the invariant space. Thus \(T=|M1\rangle\langle M1|+O(\beta^4)\) with \(\|M\|\le1\). The top eigenvalue stays above \(\|M1\|^2\), which tends to 1 at this fixed torus. Project its eigenvector equation orthogonally off \(M1\) and use positivity of its overlap with \(M1\) to get
\[
        M\Omega=M^2 1/\|M1\|+O_{L^2}(\beta^4).
\]
This is a norm estimate at a finite regulator, not a simultaneous large-volume expansion.

The nonconstant factor of \(M^2\) is \(\exp((\beta/2)\sum_p\chi_1(U_p))\), times a scalar \(1+O(\beta)\). A distinct plaquette gives zero first-order pairing by edge Haar integration, and the self-pair has norm one. For a rectangle the first-order coefficient vanishes. At second order shifting the center sign of any individual edge shows that a pair of plaquettes can pair with the rectangle only when its mod-two boundary equals the six-edge rectangle. The two plaquettes must share exactly one edge, and the only such pair with that planar boundary is the natural subdivision. The two orders of the pair cancel the Taylor factorial. Integrating the internal link gives \(\frac12\chi_1(U_R)\) by fundamental matrix orthogonality, and outer pairing therefore contributes \(1/2\). The coefficient is \((\beta/2)^2/2=\beta^2/8\). This proves (2) without assuming entrywise magnetic positivity in an arbitrary spin-network basis or extrapolating from a noncompact limit.

Consequently
\[
 |\langle L_p,\xi\rangle|^2\asymp\beta^6,\qquad
 |\langle L_R,\xi\rangle|^2\asymp\beta^{10},
 \tag{3}
\]
using the true kinetic factor \(k_1^{|\ell|/2}\) before squaring, \(k_1\sim\beta/4\), and \(\Lambda\to1\). The constant vector has strictly positive overlap with \(\xi\) and its squared overlap is bounded below for sufficiently small \(\beta\).

## 3. All signed weights and a sharp failure of the plaquette-only test

Write \(S_\ell(w)=\sum_{e\in\ell}w_e\) with no orientation sign: the time-edge mark goes by representation magnitude. Choose, for each spatial edge \(e\), two coplanar adjacent plaquettes \(p,p'\) sharing \(e\), and their outer rectangle \(R\). The exact frame equality is
\[
      2w_e=S_p(w)+S_{p'}(w)-S_R(w).
\]
Each plaquette can enter this construction only for an edge incident to it and each chosen rectangle has one internal common edge. Squaring and summing therefore gives \(\|w\|^2_2\le C(\sum_p|S_p(w)|^2+\sum_R|S_R(w)|^2)\) with a uniform finite-incidence constant. The distinct loops are orthogonal joint eigenvectors of \(D_w\) with eigenvalues \(d_1 S_\ell(w)\). Expand \(\operatorname{Var}_\xi D_w\) in a joint spectral basis containing the constant and these loops; the identity \(\tfrac12\sum_{ij}p_ip_j(d_i-d_j)^2\) keeps at least the terms between the constant and each loop. Equations (1)–(3) give
\[
       \operatorname{Var}_\xi(D_w)\ \ge\
            c\left(\beta^6\sum_p|S_p(w)|^2+\beta^{10}\sum_R|S_R(w)|^2\right)
       \ \ge\ c'\beta^{10}\|w\|_2^2 .
 \tag{4}
\]
This argument does not require common signs, nondegeneracy of excited energies, or a coercivity conjecture.

If all spatial lengths are even and at least 6, \(w_e=(-1)^{x_1+x_2+x_3}\) for each positively stored edge based at \(x\) is a nonzero example with every \(S_p=0\). More generally on these tori, for any \(w\) with every \(S_p=0\), the upper order in (4) is also \(\beta^{10}\|w\|_2^2\). Indeed total degree 4 on the invariant space consists only of elementary simple cycles with constant fundamental labels, hence \(D_w=0\) there. Degree 5 is absent: a support with 5 edges and minimum degree 2 would either give an odd 5-cycle or a 4-cycle and a surplus edge with no permissible new endpoint or chord on a bipartite simple grid. A 4-edge support close to degree 5 cannot do so because equal labels on the valence-two cycle make its total degree a multiple of 4. The constant is likewise killed. On total degrees \(g\ge6\), \(\|D_w C^{1/2}\|\le C\|w\|_\infty\sup_{g\ge6}g\beta^{g/2}\le C'\|w\|_\infty\beta^3\). The preceding expansion shows that the degree-\(\ge6\) component of \(M\Omega\) has norm \(O(\beta^2)\); its linear term is only a sum of elementary plaquettes. Hence \(\|D_w\xi\|\le C \beta^5\|w\|_\infty\), proving the upper. This is sharpness for a stated finite regulator and source norm, not for physical-time decay.

## 4. Genuine separated consequence, and why it does not settle the trace

At fixed lattice the bounded positive kernel and multipliers form an analytic operator family for \(\beta>0\); the isolated simple \(\Lambda\) and the positive unit \(\Omega\) are locally analytic by the Riesz projection, with sign fixed by \(\langle1,\Omega\rangle>0\). By (2) each of finitely many plaquette and rectangle amplitudes is a nonzero analytic function; their joint exceptional set is a finite union of discrete zero sets in \((0,\infty)\). Off that set every \(w\ne0\) has some \(S_\ell(w)\ne0\), \(\langle L_\ell,\xi\rangle\ne0\), and \(q_w\ne0\). There is no asserted uniform lower bound as \(\beta\to\infty\) or as lattices change. This argument uses the actual magnetic factor: if it is removed identically the positive vacuum is constant and the same site classification misses all these excitations.

In the true stationary vacuum, two **nonoverlapping** copies of the edge mark with \(\ell\ge0\) entire intervening steps have connected pairing \(\langle q_w,K^\ell q_w\rangle>0\) by injectivity. On the finite original periodic trace the same nonzero vacuum-to-excited matrix element contributes a strictly positive dynamic weight to the repeated mark on nonoverlapping blocks, for any genuine original period that accommodates them. Zero-Bohr blocks and thermal return terms are not counted as this example. The norm in (4) is a \(K^{-1/2}\)-weighted source norm; it gives no lower bound at a specified positive physical delay. It is not a width or threshold estimate for the signed \(T^{00}\)–trace pair or its physical shell.

The [earlier one-link stationary Gram and contact projection](2026-12-01-signed-packet-contact-projection.md) already exhibited the two-link staple-angle mechanism used in the [recent finite-period electric floor](2026-12-12-wilson-electric-innovation-floor.md). The latter's scope here is the pure temporal-link summation in the actual half bridge, robust to adding spatial-only terms; it is not a claim of a new local Gram principle. Both contact estimates are separate from the **nonoverlapping** effect above. Massless Maxwell, gapless log-soft spectra, hidden modes and neutral spin configurations remain allowed by the present visibility result, as do cancellations from the complete magnetic/temporal combination. The next test is to bound the original mixed stressed matrix element at fixed physical energy and momentum while preserving relative exterior effects, not another bare finite-regulator activation order.

[Reproduction](verify-wilson-signed-electric-rectangle-frame.mjs): 1,024 exact internal Haar quadratic identities and 1,024 rectangle coefficient checks using an exact degree-two quaternion rule; 5,772 original edge-frame and unique rectangle-boundary checks over even and odd tori, six signed fixtures and two explicit plaquette-blind patterns. None substitutes for the perturbation argument or external referee review.
