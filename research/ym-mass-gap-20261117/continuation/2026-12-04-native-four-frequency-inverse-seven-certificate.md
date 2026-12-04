# Four original-period Matsubara susceptibilities give a positive inverse-seven certificate

December 4, 2026 UTC. Track A / D1. Base `922d8aa0024960b77e585ede81dd23864344f82e`. Pivot from the [horizontal stochastic obstruction](2026-12-04-wilson-horizontal-weighted-diffusion-obstruction.md) to the physical Wilson transfer. This is an alternative quantitative TEST for the outstanding inverse moment, not the needed interacting upper bound. Unlike the [positive three-time dyadic certificate](2026-12-03-native-positive-three-time-bohr-shell-certificate.md), four time-modulated susceptibilities on one true period control a cumulative resolved inverse-frequency moment. The coincident-block term cancels exactly, and the construction has no absolute endpoint-energy ceiling. Classical inputs are the Lehmann/Matsubara spectral representation (see, e.g., [Bosonic and fermionic frequency transform background, cppdlr documentation](https://flatironinstitute.github.io/cppdlr/latest/background.html)), the finite geometric series and divided differences of the reciprocal function. No novelty claim or independent mathematical referee.

## 1. Actual source, actual period, and four measurable responses

Let T be the positive physical Wilson transfer on a finite compatible spatial regulator, A=T/||T||, and B the entire genuine real signed source block of d steps with its actual coefficients and normalization, expressed in the same vacuum normalization as A. Let g>=1 be a genuine blank padding at each endpoint and set

    h=d+2g,   P=A^g B A^g,   K=A^h,
    N=M h,    Z=Tr(A^N)=Tr(K^M).

Here N is the original integer time period; require compatible pages on which this block partition exists, M>=9. Let a>0 be lattice spacing, b=ah the physical block duration, and L=Na=Mb the original physical period. No fractional steps or new transfer ensemble are used. A zero eigenvalue of A is killed at both endpoints by the genuine blank padding, so work on its positive spectral support. The positive padding keeps the finite-page kernels Hilbert–Schmidt; in particular P is the integrated signed path mark on h actual steps. Its coefficients are not varied with frequency. All statements are finite-page identities or implications conditional on explicitly stated ordered-limit inputs. The requirement N=Mh is a compatibility restriction, not a proved assertion about every sequence of native pages.

For m=1,...,M-1 define the original reflected separated pairing

    C_m = Tr(K^(m-1) P K^(M-m-1) P*)/Z.

The two h-step blocks have disjoint interiors; at adjacent positions their common endpoint slice carries exactly the usual split Wilson weights. At fixed regulator the complete source is a bounded real path mark. Integration with the original Haar measures and gauge projections gives the displayed trace, including at m=1 or M-1; no negative power is taken. The same identities apply to a path mark containing temporal links, not only a slice multiplication. A reflection of the whole mark in its block represents P*. If the mark is reflection even then P=P*. For a general real signed mark retain both orientations throughout. Let F_j, F_j^ref be these two actual marks translated to block j, j=0,...,M-1. Depending on trace orientation, the pairing of F_0 and F_m^ref is C_m or C_(M-m); all cosine sums below are invariant under that reversal.

Take a nonzero discrete temporal mode ell, with theta_ell=2 pi ell/M, and define the real susceptibility

    chi_ell = (1/M) [ Cov(sum_j cos(theta_ell j) F_j,
                         sum_j cos(theta_ell j) F_j^ref)
                    + Cov(sum_j sin(theta_ell j) F_j,
                          sum_j sin(theta_ell j) F_j^ref) ].

All covariances are in the ORIGINAL period and measure. This is the sum of two mixed second derivatives at zero of the genuine log partition function tilted by these indicated signed sums; for a reflection-even source it is the corresponding sum of variances. We use only derivatives at zero and do not compare normalized measures at different tilts. For finite bounded path marks this is elementary differentiation of the actual integral. Translation invariance and cos u cos v + sin u sin v = cos(u-v) give exactly

    chi_ell = C_0^actual + sum_(m=1)^(M-1) cos(theta_ell m) C_m.  (1)

The unknown C_0^actual is the uncentered same-block mixed expectation, not a formal negative-power transfer trace; the constant mean product cancels because sum_(m=0)^(M-1) cos(theta_ell m)=0. Equivalently one can use centered covariances including the true coincident term. The following divided difference also cancels any arbitrary common C_0^actual. There is no assertion of positivity of chi_ell for a general non-selfadjoint signed source.

## 2. Exact positive four-frequency filter

For four distinct nonzero modes choose squared lattice frequencies q_ell=2(1-cos theta_ell), with distinct q_ell; for the resolution estimate use ell=1,2,3,4 and M>=9. Set z_ell=q_ell/b² (squared physical frequency), and define

    I_(b,M) = - sum_(ell=1)^4 [ b chi_ell / prod_(j!=ell)(z_ell-z_j) ]
            = -b^7 sum_(ell=1)^4 [ chi_ell / prod_(j!=ell)(q_ell-q_j) ].  (2)

This is minus a third divided difference. Its coefficients sum to zero, so the same-block contribution in (1) cancels exactly. It also cancels every exactly degenerate energy pair, including a nontrivial thermal diagonal; it does not remove nearly degenerate positive frequencies by fiat.

To see the physical measure, use the genuine eigenbasis A with eigenvalues lambda_i>0 and energies E_i=-a^(-1) log lambda_i. For E_i>E_j put omega=E_i-E_j>0 and r=exp(-b omega). The even cosine sum combines the two orientations with total positive weight

    w_ij = lambda_j^[h(M-2)] (|P_ij|²+|P_ji|²)/Z.
    nu_(b,M)(d omega) = sum_(E_i>E_j) w_ij delta_(E_i-E_j).

If P is not self-adjoint there is no presumed equality of the two terms; both are included. In the matrix element formula for C_m, the frequency-dependent factor is r^(m-1) for one orientation and r^(M-m-1) for the other. Their cosine sums are identical by replacing m with M-m. The weight is genuinely a same-period lower-end-energy weight, not an unweighted transition count. Using the declared padding, its forward component is precisely

    exp[-a(2g E_i+(N-2d-2g) E_j)] |B_ij|² / Z,

the ordinary positive-frequency source weight with reference delay tau=2ga, and the other component is the corresponding weight of B*. This is the delay convention of the [earlier three-time test](2026-12-03-native-positive-three-time-bohr-shell-certificate.md). Every common endpoint energy is retained. Both orientations are nonnegative, so a bound on their sum bounds the forward one.

For 0<r<1 the exact geometric sum is

    S_r(q)=sum_(m=1)^(M-1) r^(m-1) cos(theta m)
          = [(1-r^M)(1-r cos theta)/D_r(q)-1]/r,
    D_r(q)=(1-r)²+r q.

Since 1-r cos theta=(D_r(q)+1-r²)/2, this equals a q-independent constant plus

    (1-r^M)(1-r²)/(2r D_r(q)).

The third divided difference of 1/(c+r q) at four distinct nodes is -r³/prod_j(c+r q_j). This follows by successive subtraction, or direct partial fractions, and is exact including arbitrary signed coefficients in B before taking matrix elements. Therefore

    I_(b,M) = integral_(0,infty) K_(b,M)(omega) nu_(b,M)(d omega) >=0, (3)

    K_(b,M)(omega)=
        b^7 (1-r^M)(1-r²) r² /
                  [2 prod_(ell=1)^4 ((1-r)²+r q_ell)].

At r=1 the geometric sum is -1 for every nonzero mode; thus equal-energy pairs vanish identically, including any degeneracies beyond the vacuum. Zero transfer modes are eliminated by positive padding; the scalar expression has a continuous limit zero as r decreases to zero. All sums and interchanges are legitimate at each finite page: the off-diagonal cosine sums are finite, their individual trace absolute sums are finite, and the resulting spectral weights are nonnegative. The measure has finite mass there by the trace expression with m=1 and its reverse. No uniform coincident bound is inferred. This positive filter is an actual spectral consequence of a finite-amplitude response **derivative**, not a claim that one can infer an energy spectrum from four noisy numbers. The nonnegative formula is analytic; it is not an assumption about signs of sampled susceptibilities.

If an independent spectator factors exactly as K=K_local tensor S and P=P_local tensor S, then at each m the spectator factor in the trace is Tr(S^M)/Tr(S^M)=1. Hence the entire certificate cancels such a spectator even with many high common energies. The same holds in the spectral measure after summing its spectator index. No interacting Wilson factorization is assumed.

## 3. Finite-period cumulative inverse-seven certificate and its resolution

Use the first four modes. On the resolved range

    8 pi/L <= omega <= 1/b

write x=b omega. Then 0<x<=1, q_ell<= (8 pi/M)²<=x², D_r(q_ell)<=2x², r²>=exp(-2), 1-r²>=2x exp(-2), and 1-r^M>=1-exp(-8 pi). Consequently

    K_(b,M)(omega) >= c0 omega^(-7),
    c0=exp(-4) (1-exp(-8 pi))/16 >0.

If the interval is empty the resulting bound is vacuous; for nonempty intervals this is an original finite-period, all-common-energy estimate:

    integral_[8pi/L,1/b] omega^(-7) nu_(b,M)(d omega)
                    <= I_(b,M)/c0.                       (4)

No sum over separate dyadic tests is required for this cumulative finite-period interval. This establishes what a true upper bound on the four measured responses WOULD prove, not that their particular combined value is bounded along Wilson refinement.

For every positive omega there is also the global upper comparison K_(b,M)(omega)<=4096 omega^(-7). Indeed discard q_ell and 1-r^M in the appropriate directions to upper bound K omega^7 by x^7(1+r)r²/[2(1-r)^7]. For x<=1 use 1-r>=x/2, giving <=128; for x>=1 use 1-r>=1/2, r²=exp(-2x), and the finite maximum of x^7 exp(-2x) at x=7/2. The conservative constant 4096 covers both ranges. In particular a finite inverse moment gives a bound on this test on the same measure if that moment is independently paid. No ultraviolet divergence is hidden by an energy cutoff; the filter decays at high omega, although the true source normalization and its measure remain essential.

The continuum-shaped scalar limit at fixed physical L and b=L/M decreasing to zero is

    K_(b,M)(omega) -> (1-exp(-L omega)) omega /
                   prod_(ell=1)^4 (omega²+(2 pi ell/L)²).

This is only a limit of the explicit scalar kernel. A finite-width native source cannot automatically be made into such a vanishing-width block. For a fixed nonzero limiting b, instead take L increasing with b bounded; q_ell tends to zero and the limiting scalar kernel is b^7(1-r²)r²/[2(1-r)^8], asymptotic to omega^(-7) near zero. The resolved lower comparison (4) works in both cases. No passage of the actual spectral measures through these limits follows from the scalar computation alone.

## 4. An ordered-limit sufficient test, not a physical conclusion

Suppose the actual complete signed packet with its reference delay has a qualified positive vacuum-forward frequency limit nu_v on compact subsets of (0,infty), in the program's prescribed ordered limits. In particular the relevant forward measures must converge there in the weak/vague sense needed for compactly supported continuous frequency tests, with enough compatible pages to evaluate (2). Do not infer this from small global Gibbs weight at one regulator or from a formal source symbol. Suppose along those eligible pages b<=b_max, the physical period L tends to infinity in the qualified order, and the actual (2) has a uniform bound C. Then choose any fixed positive-energy compact interval [epsilon,R] with R<1/b_max. For all sufficiently long original periods this interval lies in the resolved range of (4). Test with a nonnegative compactly supported continuous function bounded by omega^(-7) on that range. The bound (4), positivity, and the qualified convergence for each fixed test imply the same bound C/c0 for the vacuum-forward integrals. By monotonically exhausting (0,R), obtain

    integral_(0,R) omega^(-7) nu_v(d omega) <= C/c0.

Any larger finite endpoint up to the desired fixed reference cutoff costs the ordinary positive-delay mass, IF that mass is qualified. This implication does not require a uniform tail estimate at every finite regulator for omega below its period resolution, but it does require a genuine vacuum-forward limit and the correct order of fixed-test limits before the singular inverse moment. No such convergence or bound C is newly established here. Identifying the resulting inverse-seven moment with the program's inverse-5/2 invariant-mass stress moment is a separate qualified physical spectral correspondence; this note does not change variables or prove that correspondence. Even if the moment is paid, a common positive gap on a dense physical family still does not follow.

There is also an explicit input-accuracy cost. For M>=16 and 1<=i<j<=4,

    q_j-q_i=4 sin(pi(j+i)/M) sin(pi(j-i)/M)
            >=16 (j²-i²)/M²,
    z_j-z_i>=16(j²-i²)/L².

Thus if each b chi_ell is computed with certified absolute error <=eta, the total error in (2) is at most

    eta L^6 /16³ * sum_(ell=1)^4 prod_(j!=ell)|ell²-j²|^(-1)
       = eta L^6 /16³ * (4/315).

The units matter: eta is the error in the scaled susceptibility b chi, not chi. This explicit conditioning price prevents claiming a small spectral quantity from four noisy subtractions. A rigorous upper certificate could use individually certified path response intervals, or a direct signed combined path test if sharper. The previously established positive-grid signed path approximation could be applied on each finite compatible page, but no computationally feasible full 4D evaluation or its error budget has been executed in this cycle.

## 5. Mandatory moving-soft countercontrol

At a finite physical period L, for b omega small and L omega much smaller than one, the numerator supplies factors of order L omega and b omega while all four denominators are controlled by the squared Matsubara frequencies. In particular for fixed b=1 and M=L tending to infinity the kernel is O(L^9 omega²) uniformly for 0<omega<=L^-5. It therefore misses an atom of order-one weight at omega=L^-5: its four-mode contribution tends to zero like L^-1 while its inverse-seven weight grows like L^35.

This is realized in an exact two-level positive reversible transfer example: take K=diag(1,r) with r=exp(-L^-5), source P=[[0,1],[1,0]], original period M=L. The measure in (3) assigns weight 2/(1+r^M) tending to one to the positive frequency omega=L^-5. The comparison is purely spectral; it need not be a Wilson path source. If desired a constant orthogonal change of basis to symmetric and antisymmetric vectors makes the 2x2 transfer entrywise strictly positive without changing the spectrum, source or measure. It demonstrates the precise information limit of the four-frequency test on moving periods, not gaplessness of the actual Wilson measure. This is why the ordered fixed-window inference above cannot be replaced by a uniform finite-period inverse moment. A bounded response certificate is also compatible with a gapless vacuum density of sufficiently high power, as in the existing Maxwell controls.

## 6. Executed verification

[Fixture](verify-native-four-frequency-inverse-seven.py), exact working-file Git blob `9186bf93b5469dc2c7e6c98bf23a5a1f18d83e65`. Executed using Python 3.13.5 and mpmath 1.3.0 (65 decimal digits for numerical comparisons). The exact rational tests use four rational cosine nodes on multiples of 12, including signed nonsymmetric matrices, exact degenerate eigenvalues, an arbitrary coincident term, and an exact independent spectator. Numerical comparisons evaluate the first four genuine frequencies for several periods using independent Fourier sums, check the scalar envelope and coefficient spacing, test the continuum-shaped scalar kernel, and exhibit the moving-soft two-level control. They are not Wilson ensemble samples, certified numerical integration of Wilson responses, or an independent mathematical referee.

Observed output:

    soft countercontrol M 16 weight 1.00000762939 certificate 6.60818041037e-11 inverse moment 1.393807e+42
    soft countercontrol M 32 weight 1.00000047684 certificate 2.46040834172e-11 inverse moment 4.789051e+52
    soft countercontrol M 64 weight 1.0000000298 certificate 1.14401882457e-11 inverse moment 1.645505e+63
    soft countercontrol M 128 weight 1.00000000186 certificate 5.61752972524e-12 inverse moment 5.653911e+73
    soft countercontrol M 256 weight 1.00000000012 certificate 2.79609989292e-12 inverse moment 1.942669e+84
    soft countercontrol M 512 weight 1.00000000001 certificate 1.39647164243e-12 inverse moment 6.674959e+94
    soft countercontrol M 1024 weight 1.0 certificate 6.98038683401e-13 inverse moment 2.293499e+105
    Python 3.13.5 mpmath 1.3.0
    exact single-pair divided difference 24
    exact geometric sum 80
    exact full signed source identities 36
    exact contact and plateau cancellation 36
    exact spectator factors 144
    high-precision arbitrary-mode comparisons 36
    high-precision coefficient spacing checks 144
    high-precision resolved inverse-seven lower checks 100
    high-precision global inverse-seven upper checks 140
    high-precision continuum kernel checks 10
    high-precision moving-soft countercontrols 7
    exact total 320 numerical total 437

The analytic identities and bounds above do not rely on numerical checks. Counts include repeated algebraic comparisons, not independent experiments. The working script's conservative numerical upper-envelope comment is not the proof of that bound; the proof in section 3 uses the stated analytic estimate. Independent review and full literature comparison of this specific implementation remain outstanding.

## Disposition

The actual original-period source admits a positive cumulative resolved inverse-seven test from four time-modulated susceptibilities, exactly canceling contact and diagonal terms with all common energies retained and a quantitative input-error cost. A qualified upper bound on these actual susceptibilities' combination would be meaningful D1 progress. Neither the upper bound nor the necessary physical limit inputs have been proved; the moving-soft control prohibits inferring them from finite resolution. The next decisive investigation is to estimate the signed four-mode response under the actual interacting Wilson action and its full native source normalization (or return an explicit blocker), not another auxiliary stochastic coercivity comparison or more spectral reconstruction without dynamical bounds. No physical gap, inverse stress moment, continuum construction, originality certification, Phase 15, publication, external contact, or frozen manuscript change. Preserve the authoritative Calvin receipt, old register, approved UI and main.
