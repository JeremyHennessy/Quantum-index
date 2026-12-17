# A transverse mixed response persists on typical fluctuating Wilson exteriors

Track A C. Base a941d739ac71da5653a4c709f6c7b88155382a01. In the actual exterior marginal after checkerboard line elimination, two retained links across a shared active link have an order-beta mixed log-density derivative in an invariant color trace. This does not use a prescribed coherent background. The high-probability lower bound is local and is not a physical energy or connected covariance between distant sources.

## 1. Actual geometry and gauge-aligned variations

Use the [exact wrapping checkerboard line elimination](2026-12-17-wilson-retained-transverse-stiffness.md) on an even periodic torus of side L>=6, but do not freeze any of the off-line fields to identity. All nonactive links are retained under E. Each active direction-1 line runs in direction 2; its conditional law is factorized from other lines and may have arbitrary coherent/inhomogeneous staples and longitudinal SO(4) transports. Fix an active link X and choose its two retained direction-1 neighbors at displacement ±e_3. Each has four possible active adjacent lines; only the line through X is common. The two retained links share no actual plaquette. Write s and w for their two unit quaternion staples in the X link frame. They are E-measurable. Oriented plaquette inversion does not change its real trace, so both incident prices are 1-X dot s and 1-X dot w.

For each of three unit imaginary quaternions A, independently rotate the two retained links on the left after transporting A to their left endpoints using their respective fixed transverse connectors. Transport is conjugation by the connector. The induced staple motions in the common X frame are s->exp(tA)s and w->exp(zA)w. The connectors themselves are unchanged, so these are two legitimate independent paths through the exterior. Define H as the sum over A of the mixed second derivatives at t=z=0 of the log density of the actual exterior marginal relative to retained product Haar. The sum is invariant under changing common color frame, since adjoint rotation orthogonally changes the three-component basis. No field-dependent coordinate Jacobian is included: the definition differentiates that same fixed log-density along the two individually specified paths. Both orientation and sign are computed in the original Wilson exponent +beta X dot s. As there is no shared plaquette in the action or common other eliminated line, differentiation of the finite compact integral gives exactly
    H = beta² sum_A Cov((A s) dot X,(A w) dot X | E).
It uses the full line conditional measure. In particular it is not obtained by replacing neighboring active links with their means.

## 2. True single-link innovation pays a lower bound inside the full line

Let G retain every link except X, thus includes E and the other links on the active line. Its exact one-link conditional has density proportional to e^(kappa u dot X), with c=beta sum of its six actual staples, kappa=|c|, u=c/kappa and Delta=6 beta-kappa. Each of the six deficits 1-u dot s_i is nonnegative and at most Delta/beta. The conditional covariance of X in quaternion coordinates is
    Sigma = tau (I-u u^T) + rho u u^T,
    tau=m(kappa)/kappa, rho>=0,
where m(kappa)=E(u dot X | G). The tangential identity follows by integrating by parts in the angular density sin²(theta) e^(kappa cos(theta)): the derivative of sin³(theta) e^(kappa cos(theta)) integrates to zero and gives E sin²(theta)/3 = m(kappa)/kappa. The standard Haar cap calculation gives 1-m(kappa)<=C/kappa for kappa>=1, by one extra angular deficit factor in the integral; compare [DLMF 10.32.2](https://dlmf.nist.gov/10.32.E2). No upper estimate on rho is needed.

The A s span the three-dimensional tangent space at s. Their summed squared components along u are 1-(s dot u)². Thus for Delta<=beta/2 (so kappa>=5.5 beta) and beta sufficiently large,
    sum_A Var((A s) dot X | G)
        >= (m(kappa)/kappa)[2+(s dot u)²]
        >= 1/(2 beta) - C(1+Delta)/beta².
The last inequality uses kappa<=6 beta and (s dot u)²>=(1-Delta/beta)². For Delta>beta/2 increase C so that the same right side is nonpositive, and use nonnegativity. The bound is then global, including kappa=0. It applies equally to w. Total variance, conditional again on E, retains at least these innovations even if line conditional means fluctuate arbitrarily.

For the mixed term use polarization of variance, with the difference controlled without throwing away the signs. Put D_s=1-X dot s and D_w=1-X dot w, the two genuine plaquette deficits. For each A, subtract the E-measurable constant (A(s-w)) dot s from the difference score. The squared residual is bounded by |s-w|²|X-s|². Since |s-X|²=2D_s and |w-X|²=2D_w, summing over A is bounded by C(D_s+D_w)². For clarity, the full sum equals the squared norm of the projection of X-s onto the imaginary tangent frame of s-w, with factor |s-w|²; the triangle bound alone suffices. Then polarization and the preceding one-site innovation give a global pointwise exterior bound
    H >= beta/2 - C E[1+Delta+beta²(D_s+D_w)² | E].
For the upper absolute estimate, (A s) dot s=0 and sum_A ((A s) dot X)²=1-(s dot X)²<=2D_s. Conditional Cauchy–Schwarz therefore gives
    |H| <= beta² E[D_s+D_w | E].
These estimates do not assume that conditional covariances of the neighboring active spins have a sign.

## 3. Original-law fluctuation result and its limit

Use the [unchanged-law plaquette exponential moment](2026-12-17-wilson-staple-exception-chessboard.md), with its uniform regime log(beta)/L bounded. It gives ||beta D_s||_p,||beta D_w||_p<=C_p, and ||Delta||_p<=C_p since Delta<=beta sum_{plaquettes incident to X}D_p. Conditional expectation is an L^p contraction. For all fixed finite p>=1:
    ||(1/2 - H/beta)_+||_p <= C_p/beta,
    ||H/beta||_p <= C_p.
In particular, for each fixed epsilon>0 the ambient exterior probability of H/beta<1/2-epsilon is at most (C_p/(beta epsilon))^p. The expected mixed trace is >= beta/2-O(1), and the scaled trace is tight. This is a one-sided result: no convergence of H/beta to 1/2 is asserted because additional conditional line covariance may be positive and of comparable size. No upper tail is simply discarded and the exterior law is precisely the one before the test variation. The proof is local in longitudinal support, but the active line may wrap its entire length.

This is a genuine typical-field obstruction to using a perturbatively weak induced transverse interaction as the next decimation hypothesis; it does not depend on the measure-zero coherent backgrounds of the previous calculation. It bounds a local static derivative and does not turn perturbation of a retained link into a physical spectral test. A massless gradient field also has local stiffness; neither it nor hidden low-energy spectral weight is excluded. The long-distance connected covariance between signed retained collars, full stress trace, and inverse-5/2 moment remain open. Next either attack an interacting connected source estimate after accounting for this order-beta stiffness, or pivot to a different physical magnetic/spectral mechanism instead of repeating local stiffness refinements.

[Independent fixture](verify-wilson-ambient-transverse-mixed-hessian-2026-12-17.mjs) checks 12,288 quaternion trace identities, 6,144 score difference controls, 100 exact shared-line incidences, and six direct Haar quadratures for the tangential identity. Analytic compact and ambient bounds, not a fitted slope; internal review only.
