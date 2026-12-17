# Three nonzero original-period harmonics: positive inverse-fifth estimator and precision obstruction

Track A D1, December 17, 2026 UTC. Base `d2aee2f7fc095c9d25263e4439ab785d55bc54ff`. Exact original-Hamiltonian estimate, plus a finite-range neutral comparator; not a nonperturbative Wilson upper bound.

## 1. Positive estimator using only measured harmonics

Let H be the original Hamiltonian on the physical space at an admissible regulator, B the original thermal period, Z=Tr exp(-BH), and S the complete self-adjoint, physically normalized source. Define K_B(n) as the unscaled time integral from 0 to B of the connected thermal two-point function times cos(2 pi n t/B). Assume the relevant quadratic trace and integrals exist; equivalently apply the argument to energy-truncated quadratic traces at the same B and pass whenever the individual integrals converge. No regularity in B or interpolation is assumed. A complex mode can use the paired self-adjoint quadratures, keeping their prescribed physical factors.

For each strictly positive energy difference w=E_j-E_i, use the positive measure mu_B with weight Z^-1 (exp(-BE_i)-exp(-BE_j)) |S_ij|². All common initial energies are retained. Pairing the two strict orderings gives K_B(n)=2 integral w/[w²+(nh)²] mu_B(dw) for n>0 and h=2 pi/B. The whole zero-transition block, including off-diagonal elements in a degenerate eigenspace, contributes zero to each n>0; no plateau fit or assumed null exclusion is needed. Bounded-measure notation applies, for example, if Tr exp(-BH) S² is finite.

The estimator
```
D_B = [5 K_B(1) - 8 K_B(2) + 3 K_B(3)] / (240 h^4)
    = integral w/[(w²+h²)(w²+4h²)(w²+9h²)] mu_B(dw)
```
is nonnegative. To check signs and constants, put y=h²/w² and combine 5/(1+y)-8/(1+4y)+3/(1+9y)=120y²/[(1+y)(1+4y)(1+9y)]. The kernel is bounded above by w^-5, increases to w^-5 as h decreases, and is at least (1/100)w^-5 on w>=h. Consequently the unchanged physical source satisfies the exact upper certificate
```
integral_[h,1] w^-5 mu_B(dw) <= 100 D_B.
```
One finite B does not control w<h. Along any prescribed sequence with h→0, vague convergence of these *same normalized positive measures* on the strict-positive axis and a uniform upper bound on D_B give the inverse-fifth bound for the limiting measure on (0,1] by testing compact cutoffs against the positive kernel (the estimate with upper limit R holds for every R>h; this also captures an atom at 1). The argument neither asserts that the finite-temperature measure is the desired vacuum measure nor changes the allowed order of limits. At fixed finite regulator with a simple vacuum and a finite matrix, the convergence as B→infinity follows termwise. In the Wilson physical limit the measure/source comparison is a separate required input. With the specified identification s=w², this is the required inverse-5/2 bound, not a positive threshold.

This estimator is not just an alternate spectral formula: it uses **three genuinely nonzero harmonics of the original period**, rejects the exact contact constant and the quadratic analytic term, and supplies a quantitative error test. If the individual harmonic errors are e_1,e_2,e_3, the debit is (5|e_1|+8|e_2|+3|e_3|)/(240h⁴). Alternatively, use the actual signed time-kernel before absolute values. Its numerator is 4(cos(ht)-1)²(3cos(ht)+2), so the normalized debit from an error profile e(t) is at most a universal constant times integral_0^B min(t,B-t)^4 |e(t)| dt. An exact contact at t=0 is invisible; an extended error is not. The kernel changes sign and thus does not authorize separately subtracting uncontrolled exterior means. Applied to actual retained projections, both the covariance within fibers and that of exterior means still have to be paid.

## 2. Sharp precision warning with exact static agreement

Use the [previous isospectral-pencil comparator](2026-12-17-isospectral-textured-pressure-countertest.md), with fixed local dimension four, coupled nearest-neighbor active flags, and original positive two-part deformation. Keep the mark A on all sites in model A. In model B replace A by the old mark B only on classes j>=J with q_j=2^-j and fractions p_j=2^(-4j-floor(log2 j)); match A everywhere else. Each finite torus realizes an exact finite initial range J..m and places the unused remainder at q=1/2. All fully textured static spectra still coincide. Site parameters need not be translation invariant; interactions have uniformly bounded finite range and local norm but are block-diagonal in the flags.

In a given flag sector an active site's normalized weights r0,r1,r2 decrease with energy. The harmonic response on real-frequency interpolation of the *Euclidean* transfer resolvent, not analytic continuation to real time, is
```
A: 2(r0-r2) f_1(v)
B: 2[(r0-r1) f_q(v)+(r1-r2) f_(1-q)(v)]
f_w(v)=w²/(w²+v²).
```
All crossed-site two-point functions vanish: a single insertion at each of two sites cannot close the onsite trace, and conditional one-point means vanish. Flag averaging preserves the expressions with a multiplicative active probability at each site and cannot increase the bounds. For the volume-normalized plane-wave mark (or spatial superpositions with uniform intensity bound C/V), the discrepancy is nonnegative A-B at each v, zero at v=0 and at most 2C sum_{j>=J}p_j at all temperatures and frequencies. If taking arbitrary spatial concentration rather than the stipulated extended mark, use the same *local* formula but this dilution bound no longer follows.

For 0<alpha<1 the full interpolated discrepancy has C^{3,alpha}(R) norm at most C_alpha C sum_{j>=J} p_j q_j^(-3-alpha), uniformly at every B and on every such finite torus. Indeed derivatives of order k of f_1 are bounded, its third derivative is globally alpha-Hölder (use bounded third and fourth derivatives), and dilation gives q^-k and q^-3-alpha respectively. The high edge 1-q is >=1/2 and costs only a constant. Both displayed tail bounds tend to zero with J. Yet the B vacuum inverse-fifth moment receives p_j q_j^-4=2^-floor(log2 j) from each replaced class, exactly one per complete dyadic block of j. It diverges logarithmically in the class index as m→infinity at fixed J, while every strictly lower power moment is finite. A has just the line at 1. The known common H has hidden low states. Equivalently at zero temperature the fourth derivative coefficient of the B susceptibility from a replaced class is 2p_j q_j^-4; it does not cancel across classes. Thus nearly identical *frequency-dependent* linear responses, even uniformly below fourth-order precision and with exact static information, do not certify the wanted moment. Exact equality of nonstatic responses is neither claimed nor needed.

## 3. Independent checks and decision

The spectral identity follows by pairing strict transfer energies and rational algebra; an independent BigInt oracle checks the signed three-frequency expression against the positive kernel, its lower/upper bounds and monotonicity (2,451 rational cases). It also checks 22,680 ordered-weight pencil cases at zero/nonzero v and 32,766 dyadic terms. These tests are not a substitute for the argument above. For background on thermal response see [Kubo (1957)](https://www.jstage.jst.go.jp/article/jpsj1946/12/6/12_6_570/_article/-char/en); no novelty is claimed for the thermal spectral formula.

The comparator is an explicit hidden-mode/logarithmically improved gapless control, not a replacement for Maxwell or actual Wilson. The estimator applies to a well-defined Maxwell source as well and therefore does not itself distinguish an interacting mechanism. It gives no evasion of the coherent/rare-field normalization or retained neutral transmission obstacles. This is the second precision failure after the all-static-pencil test. Pivot away from general inference from near agreement. The next valid use of the estimator would be a direct original-law fourth-order bound for the complete signed three-harmonic combination on the admissible period/refinement path, including its exterior covariance, or a genuine source-selective dynamical estimate. The absolute weight, the required measure comparison, the common gap and continuum existence remain unproved.
