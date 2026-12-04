# Identical local quadratic forms still leave a quartic thermal ambiguity

December 4, 2026 UTC · Track A C/D1 · supplementary investigation from exact base `11781bf9a8d85804b801422b85182273dba9f705`. The [recovery provenance audit](2026-12-04-native-recovery-witness-quadratic-provenance.md) showed that the exported section predicate does not identify the quadratic form of the literal classical choice. Here we test whether even identifying the full quadratic form forces the remaining ambiguity to be o(beta^-2) in microscopic centered L² on the actual unchanged SU(2) Wilson law. It does not, at the section-contract level. This is not a conclusion about the literal selected section or its separated spectrum.

## 1. Invisible quartic direction

On a finite four-dimensional periodic Wilson lattice with each side at least five, let F be the distinct elementary squares having one fixed anchor as a corner (all unordered axis pairs and both signs of each direction). With unit-quaternion plaquette P set

    f(P) = |Im P|^4 = (1-p_0²)^2,    Q = sum_(P in F) f(P).

Q is a real gauge- and signed-hypercubic-invariant scalar; it is a homogeneous degree-four polynomial in the transported skew-curvature slots, up to the fixed SU(2) norm convention. It has zero constant and quadratic Taylor terms in local link logs and is O(s^8) along every fixed smooth radial mesh curve of mesh s, because each plaquette skew is O(s²).

At the pinned upstream `3456e5e75cf8d4cd558955a5c7638fba2d68f464`, use the earlier recovery-audit construction: add epsilon Q to the invariant curvature-square label E of grade (4,2) of a qualifying weight-four section, using a real signed-invariant linear functional on this grade equal to one on E (average a functional over the finite signed group), zero on other grades. Enlarge the stencil to the finite symmetric union. The projection through engineering weight four, reality, unit and signed covariance are unchanged; the slot-degree minimum two is preserved. Each changed basis evaluation remains a finite slot polynomial, and G07 grants finite Credit anew. Other weights and grades need not change. See [Bid.Source](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Bid/Source.lean) and [Primary](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Next/FOUNDATIONS/Primary.lean). This is an extension of the existing mathematical section-interface argument, not a new Lean-compiled theorem; neither witness is identified with the actual classical choice. A particular fixed price, stencil, terminal schedule or normalization is not preserved by this argument.

## 2. All-axis conditional variance

For a unit v in R^4 and lambda>=0, take the probability density proportional to exp(lambda v dot P) on S^3. We prove Var(f(P)) >= c/(1+lambda)^4 for an absolute c>0. For lambda<=2 the density relative to Haar is at least exp(-4); the infimum over constants defining variance gives a positive lower bound since f is nonconstant.

For lambda>=2 write T=v dot P, a=e_0 dot v, b=sqrt(1-a²). Conditional on T, p_0=aT+b sqrt(1-T²)Y, with Y uniform on [-1,1] (a coordinate of the uniform S² direction). The radial variable u=lambda(1-T) has density proportional to exp(-u)sqrt(2u-u²/lambda) on [0,2lambda]. The normalizer is at most the integral of exp(-u)sqrt(2u) on [0,infinity), hence the density has an absolute positive lower bound on [1/8,1].

**Transverse case b>=1/2.** The Y^4 coefficient of f is b^4(1-T²)^2. With probability-uniform Y, its inner product against P4(Y)=(35Y^4-30Y²+3)/8 is (8/315)b^4(1-T²)^2; P4 has squared norm 1/9 and is orthogonal to constants. Cauchy-Schwarz gives conditional variance at least (64/11025)b^8(1-T²)^4. On u in [1/4,1], a fixed positive-probability event, 1-T²=(u/lambda)(2-u/lambda)>=u/lambda. Thus average conditional variance is at least c lambda^-4.

**Radial case b<1/2.** The conditional mean m(T) is A T^4+B T²+C, where A=a^4-2a²b²+b^4/5=1-4b²+(16/5)b^4>=1/5, since this polynomial decreases on b² in [0,1/4]. On the positive T branch use x=lambda(1-T²) in [1/4,1]. Then u=x/(1+sqrt(1-x/lambda)) belongs to [1/8,1] and du/dx=1/(2sqrt(1-x/lambda))>=1/2. The restricted pushforward law has a density bounded below by an absolute positive constant on that x interval. The leading coefficient of m as a quadratic in x is A/lambda². The minimum squared Lebesgue error in approximating x² by any affine function on [1/4,1] is 27/20480, with residual x²-5x/4+11/32. Taking the infimum over centering constants, even allowing arbitrary affine lower terms, proves Var(m(T))>=c A²/lambda^4. Total variance completes the argument, including b=0. No Gaussian replacement, alignment assumption or weak neighbor coupling is used.

## 3. Original isotropic Wilson law

Choose an outer edge of one anchor-corner square. No other square in F uses it: its transverse signed displacement and edge endpoints uniquely specify that square, with no wrapping coincidence for the stated sides. Condition on all original links except this edge. Exactly one term of Q varies. The genuine Wilson conditional becomes the law of section 2 for that plaquette by Haar-preserving multiplication and possibly inversion; the staple sum has lambda<=6 beta. Thus total variance proves

    ||Q-EQ||_2 >= c beta^-2       (beta>=1).

On pages qualifying for the [marked Wilson moment estimates](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md), the opposite bound follows from 0<=f(P)<=4(1-p_0)^2, the fixed number of squares and the L^4 bound on beta(1-p_0). The two eligible sections with identical link quadratic forms thus differ in their centered scalar mark by Theta(|epsilon| beta^-2). For any fixed local comparison mark, the triangle inequality implies at least one centered defect is at least half that norm. Matching the full quadratic form and the smooth weight-four projection cannot alone pay a microscopic o(beta^-2) error.

The private-edge innovation used in the lower bound is orthogonal to every observable measurable in the remaining links. It can therefore cancel exactly against remote tests. This is NOT a lower bound on separated covariance, original-period four-frequency response or ambient retained mean. The literal selected mark, terminal normalization and complete C/D1 inverse moment are still unidentified/unpaid. No physical divergence, gap or novelty conclusion.

## 4. Evidence and next test

[Fixture](verify-native-quartic-section-thermal-ambiguity.mjs) executed 3467 exact rational checks of angular projection, conditional mean, radial coefficient and best-affine residual. These are algebraic checks, not independent referee review, a Lean certificate, or Wilson simulation. The conditional density/variance argument is analytic as written. No frozen manuscript or upstream edits. Preserve the existing Calvin receipt; this is a separate supplement recorded by the live register and evidence index.

Next: obtain literal selected coefficients or a choice-independent physically normalized bound on the retained exterior part of quartic/higher slot terms after exact contact removal, on the original interacting period. Do not treat quadratic matching alone as identification of the physical source.
