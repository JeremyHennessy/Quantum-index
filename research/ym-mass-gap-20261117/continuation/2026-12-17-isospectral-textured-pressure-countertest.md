# Identical fully textured pressure, different positive vacuum source thresholds

December 17, 2026 UTC · Track A C/D1 · base 17f32035ccec495765bb3e3465958a4e224ad16e. Exact local interacting neutral comparator, not Wilson.

**Falsification.** Even knowing the full finite-volume spectrum under **every static spatially varying two-coefficient source deformation**, at all temperatures and to all derivative orders, need not determine whether the complete signed source has a positive vacuum threshold or a finite inverse fifth frequency moment. There are two positive splits of the same bounded finite-range Hamiltonian. One has a single vacuum source line at frequency 1; the other has positive lines to zero and can fail the inverse fifth moment by exactly a harmonic series, while all strictly weaker power moments are finite. The common Hamiltonian is gapless on this increasing sequence; the first source simply does not see the other light states.

## 1. An exact three-state pencil

Let 0<q<1 and D=diag(0,q,1) on states 0,1,2. Call X_ij the real symmetric matrix unit connecting i and j. Consider

    A = X_02,
    B = sqrt(q) X_01 + sqrt(1-q) X_12.

Both have norm 1. For arbitrary real x,y and spectral parameter lambda put d_i=lambda-x D_ii. The determinants of lambda I-xD-yA and lambda I-xD-yB are, respectively,

    d_0 d_1 d_2 - y² d_1,
    d_0 d_1 d_2 - y² [q d_2 + (1-q) d_0].

They coincide identically since d_1=q d_2+(1-q)d_0. The missing cubic edge product is zero in both cases. The equality is for every matrix-pencil parameter, not a Taylor truncation or approximate agreement. Yet the respective positive vacuum measures at x=1,y=0 are delta_1 and q delta_q. In particular the zero-temperature inverse-first moment agrees exactly (both 1), while the inverse-fifth moments are 1 and q^(-4). Both signed marks are centered and have zero stationary component for distinct energies. Kubo's [static/dynamic response context](https://doi.org/10.1143/JPSJ.12.570) is cited for background; the present comparison follows directly from the determinants and the actual matrix elements.

## 2. Positive signed deformations of a genuinely coupled lattice

On a finite periodic chain (or cubic torus) give each site a four-state space with active sector 0,1,2 and one closed state. Let Q_i be the active flag. The onsite term D_i is the above diagonal with parameter q_i on active, and energy 2 on closed. Use H=sum_i D_i+J sum_<ij>(Q_i-Q_j)^2 for a fixed J in (0,1]. For each site define C_i=I+D_i+(J/2)sum_{j~i}(Q_i-Q_j)^2. Then sum C_i=H+VI. Extend each A_i,B_i by zero on closed and write F_i^±(M)=(C_i±M_i)/2 for M=A or B. Both parts are positive, because C_i>=I and the marks are norm one. Every interaction, energy and source bound at a site is uniform in the volume and the q_i. The actual original Hamiltonian at the reference point, after the same harmless scalar, is H for both choices.

For arbitrary positive and site-dependent a_i,b_i, the tilted operator is sum_i [a_i F_i^+(M)+b_i F_i^-(M)]. In a fixed flag sector the bond energies are numbers, identical in both cases even after unequal site tilts. The nontrivial remaining onsite operators are x_iD_i+y_iM_i with x_i=(a_i+b_i)/2, y_i=(a_i-b_i)/2 (and the same scalar). Their full spectra agree by Section 1. Summing the spectra of the independent active factors in each flag sector and then taking the direct sum over all flags proves exact spectral agreement of the full tilted lattice. This includes log partition functions for every positive period, ground energies, all static spatially textured derivatives, and the homogeneous opposite tilt a_i=e^{u_i}, b_i=e^{-u_i}; its signed derivative is precisely M_i. The nonzero bond term couples the active flags, which also determine where the source acts, so the result is not obtained by adding a spectator partition factor. The operator is still a block-diagonal flag model, not a claim of generic noncommutative propagation.

At the reference point the vacuum is unique and all sites are active in state 0. For M(k)=V^{-1/2} sum_i exp(ik·i) M_i, different excited sites are orthogonal and no mark moves a flag. The actual vacuum Bohr measure is delta_1 for A and V^{-1} sum_i q_i delta_{q_i} for B, for every momentum. No subtraction, normalization by an arbitrary small number, or kinetic-label/physical-energy identification is involved. No time-dependent textured fields are matched: their noncommuting histories can distinguish the two sources.

## 3. One sequence with exactly the logarithmic borderline

Set q_j=2^{-j} and p_j=2^{-(4j+floor(log2 j))} for j>=1. The sum of the p_j is <1. On a torus of side a multiple of 2^{4m+floor(log2 m)}, assign exactly fraction p_j of the sites to q_j for 1<=j<=m and put the residual fraction at q=1/2. This uses only rational fractions and a fixed local dimension. No translation invariance of the site parameters is asserted in this mixed sequence (the single-q exclusion is translation-invariant). The positive measures converge weakly since the unassigned tail mass tends to zero; the explicit formula does not rely on an interchange of an unbounded moment with a weak limit. For B the contribution of class j to the inverse fifth frequency moment is p_j q_j^(-4)=2^{-floor(log2 j)}. Each dyadic block of j contributes exactly 1. For every r<5 the extra factor 2^{-(5-r)j} makes the inverse-r moment finite. The A measure is unchanged with threshold 1. Under the explicit pushforward s=omega² the inverse-5/2 moments therefore separate in this comparator. This is not an identification of the comparator with the normalized Wilson sigma.

## 4. Research pivot and verification

The [smooth-pressure countertest](2026-12-16-smooth-pressure-soft-line-countertest.md) kept static pressure derivatives uniformly controlled while a soft moment diverged. Here the entire static textured data are identical, including the known partition functions and zero-temperature tilted spectra, and a second source actually has a positive line threshold. Therefore improving the accuracy, derivative order, or spatial texture of **static pressure alone**, even with an exact positive-action split and bounded local source, cannot resolve D1. This is complementary to the [finite-temperature identifiability test](2026-12-16-finite-temperature-vacuum-identifiability.md), which matches fully time-resolved data at finitely many periods; the present test does not match time-resolved data. A Wilson-specific dynamic or source-weighted retained comparison could exclude this mechanism. Use the actual two-time positive band to examine exterior contributions or actual energy-resolved weights, not another pressure differentiation certificate. Maxwell, sign cycles and coherent/rare effects remain separate controls; the example itself retains hidden neutral states and a logarithmic borderline. No Wilson upper/lower bound, inverse-moment closure, gap or scientific priority claim.

[Reproducible separate check](verify-isospectral-textured-pressure-2026-12-17.mjs): exact integer trace-power reassembly of the three-state pencils and multiple coupled flag blocks, independent of symbolic determinant expansion, plus rational finite-volume allocation and the inverse-moment arithmetic. This is internal verification, not external review.
