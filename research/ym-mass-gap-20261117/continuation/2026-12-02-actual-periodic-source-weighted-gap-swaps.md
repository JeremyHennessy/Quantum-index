# Actual source-weighted periodic seam bound with a positive finite-rank cut inside each gap

2026-12-02 UTC. Obligation C / D1. Exact finite-regulator reduction and arbitrary prescribed ultraviolet accuracy for the reduction. No claim of a small neutral seam coefficient, decay, the missing trace moment, or a mass gap.

## True source windows, not raw replica splicing

Take the actual periodic SU(2) Wilson law, using complete gauge-slice interfaces in one lattice axis. Use two disjoint true source windows with a source-free gap in each direction around the circle. The windows must contain the full bare-variable dependence of their two signed observables, including temporal links; for an auxiliary conditional readout the resulting joint conditional source kernels must factor given the boundaries. A one-slice replacement of a finite native electric word is not used. This argument is for the bare periodic law and observables with this support, not for arbitrary stopped native posteriors.

Let x=(x1,x2) and y=(y1,y2) be the two endpoint pairs. Conditional on these four complete slices, the two source interiors are independent by the Wilson action factorization. This holds in link coordinates before gauge fixing, or in invariant physical coordinates using invariant source kernels. Integrating temporal connector gauges is Haar averaging and keeps the kernel positive. Fixed interface conventions and either distinct boundary-link windows or a consistent endpoint assignment are required. The exact normalized joint boundary density is

    J(x,y)=Z^(-1) W_F(x1,x2) W_G(y1,y2) K_d(x2,y1) K_e(y2,x1).

The known half-spatial boundary weights are allocated consistently between factors. Set h(x)=E[F|x], g(y)=E[G|y] by dividing each signed isolated window kernel by its own *positive unmarked* kernel. Then Cov(F,G)=Cov_J(h,g). No Gibbs action or normalization is altered here, and no collective modes are removed.

Write A=J(x,y)J(x',y'), B=J(x,y')J(x',y), Δh=h(x)−h(x'), Δg=g(y)−g(y'). The measure is the common product reference on x,x',y,y'. Two-copy symmetrization gives

    Cov_J(h,g) = (1/4) ∫ Δh Δg (A−B).
    W_h = (1/4) ∫ (Δh)^2 |A−B|,   W_g = (1/4) ∫ (Δg)^2 |A−B|.
    |Cov_J(h,g)| ≤ sqrt(W_h W_g).

Let μ be the actual x marginal. At positive Var h define ν_h(dx dx')=(Δh)^2 μ(dx)μ(dx')/(2 Var h), and use TV=½ L1. Then

    W_h = Var h E_(ν_h) TV(J_x ⊗ J_x', J_x' ⊗ J_x) ≤ Var h,

and likewise for the reverse direction. The zero-variance case gives zero. The log ratio log(A/B) is the sum of the two actual gap log cross ratios: all positive window factors and marginal scalings cancel exactly. In particular |A−B|=(A+B)|tanh(log(A/B)/2)|. The portion with |log(A/B)|≤ε contributes at most tanh(ε/2) Var h to W_h; the complement must be small under the true contrast-squared tilted *symmetric* pair law, not ordinary unweighted Wilson probability. The comparison has no sup norm or fourth moment of the raw source in its constants. However, controlling the two actual window projection variances in physical source units is a separate issue; a balanced single-cut anchor does not bound an unbalanced two-cut norm.

For direct versus wrap bookkeeping, set a_d=K_d(x2,y1)K_d(x2',y1'), b_d=K_d(x2,y1')K_d(x2',y1); define a_e,b_e in the other direction. After the common positive factors are stripped, A−B is
(a_d−b_d)(a_e+b_e)/2+(a_d+b_d)(a_e−b_e)/2. Neither term is replaced by a stationary vacuum expression or discarded.

## One positive finite-rank layer per gap suffices

Now apply the existing [pointwise character cutoff](2026-11-30-character-cutoff-transfer-spectrum.md) **at just one ordinary time step strictly within each unmarked gap**, leaving both source windows completely unchanged. Each temporal face kernel there is replaced by its positive convolution polynomial of degree D=O(log(1/a)) for any fixed desired power at logarithmic running coupling. The earlier relative bound ε_D, derived using [NIST's Bessel generating series](https://dlmf.nist.gov/10.35), holds uniformly in the actual link integrations, including nonflat fields; no weak-field cap is imposed. At fixed spatial physical period, at most C a^-3 factors per layer change. If their relative errors are ≤ε_D<1/2, both paired changes together have total log error bounded by η ≤ C a^-3 ε_D. All other layers, source kernels and spatial weights are exact. The gauge averaging and kernel integrations preserve relative order. The modified physical gap kernels are pointwise positive and finite rank, as compositions through the finite-rank kinetic convolution sandwiched by spatial weights and gauge averages. The finite rank can still be enormous; reduction is not a computational or uniform-in-volume gap certificate.

Each gap replacement has the same relative bound regardless of its length; the count is **two layers, not the time period**. Denote by Q the actual normalized positive boundary density in this modified comparison. Then e^(-2η)≤Q/J≤e^(2η). The conditional source regressions h,g are *identical* under both laws, since their entire separate windows were unchanged. For ε=exp(2η)−1, center h,g using J. Cauchy-Schwarz and the density ratio then yield

    |Cov_Q − Cov_J| ≤ (ε+ε²) sqrt(Var_J h Var_J g).

Similarly each of A,B changes by at most (exp(4η)−1) times itself. Since ∫(Δh)^2(A+B)=4 Var_J h, the reverse triangle inequality gives

    |W_h(Q)−W_h(J)| ≤ (exp(4η)−1) Var_J h,

with the corresponding g bound. The signed cross-ratio perturbation is bounded by 4η directly before normalization (the four normalizations cancel). Thus for this comparison **both the nonlinear contrast-weighted seam budgets and the complete connected source covariance** can be preserved to any prescribed relative-to-window-variance mesh power, without deleting light modes or estimating a raw-source sup norm. The same positive densities apply when a center-vacuum or contact subtraction has already been implemented by the chosen signed windows. This is not a justification for subtracting additional contact terms.

This extends the earlier stationary operator cutoff to these finite periodic *source-weighted nonlinear quantities*, not merely to powers of the transfer operator. It establishes a quantitative reduction, not the estimate required on the retained finite-rank kernels: a proof needs a small signed or source-weighted connected contribution from surviving neutral modes, the actual projection norms, and the correct large-period spatial limit.

## Independent checks and pivotal falsifiers

* Rare-state sharpness: for π=(1−p,p), let h be the centered unit-variance rare indicator and J=π⊗π(1+ρ h⊗h), with 0<ρ<1. Then TV(J,π⊗π)=2ρp(1−p)→0, but Cov(h,h)=W_h=ρ. The contrast tilt puts all its mass on unequal inputs. One cannot substitute unweighted thermal closeness for the error bounds above.
* A stationary transverse Gaussian Maxwell Fourier mode at frequency ω>0 has lag-r Gaussian correlation e^(-ωr). Its centered scalar square (unit norm) has connected response e^(-2ωr). Modes with ω tending to zero retain this neutral response for any fixed physical r. The exact comparison is compatible with this and with the established logarithmically soft countercontrols. Auxiliary electric cutoff rank neither raises these energies nor establishes a singlet threshold.
* Independent spectators can make a full absolute seam comparison large even when the signed signal is zero; see the [true replica seam ring](2026-12-02-actual-replica-slab-seam-ring.md). Controlling the full positive determinant can be stronger than necessary. The separate source weights retain the observable, but absolute value may still lose crucial cancellations. The next useful investigation is to estimate a reduced signed gap contribution before absolute values, not to infer decay from a small subset of cut coordinates.
* [Fixture](2026-12-02-verify-periodic-source-weighted-gap-swaps.mjs): 600 positive two-window factor checks with signed marks plus 12 exact rare-state comparisons. These are algebraic controls, not samples from physical Wilson gauge fields. The actual regulator reduction is an analytical pointwise-kernel comparison. Internal independent check only; no novelty or external review claimed.
