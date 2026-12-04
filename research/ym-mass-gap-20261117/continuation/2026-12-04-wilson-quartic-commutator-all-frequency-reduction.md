# All-frequency removal budget for the matched quartic double commutator

December 4, 2026 UTC · Track A C/D1 · initiated at `c83cf397fed25aef6ba63a1156aa2a699a9cf4da`; reconciled with `01e71da6208ad2b60b0f824d9cb75af8a63780c1`. The [matched quartic packet](2026-12-04-wilson-matched-quartic-commutator.md) isolates a double commutator and pays its balanced resolved soft bin. Here its **entire** original-period four-frequency response is bounded without balanced/unbalanced conversion, and in fact by an exact multiple of a weaker two-frequency response. Retain the concurrent [relative band diagnostic](2026-12-04-actual-wilson-quartic-band-relative-mass.md) and [eight-cut rank](manuscript-partial-color/EIGHT-CUT-QUARTER-RANK-2026-12-04.md) unchanged. This is not another microscopic band asymptotic. It is a physical-spacing estimate for one exactly identified term of the actual interacting comparator.

## 1. Exact unbalanced thermal identity

Use the original finite compact isotropic SU(2) Wilson transfer A=T/||T|| on the physical gauge-invariant slice, with lattice spacing a>0 and Z_N=Tr A^N. Let S=S_v be the real bounded spatial multiplication mark sum_p v_p x_p of the matched report, centered by its actual one-slice thermal mean; centering does not change the commutator. Let gamma be that report's exact temporal aligned regression coefficient. Its two-step normalized correction is C_0=-gamma[A,[A,S]]. Add g>=1 genuine blank steps at both ends:
    P_C=A^g C_0 A^g,     P_S=A^(g+1) S A^(g+1),
    h=2+2g, b=ah, N=M h, M>=9, L=Na.
Both are genuine signed blocks of the same length. P_S is a single centered spatial mark at the middle slice of an otherwise blank block. P_C is a signed sum of middle and shifted slice marks within the original block. There is no fractional transfer time, modification of the action, or frequency-dependent source replacement.

For unequal positive eigenvalues l=lambda_hi>lambda_lo=l u, set u=exp(-a omega), r=u^h. The eigenpair coefficient of P_C is -gamma l^h u^g(1-u)^2 S_ij. The lower-endpoint thermal factor of the [four-frequency certificate](2026-12-04-native-four-frequency-inverse-seven-certificate.md) therefore gives exactly
    lambda_hi^(N-2h) |(P_C)_ij|² / Z_N
       = gamma² lambda_hi^N u^(2g)(1-u)^4 |S_ij|² / Z_N.
Both orientations agree by self-adjointness. Equal energies contribute zero. Notice the power of the *larger* eigenvalue is N, not N-2h: all source blank powers have been accounted for. Consequently no exponential factor in L omega is needed to convert a balanced norm. For each integer 0<=ell<=2g,
    sum_(hi>lo) lambda_hi^N u^ell |S_ij|² /Z_N <= C_S(ell),
    C_S(ell)=Tr(A^(N-ell) S A^ell S)/Z_N.
C_S is the actual connected one-slice correlation, with the original mean subtraction. Its full ordered trace contains the displayed nonnegative sum. C_S(0) is the thermal variance, not a vacuum norm. For ell>0 this is a genuinely separated slice test.

## 2. All-frequency physical envelope, including ultra-soft transitions

Let z_j=4 sin²(pi j/M), D_j=(1-r)^2+r z_j. The established positive four-frequency kernel is
    K4(omega)=b^7 (1-r^M)(1-r²)r²/(2 prod_(j=1..4) D_j).
Write y=L omega. Its known global upper is 4096 omega^-7. When y<=1, r>=exp(-1), z_j>=16/M² by the sine bound on [0,pi/2], 1-r^M<=y, 1-r²<=2y/M. Therefore K4<= (e/16)^4 L^7 y² in that region. Combining gives
    K4<=4096 L^7 min(y²,y^-7)
for all omega>0. Since (1-u)^4<=a^4 omega^4,
    K4 (1-u)^4 <=4096 a^4 L³ min(y^6,y^-3).
The exact identity in section 1 now yields, for every eligible ell,
    I4(P_C) <= 8192 gamma² a^4 L³ C_S(ell).
The same upper restricted to 0<omega<=epsilon<=1/L gains (L epsilon)^6; the part omega>=R>=1/L costs at most 8192 gamma² a^4 R^-3 C_S(ell). These are all-common-energy, original-period bounds. The factor two is the two-orientation convention of the original certificate. No new uniform control of the common energies is presumed.

The earlier marked moments and triangle inequality give C_S(0)<=C beta^-2 W_v², W_v=sum_p |v_p|, with |gamma|<=C/beta. Thus the earlier soft-bin order C a^4 L³ beta^-4 W_v² extends to the full positive four-frequency statistic. With an explicit running prefactor alpha, replace the right side by alpha² times that bound. At fixed L it vanishes whenever |alpha| a² W_v / beta² ->0. For alpha=O(a^-2) and bounded W_v this holds at beta->infinity. It is not enough for arbitrary native a^-4 amplification with bounded W_v. If genuine guards satisfy 2ga>=tau>0, use ell with a ell near a fixed positive physical delay instead: the error is at most 8192 a^4 L³ times the actual separated correlation of alpha gamma S. Thus a qualified uniformly bounded normalized separated spatial correlation would pay this correction at fixed L without assuming a coincident normalized variance. This is conditional and does not identify the actual native normalized spatial component.

## 3. Exact reduction to two Matsubara frequencies

Use precisely the first two nodes of the same original period and same block length. Define the two-frequency test I2(P) by minus the first divided difference of b times the original susceptibility in the variable z_j/b². The geometric sum from the four-frequency report gives its positive kernel
    K2(omega)=b³ (1-r^M)(1-r²)/(2 D_1 D_2).
The coincident contribution and all equal-energy terms cancel exactly as for I4. No reconstruction of susceptibility from an arbitrary changed action is used. This is the elementary inverse-three analogue: on 4pi/L<=omega<=1/b, D_j<=2(b omega)^2, 1-r²>=2 b omega exp(-2) and 1-r^M>=1-exp(-4pi), so K2>=c omega^-3. On all positive omega the usual small/large b omega estimates give K2<=C omega^-3. Identifying a continuum inverse-three moment requires the corresponding ordered-limit qualification, not this scalar identity alone.

In the same unequal pair,
    (P_C)_ij = -gamma (1-u)^2/u (P_S)_ij.
Their spectral measures have exactly the same lower-endpoint thermal weight. Therefore the ratio of I4 to I2 **per squared spatial entry** is
    gamma² b^4 u^(2h-2)(1-u)^4/(D_3 D_4)
    <= gamma² b^4 u^(2h-2)/(1+u+...+u^(h-1))^4
    <= gamma² a^4.
The last step is arithmetic-geometric mean on h positive numbers with product u^(h(h-1)/2). No inverse of the full transfer or high-label cutoff occurs. Summation proves the exact inequality
    I4(P_C) <= gamma² a^4 I2(P_S).
Including any real alpha is equivalent to putting alpha gamma into the spatial comparator. In particular if a uniform original-period inverse-three certificate for that normalized spatial comparator can be paid along an ordered or simultaneous sequence, the isolated commutator error vanishes as a^4 without the L³ factor. This is a weaker **target**, not a new bound on that spatial certificate.

For any remaining signed packet R with the same clock and support, the positive four-frequency quadratic form is a weighted squared matrix norm. Hence
    |sqrt(I4(R+P_C))-sqrt(I4(R))| <= sqrt(I4(P_C)).
This preserves interference in the complete signed packet; it is not an assumption of spectral orthogonality or cancellation of the retained coupling derivative and mixed spatial term. In the earlier matched decomposition the temporal residual also retains its own explicitly paid (but physically insufficient) bound. The remaining joint term must still be estimated in its actual physical normalization.

## 4. Sharpness limitation and executed evidence

The L³ price cannot be removed from the variance-only bound purely by scalar calculus. For example fix h=4, g=1, take M->infinity and an unequal pair with omega=1/L. The ratio K4(1-u)^4 u^(2g)/(a^4 L³) tends to (1-exp(-1))/prod_(j=1..4)(1+(2pi j)^2)>0, using the exact kernel formula. A two-state transfer diag(1,exp(-1/N)) with S the symmetric off-diagonal unit matrix and Z_N=1+exp(-1) has C_S(0)=1 and a fixed nonzero one-sided thermal fraction 1/Z_N. Thus no purely universal sharper period power follows from a static variance bound. This is an abstract positive spectral control, not a Wilson counterexample or a physical mass statement.

The [fixture](verify-wilson-quartic-commutator-all-frequency-reduction.mjs) executed 4,974 exact rational assertions (including arbitrary nonnegative extra nodes, geometric sum, AM-GM inequality, exact two-orientation thermal accounting, and degeneracies) and 1,178 floating-point checks of actual Matsubara nodes and the comparison envelopes. The maximum sampled four/two kernel ratio after the a^4 factor is 0.997455006457; this is not a certified maximum. The exact bound is one by the proof. The sharpness scalar limit is 4.35938838463e-10, approached at M=8192 by 4.35939478578e-10. The analytic argument, not the sampled ratios, is the certificate candidate. No Wilson ensemble simulation, independent mathematical review or external novelty audit was performed.

## Decision

One term of the true matched comparator now has a full-spectrum physical-spacing budget, including ultra-soft frequencies and the actual original period. This permits its removal in eligible normalized separated tests under explicitly stated conditions. It does not justify a subtraction of the whole quartic source, assign the native stress coefficients, pay the surviving joint spatial/coupling-derivative response, or establish the critical inverse moment or mass gap. Next test whether the remaining joint source admits a source-preserving physical-delay estimate; in particular qualify the normalized spatial test instead of assuming its inverse-three moment. No new scheduler, publication, external contact, Phase 15, frozen manuscript or main changes.
