# Common marginal quartic regression: microscopic decay and an actual original-period spectral band

December 4, 2026 UTC · Track A C/D1 · base `d009213c633bb9a5b1dae2b67e7256baf25a38a1`. This is an additive research candidate, conditional on the preceding [actual mesoscopic polynomial moment comparison](2026-12-04-actual-wilson-quartic-mesoscopic-regression-mismatch.md) and its inherited chart/equipartition assumptions. It tests the **common** marginal regression suggested there, not the separate aligned regressions. The new result is a two-sided positive transition-band estimate in the original interacting periodic transfer, for both the common-subtracted quartic mark and the quadratic term removed by that subtraction. It is not a physical infrared estimate.

## 1. Actual marginal regression and unchanged original-law source

Use exactly the probability-Haar isotropic periodic SU(2) pages of the preceding report, with beta>=1 tending to infinity, equal side n, H=floor(beta^eta) for fixed 0<eta<1/120, n>=H², and all inherited tile, period, moment and interior-window assumptions. Put x_p=Re U_p and f_p=(1-x_p²)². Expectations and covariances in this section are in the actual original periodic law at its given beta,n. By hypercubic symmetry there is a common marginal regression coefficient
    gamma_W=Cov(f_p,x_p)/Var(x_p).
The denominator is positive at finite beta (full support and nonconstant plaquette trace on nonaliasing pages).

For an integer anchor z, let C_z be the 24 elementary squares incident at its corners, counting four in each unoriented plane. Define three local reflection-even real marks, all centered by the actual original-period mean:
    Q(z)=(beta²/4) sum_(p in C_z) (f_p-E f_p),
    J(z)=(beta² gamma_W/4) sum_(p in C_z) (x_p-E x_p),
    W(z)=Q(z)-J(z).
Q is the complete common quartic comparator at thermal scaling. J is the quadratic subtraction, W the residual. These are explicit marks on the unchanged original Wilson law. The coefficient is deterministic for each page, is not a local heat-bath coefficient, and is not claimed to be the native stress coefficient. In particular the identity Q=W+J is not an assertion of equal separated physical sources. No modification of the literal native section or its normalization is made.

The preceding degree-eight moment comparison gives, uniformly for two fixed stencils in the central growing cube, an annealed moment/covariance comparison error O(epsilon_beta), where
    epsilon_beta=O(H^(-1/4)(log beta)^(1/4)+H⁴ beta^(-1/5)+H^-2+beta^(-3/10)+beta^-1+negligible tails).
Use the prior notation and its exact hypotheses, including conditional cap tails and uniform fixed polynomial moments. In particular beta h_p for h_p=1-x_p converges in fixed moments to |Y_p|²/2, beta² f_p to |Y_p|⁴, with Y_p a three-color centered Gaussian curl of marginal covariance I/2. The angle errors in those moments are O(beta^-1), already included. The variance and covariance ratios computed previously, now with their quantitative errors, give
    beta² Var(x_p)=3/8+O(epsilon_beta),
    beta³ Cov(f_p,x_p)=-15/4+O(epsilon_beta),
    beta gamma_W=-10+O(epsilon_beta).
The last division is justified by the strictly positive limiting denominator. The Gaussian analogues of J and W therefore have per-plane centered polynomials
    J_G=5(|Y|²-3/2),
    W_G=|Y|⁴-5|Y|²+15/4.
The latter is exactly the fourth homogeneous Wick component for the Gaussian law only. Replacing the page-dependent coefficient by its limiting value costs O(epsilon_beta) in fixed moments of these marks and their products, by the earlier moment comparison. W on the interacting law is not asserted to be pure fourth chaos.

## 2. Actual local time-axis covariances

For two centered Gaussian three-color face vectors with cross covariance cI and both marginal covariances I/2, the ordinary Wick contractions, or the previous exact pairing identity, give
    Cov(J_G(X),J_G(Y))=150 c²,
    Cov(W_G(X),W_G(Y))=120 c⁴,
    Cov(J_G(X),W_G(Y))=0.
Use the [lattice derivative kernel expansion](2026-12-04-maxwell-fixed-polynomial-wick-tail.md) from the preceding report. At separation t along time, the leading cross-curl tensor on the six planes is diagonal with magnitude 1/(pi² t⁴) (the temporal and spatial signs are opposite). Finite corner shifts and off-diagonal components cost O(t^-5). The total corner weight of each plane is one. Thus the local connected two-point functions in the actual original Wilson law, conditional on the inherited moment modules, satisfy
    C_J(t)= (900/pi^4)t^-8+O(t^-9+epsilon_beta),
    C_W(t)= (720/pi^8)t^-16+O(t^-17+epsilon_beta).
The constants are 6*150 and 6*120 respectively; the signs disappear in the squared and fourth-powered contractions. Both errors are uniform over the specified microscopic window. This is a **local**, not spatially summed, estimate. In particular the residual still has a positive leading contribution. The larger leading contribution has been removed from the Gaussian comparison, but it is not yet legitimate to remove J from the actual physical source.

Choose even d=2 floor(H^(1/80)/2), sufficiently large. Then d grows, d/H tends to zero, and d^16 epsilon_beta tends to zero under eta<1/120. Indeed the slow harmonic error costs O(H^-1/4(log beta)^(1/4)), whereas d^16 grows at most as H^(1/5). All other indicated powers are smaller in the inherited regime. For F=J or W write p=8 or 16 and k=900/pi^4 or 720/pi^8. At t=d/2,d,2d we have
    C_F(t)= k t^-p (1+o(1)).
This uses neither a vacuum-first limit nor a macroscopic Gaussian approximation.

## 3. Exact positive band extraction at the original period

Let A=T/||T|| be the genuine compact isotropic Wilson transfer on the physical gauge-invariant slice space, with positive eigenvalues lambda_i, and Z_N=Tr A^N for the original N=n. For each F=J,W let P_F be its normalized actual two-step insertion in [-1,1], including the actual period-dependent centering. Reflection symmetry of the full corner mark gives P_F=P_F*. The normalized two-step block includes the original temporal integration and spatial half-factors. This is the ordinary transfer construction already used for the symmetric quartic packet; a spatially local anchor rather than the spatial sum is used here. The mark is bounded on each finite page, the Wilson kernels are smooth, and the following trace is legitimate for 2<=t<=N-2:
    C_F(t)=Tr(A^(t-2) P_F A^(N-t-2) P_F)/Z_N.
The center separation t is measured in lattice steps. In this expression the actual finite-period expectation of the centered mark is zero, so the reflected pairing is its connected covariance. All original common energies, degeneracies and reverse transitions are retained.

For unordered eigenpairs with lambda_hi>lambda_lo>0 write s=log(lambda_hi/lambda_lo)>0, q=exp(-s), and put mass lambda_hi^(N-4) |(P_F)_ij|²/Z_N at s in a positive measure nu_F. This counts each unequal pair once. Equal-eigenvalue pairs, including off-diagonal degeneracies, make a nonnegative constant D_F. The exact expansion is
    C_F(t)=D_F+integral [q^(t-2)+q^(N-t-2)] nu_F(ds).
Since t=2 is a legitimate nonoverlapping-interior two-step insertion, the total positive mass is finite by this expression (one may also use a strict positive gap and its exponentially weighted measure). There is no claim of a uniform unweighted vacuum spectral measure or absolute endpoint-energy cutoff.

For even d>=4, u=d/2, N>=4d, the difference D=C_F(d)-C_F(2d) eliminates *all* equal-energy contributions. The unequal-pair kernel is exactly
    K_d(q)=(1-q^d)(q^(d-2)-q^(N-2d-2)).
It is between zero and one. In the low-frequency region q^d>=7/8 its contribution is at most (1/8) C_F(d). In the high-frequency region q^d<=2^-48, q^(d-u)<=2^-24 and K_d(q)<=q^(d-u)q^(u-2), hence its contribution is at most 2^-24 C_F(u). Endpoint equality may be assigned to the selected band; using both weak bounds for the complementary open tails is harmless. Set
    I_d=[log(8/7)/d, 48 log(2)/d].
The original-period positive band measure satisfies the entirely finite-page inequalities
    C_F(d)-C_F(2d)-(1/8)C_F(d)-2^-24 C_F(d/2) <= nu_F(I_d)
    nu_F(I_d) <= 2^48 C_F(d).
The upper inequality follows from q^(d-2)>=q^d>=2^-48 on the band. No missing control of the high endpoint Gibbs factor is introduced. The kernel differs from a vacuum Laplace transform precisely by its true reverse term; dropping that term without accounting would not prove the finite-period lower bound. This lower-band application complements the earlier [positive three-time shell certificate](2026-12-03-native-positive-three-time-bohr-shell-certificate.md); no claim of new elementary spectral-calculus priority.

Insert the three-time asymptotics from section 2. For sufficiently large beta, C_F(d)-C_F(2d)>= (3/4) k d^-p, C_F(d)<= (5/4) k d^-p, and C_F(d/2)<= (5/4)2^p k d^-p. Since 3/4-5/32-(5/4)2^(p-24)>1/2 for p=8,16, we obtain
    (k/2)d^-p <= nu_F(I_d) <= (5/4)2^48 k d^-p.
Consequently the original periodic transfer contains positive band mass Theta(d^-8) for J and Theta(d^-16) for W, on exactly these eligible pages and at this thermal scaling. These are order bounds; they do not determine each state's energy or assert that J and W have disjoint spectra. The actual native source may have additional terms and cancellations.

## 4. What the result permits and what it forbids

The removed quadratic contribution J is not a pure interior zero-kernel contact plus an equal-energy term: such a term has zero measure on every strictly positive-frequency band, whereas the displayed lower bound is positive. Nor is the remaining W an exact separated contact. Common marginal regression pays a faster microscopic leading covariance decay, not an exact source-equivalence identity. The statement does not rule out a more complicated source-preserving decomposition with compensating terms or qualified continuum-equivalent redefinitions.

The dimensionless transition s is not the physical energy. On a page of spacing a the band is [log(8/7)/(a d),48 log(2)/(a d)]. On the program's logarithmic beta running, a d tends to zero; this band moves to **large**, not small, physical energy. No uniform physical infrared lower or upper bound follows. Neither d^-16 nor the positive band mass pays a negative physical mesh power by itself. No inference about the native zero-momentum stress measure, critical inverse spectral moment or the mass gap is authorized. This result is compatible with the earlier Maxwell thermal-resonance control, and does not certify absence or presence of other light states.

## 5. Verification and custody

[Exact rational fixture](verify-actual-wilson-common-quartic-spectral-band.mjs) executed 2,984 assertions: difference-factor and tail inequalities at varied periods/ratios, ordered versus unordered finite transfer traces with exact degeneracies, finite band bounds, constants and the asymptotic coefficient arithmetic. This independently tests finite algebra, not the underlying Wilson ensemble or earlier Gaussian chart. The analytic extension and inherited assumptions require independent mathematical review. No numerical simulation, external peer review or novelty claim.

Disposition: common subtraction is useful as a diagnostic but cannot simply be discarded as an exact contact. The isolated commutator frequency gain remains preserved separately. The actual joint retained native source and physical low-frequency envelope remain the primary C/D1 obstacle. Pivot to an actual physical-scale estimate or a compensating complete signed-source identity rather than further refining the microscopic band. Preserve the frozen manuscript, main, and the existing Calvin receipt.
