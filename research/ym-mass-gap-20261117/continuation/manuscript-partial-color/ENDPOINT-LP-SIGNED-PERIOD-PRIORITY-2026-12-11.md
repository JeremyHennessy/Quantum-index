# Original-period endpoint Lp budgets for signed Wilson deletion

December 11, 2026 UTC · Track B, theorem-level audit and additive companion to frozen Theorem 2; also a bounded Track A source-normalization tool. Base b4e04503ac3c7dabba1c0b86878e1802ecd81627. Frozen manuscript unchanged.

**Result and attribution.** The original-period signed trace comparison need not pay a worst-case mark, nor even a raw \(L^p\) norm of the mark inside a slab. Under the exact same genuine blank-time guard, it pays the **\(L^p\) norm of the original endpoint-conditioned signed response**, at the desired fractional exponent and original period. The result also holds for noncommuting matrix marks with normalized internal trace and no dimension factor. This is a direct application of classical even kernel cycles, Araki’s trace inequality, Hölder and Stein interpolation to the actual Wilson clock, not a new general operator theorem or a priority claim. The genuinely interacting input that remains a candidate contribution is the **uniform repeated proper-color rare cost at the actual Wilson half-layer**. A paid endpoint norm is a new use of that input, not a proof of physical-scale decay.

## 1. Exact observed norm, not a fitted source bound

Let \(A=RR^*/\Lambda\) be the original positive native Wilson midpoint transfer, with the positive gauge-compatible position-kernel interpretation, on the frozen theorem's compatible pages. Let \(N\) be the original period, \(Z=\operatorname{Tr}A^N\), and \(\mathbb P_N\) its original probability law. A body has \(d\ge1\) genuine steps and contains the whole possibly signed mark \(F\); other marked windows and retained source data lie outside this body. In the original path law the endpoints \(x,y\) have measure
\[
 \nu_{N,d}(dx,dy)
    =Z^{-1}A^d(x,y)A^{N-d}(y,x)\,dx\,dy ,
\]
where these expressions mean the exact unmarked kernels on the authorized cut (integrals can be written on the raw slice with the invariant projection). If the prescribed Wilson geometry includes a refined kinetic half-layer, keep its original positive gluing and the same midpoint trace. Let \(G(x,y)=\mathbb E_N[F\mid x,y]\) using the exact inside bridge. Given the endpoints, exterior weights cancel in this conditional expectation by the exact original slab factorization. The signed body kernel is exactly \(X_G(x,y)=A^d(x,y)G(x,y)\); zero-measure fibers may be omitted consistently. The conditional mean cannot be replaced by a single unmarked exterior average.

Permit an auxiliary fixed matrix size \(r\), including \(r=1\), with \(\tau_r=\operatorname{Tr}_{\mathbb C^r}/r\), and use the normalized-in-\(r\) Schatten norms in the path and operator spaces below. This auxiliary matrix index is not replacing the compact Gauss projection. Each matrix entry of the mark must admit the same qualified original path readout. Set \(\ell=s+t+d\le N/2\) with actual untouched blank side lengths \(s,t\ge0\), \(p=N/\ell\). If \(p\) is not even let \(q_\pm\) be its adjacent even orders and assume \(q_+d\le N\); at an even \(p\) just require \(pd\le N\). Then
\[
 \boxed{\displaystyle
 \frac{\|(A^s\otimes I_r)X_G(A^t\otimes I_r)\|_{S_p(\operatorname{Tr}\otimes\tau_r)}}{Z^{1/p}}
   \le
   \left(\int \tau_r(|G(x,y)|^p)\,d\nu_{N,d}\right)^{1/p}
   \le \left(\mathbb E_N\tau_r(|F|^p)\right)^{1/p}. }\tag{1}
\]
Convexity of the \(p\)-th power of the Schatten norm gives the second inequality by conditional Jensen. The first inequality measures the actual physical-size endpoint values after **all** applicable signed cancellations, not a scalar substitution \(F\to |F|\) in the trace. Initially take bounded marks; by density (1) extends the marked-operator map to the corresponding \(L^p(\nu_{N,d};S_p(\tau_r))\) closure. The trace comparison below uses the literal marks with their given support.

## 2. Proof with exact integer residual arcs and a varying interpolated mark

Fix any even \(q=2m\) with \(qd\le N\), and put \(g=N/q-d\) (in this proof a length, not a field). Write \(\widetilde A=A\otimes I_r\). The Araki–Lieb–Thirring trace-power inequality applied to \(X_G^*X_G\) and \(\widetilde A^{2g}\) gives
\[
 \|X_G\widetilde A^g\|_{S_q}^q
 \le (\operatorname{Tr}\otimes\tau_r)\big[(X_G^*X_G)^m\widetilde A^{qg}\big].
\]
Likewise on the left use \((X_GX_G^*)^m\). The right sides have a genuine kernel-cycle expansion with \(q\) body arcs, plus the actual integer residual arc \(qg=N-qd\). When \(qg=0\) use the direct cycle: no fractional position kernel is invoked. Expanding the body alternates \(G(x,y)\) with \(G(y,x)^*\). The absolute internal trace of the product is bounded by the product of the individual normalized Schatten \(q\) norms by ordinary noncommutative Hölder. For each of the \(q\) placements its two endpoints have exactly \(\nu_{N,d}\), or its reflected measure, which is equal because \(A\) is self-adjoint with symmetric positive kernel. Scalar Hölder on the **same** periodic measure pays that product by \(\int\tau_r(|G|^q)d\nu_{N,d}\). No independence among those \(q\) arcs, decoupling across sites, extrapolation in \(N\), or multiplication by \(r\) has been used. The only unnormalized weight is \(Z\).

At fixed even \(q\), three-lines between the two unilateral bounds by imaginary powers of the positive \(\widetilde A\) gives the same norm for any left/right split of length \(g\). As in the [prior guarded signed-period comparison](GUARDED-FRACTIONAL-SIGNED-PERIOD-2026-12-10.md), preserve the original signed block at the target clock and allow the endpoint guard at the two analytic boundaries. Here also interpolate the mark, rather than using two different fixed-\(G\) moments with an arithmetic loss. Let \(G=U|G|\) be its pointwise polar decomposition, set
\[
 v(z)=(1-z)/q_-+z/q_+,\quad
 G_z=U|G|^{pv(z)},\quad
 g(z)=Nv(z)-d,\quad u=s/(\ell-d),
\]
and \(1/p=v(\theta)\). For zero polar values use zero; both boundary real exponents are positive. At each boundary \(q\) the imaginary power on the auxiliary singular support is unitary and
\[
 \int\tau_r(|G_z|^q)d\nu_{N,d}
       =\int\tau_r(|G|^p)d\nu_{N,d}.
\]
Apply complex Schatten interpolation to
\(\widetilde A^{u g(z)} X_{G_z}\widetilde A^{(1-u)g(z)}\). The imaginary powers of \(\widetilde A\) also do not increase the boundary norms. At \(z=\theta\), \(G_\theta=G\) and the left/right lengths are exactly \(s,t\). The two boundary ideal bounds interpolate to \(Z^{1/p}(\int\tau_r|G|^p)^{1/p}\), not to the larger log-convex combination of fixed-\(G\) norms at \(q_-\) and \(q_+\). For \(\ell=d\) the guarded case is already even. For rigorous analyticity use finite spectral compressions commuting with \(A\), in the physical positive support; the scalar powers of bounded \(G\) are uniformly analytic on inner strips because \(x^\epsilon|\log x|^j\) is bounded at zero for all \(j\). Take increasing compressions and use lower semicontinuity of the Schatten norms. Standard finite-dimensional trace ideal inequalities with normalized auxiliary trace have the same constants. Completion of bounded marks gives the stated \(L^p\) extension. 

For a single time-slice multiplication mark the body has \(d=0\), \(X_G=M_G\) and the endpoint law collapses to the single site law \(Z^{-1}A^N(x,x)\,dx\). Direct Araki at any \(p\ge2\) gives the same one-side bound because \((M_G^*M_G)^{p/2}=M_{|G|^p}\) and \(p g=N\); split with three-lines as before. No guard for this particular class does not imply no guard for a genuine path body. Indeed the explicitly [positive gapped five-state example in the prior note](GUARDED-FRACTIONAL-SIGNED-PERIOD-2026-12-10.md#4-explicit-gapped-positive-control-failure-without-guards) at \(N=3,d=\ell=1,p=3\) violates even the larger sup budget. Its exact \(L^3\) endpoint norm is at most one since \(|G|\le1\); hence (1) without guard fails there too. The example is not an actual Wilson lattice and is not evidence that guard-free control fails in all Wilson geometries.

## 3. Exact insertion into the interacting deletion and its limits

For each protected signed body retain the full bridge mean \(G_j\), the exact gauge and physical factors and its original shifted path. Use (1) for each real arc allocation \(p_j=N/\ell_j\) meeting its guard and use the existing actual proper-color period bound for each **untouched eligible** blank arc. Expand one blank replacement at a time. Schatten Hölder still has \(\sum_j1/p_j=1\), so all \(Z^{1/p_j}\) factors cancel only the original \(Z\); unedited and edited traces use the same denominator. The previous error bound therefore becomes
\[
 \left(\prod_{\text{signed windows }j}\|G_j\|_{L^{p_j}(\nu_{N,d_j};S_{p_j}(\tau_r))}\right)
 \sum_{\text{selected blank edits }i} 2e^{-c m_i}.
\]
Projectors on the physical blank space are tensored with the auxiliary identity; using normalized \(\tau_r\) leaves their costs unchanged. The actual sources are not modified by replacing their kernels with an absolute product. An original signed window with a guard failure, material support intersecting an edited cut, or uncontrolled amplification is not covered.

The distinction can be arbitrarily large even on an actual interacting compact Wilson bridge. Choose positive compatible Wilson parameters and an interior spatial plaquette \(Y\) of a body of at least two steps. Put \(F_M=f(x,y)+M(Y-\mathbb E_N[Y\mid x,y])\), where \(f\) is a fixed bounded gauge-invariant endpoint mark and the full body lies inside the approved guarded window. The path kernel is **identical** to that of \(f\) for every \(M\), because the exact conditioned innovation has zero mean. Since the conditional compact bridge law has positive density across nonconstant plaquette values on a positive-measure set of endpoints, the \(L^p\) norm of its centered innovation is positive. Both raw \(L^p\) and sup bounds on \(F_M\) can diverge with \(M\), while its exact cost in (1) stays fixed. This is a demonstration of the precise cancellation allowed by the norm, not an assertion that the original physical stress has this form. A literal calibrated physical source can still leave an unbounded conditional mean. In particular negligibly rare global fields do not control their contribution to \(G_j\).

For an ordinary Wilson face with \(D=\beta(1-\Re U_p)\), an actual reviewed exponential moment \(\mathbb E_Ne^{tD}\le C\) at a fixed \(t>0\) gives \(\|D^\alpha\|_p\le(\alpha p/(et))^\alpha C^{1/p}\) for \(\alpha>0\), directly by maximizing \(v^{\alpha p}e^{-tv}\). This supplies an explicitly volume-uniform **example** of the source norm at fixed \(p\) in the qualified regime, from the earlier actual site or charged midpoint bound. It does not replace the constant-period source weight of a physically renormalized stress, and \(p=N/\ell\) may grow when the protected window shrinks. The kernel comparison itself is independent of that growth but the moment cost is not.

## 4. Theorem-level priority decision

| Checked named result | What it supplies | What is new here, or remains unresolved |
|---|---|---|
| [Simon, Pacific J. Math. 97 (1981), pp. 471–474, (1)–(3) and Remark 2](https://msp.org/pjm/1981/97-2/pjm-v97-n2-p20-s.pdf#page=2) | Even cyclic kernel majorant and failure of generic non-even domination. | No new majorant theorem. Our target norm is a conditional original-period \(L^p\), not a pointwise matrix majorant. The mirrored periods and guard are essential. |
| [Araki, Lett. Math. Phys. 19 (1990), pp. 167–170](https://doi.org/10.1007/BF01045887) and [Stein, Trans. AMS 83 (1956), pp. 482–492](https://doi.org/10.1090/S0002-9947-1956-0082586-0) | The required trace-power inequality, analytic-family interpolation method; ordinary Schatten Hölder and complex ideal interpolation are classical. | The exact matching \(qg=N-qd\) and varying polar power combine them here to preserve original-clock conditional normalization for signed path marks. **Direct synthesis**, not independent novelty of the operator calculus. |
| [Biskup–Chayes–Starr, §2.3 Theorem 2.4 and (2.23), §3.2 Theorem 3.7](https://arxiv.org/pdf/math-ph/0509017#page=7) and [Bhattacharjee–Bhattacharya–Lockwood–Romanov, v6 Theorem 140 and Proposition 160](https://hexagonmath.org/pdf/2610.00341v6#page=77) | Reflect and disseminate disjoint quantum insertions or compact Wilson site events; actual interacting joint site rarity in the latter. | These are real predecessors for positivity and rarity, not an estimate of the specified kinetic split and soft proper-subset projector. The endpoint norm result does not itself price the repeated, normalized Wilson midpoint rare cost. |
| [Draper–Gupta, §§3.1–3.3, (38)–(54)](https://arxiv.org/html/2610.23681v1#S3), and [Liang–Qian, §2 Theorem 1, (8)–(9)](https://arxiv.org/html/2611.14188v3) | Source seams for Wilson irrep/intertwiner thermal readout, and quantitative whole-window high electric wall truncation for compact U(1) Hamiltonian respectively. | The seam geometry and whole-window strategy are not novel. Neither cited theorem supplies the actual compatible isotropic SU(2) **low proper-subset** midpoint rare estimate and consequent native signed finite-period comparison. The retained Wilson-specific estimate remains a substantive candidate, **priority unresolved**, not a proof that no precedent exists. |

**Decision.** Keep this precision improvement additive. Do not present generic compression, generic even Hölder or analytic interpolation as a manuscript novelty. The candidate scientific contribution continues to be the actual repeated interacting Wilson half-layer proper-color rare cost with identical original partition and checkable geometric clearance; the separate moving-degree rank contribution remains under its own audit. In Track A there is a usable new budget for already-controlled conditional source windows, not a bound for the unpaid covariance between actual retained means or near-null normalized stress. No readiness, inverse moment, or mass-gap change.

**Verification.** [Fixture](verify-same-period-endpoint-ideal.mjs) checks 4,410 even anchors, 19,440 fractional inequalities with actual scheduled blank allocations, 4,860 clock identities, 2,520 constant-matrix equality controls, 450 genuinely noncommuting families and 24 exact rational cancellations of conditional bridge innovations. An exact rational negative control repeats the unguarded \(p=3\) obstruction. The analytic proof rather than these checks justifies (1); no separate referee in this batch.
