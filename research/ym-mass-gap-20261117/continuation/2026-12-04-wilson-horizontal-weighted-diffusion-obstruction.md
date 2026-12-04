# A separated native anchor forces slow exact horizontal Wilson diffusion modes

December 4, 2026 UTC. Track A C/D1, conditional obstruction. Initial base `a3c569024c6d9fa0e76b8732ee6f991b0fd9902b`, reconciled with concurrent `a3e1f4d2cf9920b9093876da254eb383cca9f1f2`. The concurrent [open-box horizontal obstruction](2026-12-04-open-wilson-horizontal-diagonal-coercivity-obstruction.md) explicitly constructs a gauge-invariant scalar on finite open boxes and takes the weak-coupling limit before increasing the box. Here a different argument gives a bound on the **original periodic physical-refinement pages**, CONDITIONAL on the existing nonzero separated native anchor and its polynomial source budgets. It strengthens the [single-link heat-bath anchor obstruction](2026-12-03-native-anchor-heatbath-low-mode-obstruction.md) in a different stochastic generator, the unit-rate reversible Wilson diffusion, using its nonnegative one-form operator and a quadratic-distance weighted semigroup estimate. It also transfers the obstruction of [integrated link coercivity](2026-12-04-actual-wilson-integrated-link-coercivity.md) to exact horizontal gradients on those qualified pages. Neither stochastic operator is the physical transfer Hamiltonian. Classical inputs are weighted Hodge intertwining and the Davies exponential-weight semigroup method; no novelty claim for these methods or a new independent mathematical referee. The weighted localization method and related interacting-diffusion finite-speed results are established techniques, not claimed inventions of this program.

## 1. Original finite page, full weighted operator and supports

Take the original finite periodic compact SU(2) Wilson measure mu, with density proportional to exp(-V) against probability product Haar, V=beta sum_p (1-Re U_p). Keep every spatial and temporal face, beta>=1, nonaliasing lengths, and the unit-radius S³ product metric of the integrated link report. The scalar positive operator H0=-Delta+grad V dot grad has the genuine invariant probability mu and a simple constant kernel on this connected compact manifold. H1 is the nonnegative weighted Hodge one-form operator, with closed form

    H[w]=sum_(e,f) ||nabla_f w_e||²_mu
                      + integral <w,(Ric+Hess V)w> dmu.

Use the actual exterior derivative d on configuration space, identifying dF with its metric gradient. H1 d=d H0, so d exp(-tH0)F=exp(-tH1)dF. All identities can first be checked for smooth fields by the compact weighted Bochner identity and scalar semigroup evolution, and extended through the closed forms. The time t here is diffusion time with generator coefficient one. It is NOT the original Euclidean lattice time or physical time.

Let the link graph join two distinct links when they share any original Wilson plaquette. A function F supported on S has dF only in those one-form components. Define c_(ef) as the number of faces shared by distinct e,f; set c_(ee)=0. The diagonal derivative term on the product manifold never mixes link component labels, and the Ricci term is block diagonal. For e!=f, the mixed curvature block R_ef=(Hess V)_ef vanishes if c_ef=0, and

    ||R_ef(U)||op <= beta c_ef,    sum_(f!=e)c_ef=18.

Indeed each mixed derivative of a single normalized plaquette trace along unit-speed link geodesics is a real part of a product containing exactly two unit tangent quaternion insertions and otherwise unit factors. Its absolute value is at most one, including inversed orientations. This is a bilinear bound for arbitrary unit tangents, not a bound on individual matrix entries requiring a color dimension factor. Each link belongs to six plaquettes, with three other links per face. Counting multiplicities gives the row-sum bound; the matrix c is symmetric.

## 2. Nonnegative weighted one-form evolution

For nonempty S set r_e=dist(e,S) in the link graph and W_e=exp(alpha r_e) with alpha>=0. W is a deterministic diagonal multiplier of the link labels, independent of the field configuration. On a finite page it is bounded, and it commutes with every componentwise covariant derivative. Let w(t)=exp(-tH1)w(0), with w(0) supported in S. The scalar product and norm below are in the actual original mu. Symmetry of the real quadratic form gives the exact weighted identity

    <W²w,H1 w> = H[Ww]
        + (1/2) sum_(e!=f) (W_e-W_f)² integral <w_e,R_ef w_f> dmu.

For complex fields use real parts, or restrict to real fields as here. The derivative and diagonal terms agree exactly on both sides before the correction, so the displayed correction contains only mixed blocks. This is a direct double-commutator identity, not an assumption that mixed blocks are positive. On adjacent links |r_e-r_f|<=1, so

    (W_e-W_f)²/(W_e W_f) <= 2(cosh(alpha)-1).

By Cauchy-Schwarz on the field integral, symmetry and the 18 beta row bound, the absolute correction is at most 18 beta (cosh(alpha)-1)||Ww||²_mu. Since H[Ww]>=0 for every one-form (it need not itself be exact or horizontal), differentiation of the squared norm yields

    d/dt ||W w(t)||²_mu
         <= 36 beta (cosh(alpha)-1) ||W w(t)||²_mu.

The initial weighted norm equals the unweighted norm. Gronwall and the intertwining therefore show

    ||1_(dist(e,S)>=d) d exp(-tH0)F||_mu
        <= exp[-alpha d+18 beta t(cosh(alpha)-1)] ||dF||_mu.   (1)

All norms use the true original Wilson law. No positive pointwise curvature, independent-link approximation or comparison to the site adjoint connection Laplacian is invoked. In particular the full nonnegative one-form derivative term is essential: bounding the pointwise diagonal by absolute values would pay a term of order beta t even at alpha=0 and would give only a linear-distance cone. For 0<=alpha<=1, cosh(alpha)-1<=alpha². Optimizing alpha=d/(36 beta t) when it is at most one gives exp[-d²/(72 beta t)]; otherwise alpha=1 gives the short-time exponential regime. This is a classical type of weighted off-diagonal estimate applied to the link-component graph of the actual diffusion, not a new estimate of Euclidean transfer propagation.

## 3. A separated source forces low stochastic spectral weight

Take real smooth gauge-invariant sources F,G on the same original page, centered using their exact original means. Let their link supports be distance d>=1 apart. Put M=||F||_2||G||_2 and J=||dF||_2||dG||_2. The reversible scalar integration by parts gives

    d/dt <exp(-tH0)F,G> = -<d exp(-tH0)F,dG>.

By (1), for each fixed alpha in (0,1] and T>0,

    |<exp(-TH0)F,G>-<F,G>|
       <= T J exp[-alpha d+18 beta T(cosh(alpha)-1)].          (2)

This only estimates preservation of the covariance at auxiliary stochastic times, not the magnitude of the initial physical covariance. No coincident norm is asserted uniformly bounded in the mesh.

Assume |<F,G>|>=c>0, and that the right side of (2) is at most c/4. Necessarily M>=c. Choose

    Lambda = log(4M/c)/T,  P_lo=1_(0,Lambda](H0).

The constant mode is absent by centering. The high spectral pairing has absolute value <=exp(-T Lambda) M=c/4, so

    |<exp(-TH0)P_lo F,P_lo G>| >= c/2,
    ||P_lo F||_2 ||P_lo G||_2 >= c/2.                          (3)

Gauge transformations preserve mu and the product metric; hence H0 and its spectral projections preserve the gauge-invariant subspace. Thus (3) gives nonzero positive low stochastic spectral components of the actual gauge-invariant sources, not a vertical gauge orbit or an unrestricted coordinate direction. On each finite page H0 has compact resolvent by ellipticity on a compact smooth manifold with strictly positive smooth density. The lowest positive gauge-invariant scalar eigenvalue is at most Lambda.

## 4. Fixed physical separation under the existing anchor hypothesis

Assume the admitted ordered pages of [the original native separated anchor](2026-12-02-native-trace-single-scalar-section-and-coherent-calibration.md) and [its heat-bath use](2026-12-03-native-anchor-heatbath-low-mode-obstruction.md): fixed positive physical separation including periodic seams, |<F,G>|>=c>0 for the chosen complete signed normalized source pair, with polynomial bounds M,J<=C a^(-P) for some fixed P. These assumptions must be qualified on the same actual period and original measure, NOT inferred from a formal continuum symbol. The fixed smooth local polynomial readout Psi of that report and the coefficient bound |b_(N,p)|<=a^(-o(1)) give polynomial derivative as well as value envelopes for the fixed-smear packets of bounded total test mass: each local derivative is bounded on its fixed compact stencil, the common a^(-4)b multiplier is polynomial, and the number of involved links on fixed physical pages is polynomial. This is an upper envelope, not a claim of a uniform coincident norm or a new proof of nonzero limiting anchor. If the anchor is not qualified, the following implication cannot be asserted for that sequence.

Assume all fixed physical page sizes are bounded above and below by positive constants, so delta/a<=d<=C/a for some delta>0. Write l=log(1/a) and choose a fixed k>2(P+2+q) with any prescribed q>0. For small a set alpha=k l/d<=1 and

    T=d²/(36 beta k l).

The exponent in (2) is at most -k l/2. Since beta>=1 and d<=C/a, T<=C a^(-2) for sufficiently small a. Hence the error in (2) is O(a^q), and (3) applies on sufficiently fine pages. The spectral window obeys

    Lambda = (36 beta k l/d²) log(4M/c)
           <= C beta a² log²(1/a).                           (4)

For the stipulated beta=O(log(1/a)) this tends to zero. Equation (4) is a conditional upper bound for the lowest positive **gauge-invariant stochastic diffusion eigenvalue** in coefficient-one normalization. Unlike the earlier heat-bath result, its quadratic-distance clock follows from the full nonnegative weighted one-form form. These operators are different, so this is not an ordering between their spectra. Nor is it a claim that the physical transfer eigenvalues tend to zero. A gapped continuum field can have a nonzero separated anchor and therefore also satisfy this stochastic obstruction.

## 5. Exact horizontal normalized mixed-operator obstruction

Use D and C from the integrated link report, H=D+C and D[w]>=(11/6)||w||²_mu. Choose f=P_lo F, nonzero and mean zero by (3). It is smooth on the finite page since the bounded low window contains finitely many smooth eigenfunctions, and it is gauge invariant. The exact one-form w=df is nonzero, horizontal pointwise (differentiating gauge invariance along each orbit) and gauge invariant as a one-form. By the spectral calculus and H1 d=d H0,

    H[df]=||H0 f||²_2 <= Lambda <f,H0 f>
         = Lambda ||df||²_mu.

It follows that

    0<= H[df]/D[df] <= (6/11) Lambda,
    -1<= C[df]/D[df] <= -1+(6/11) Lambda.                  (5)

This is an actual gauge-invariant exact-gradient trial, not the earlier divergence-free vertical gauge-orbit trial. It disproves a uniform positive relative form bound H>=epsilon D on ALL such gradients on anchor-qualified logarithmic refinement pages. It does not identify the normalized mixed operator's spectral projection with horizontal one-forms (D^1/2 need not preserve horizontality); the conclusion is the displayed form quotient. It also does not prove that an individual unprojected physical stress gradient has a small Rayleigh quotient, or that the slow stochastic source contribution has any prescribed absolute physical energy. Equations (3)-(5) preserve the source normalization and give a lower bound on the product of its stochastic low projections, not a bound on the physical inverse stress moment.

The concurrent open compact calculation has a distinct advantage: it provides an explicit horizontal trial without assuming a separated anchor, on an ordered open-box weak-coupling family. We do not extrapolate that family to the periodic clock. The present periodic conditional argument and the open-box construction both rule out a simple diagonal comparison; neither closes the physical scalar covariance.

## 6. Executed checks and custody

[Executable fixture](verify-wilson-horizontal-weighted-diffusion.py), exact working-file Git blob `cf83a3aa0e5efb2eabbba6b25456068497a13aec`, verified after repository upload. Executed locally with OPENBLAS_NUM_THREADS=1, Python 3.13.5, NumPy 2.3.5, SciPy 1.17.0. Exact rational finite-range signed PSD matrices check the weighted form identity and interaction envelope; matrix exponential checks independently compare the norm bound. Actual periodic geometry and integer quaternion words test the mixed plaquette incidence and bilinear derivative bound. Additional exact spectral quotient and numerical clock comparisons check the algebra of the conclusion. These are finite consistency tests, not Wilson field samples, a numerical diffusion-spectrum calculation, a formal proof of the anchor, or an independent mathematical referee.

Observed output:

    versions 3.13.5 2.3.5 1.17.0
    exact weighted form identities 96
    exact weighted interaction bounds 96
    numerical semigroup norm comparisons 384
    exact Wilson link incidence checks 5824
    exact mixed plaquette derivative checks 1080
    exact normalized Rayleigh checks 27
    numerical clock inequalities 30
    exact total 7123 numerical total 414

The analytic weighted estimate does not depend on any of the numerical results. The counts include repeated algebraic and incidence checks; they are not independent experiments. The general exponential-weight method is classical; the preceding conditional application to the project is not a priority claim. No external review or independent review of this new periodic derivation was obtained.

## Decision

The full nonnegative one-form operator yields a quadratic-distance stochastic source-propagation comparison despite the negative pointwise curvature. Conditional on the established program's nonzero separated anchor and polynomial budgets, genuinely horizontal exact low modes are compulsory with the window (4). A size-uniform diagonal comparison cannot be recovered by just eliminating gauge-orbit directions. Stop pursuing a uniform diagonal-gain argument as a proof shortcut. A meaningful further route must control the actual interacting physical scalar's spectral weight or use a source-resolved estimate that is compatible with these stochastic modes. No mass-gap proof, native inverse-5/2 moment, complete physical threshold, continuum existence or novelty claim. Preserve the concurrent receipt, frozen manuscript, approved application, original guide and protected main. No Phase 15, submission or outreach.
