# An interacting retained-cut magnetic response survives vanishing local scores

December 11, 2026 UTC · Track A C/D1 · base a4364a27ed05e6ca50d4a1c0efed0841e722e316.

**Result.** In the actual compact SU(2) Wilson open-square rotor at a fixed positive physical period, make the temporal kinetic coefficient small **after** taking the time-mesh limit, with the physical magnetic coupling held strictly positive. Two signed plaquette measurements in opposite open arcs of the same two-cut law have identically zero conditional covariance. Their centered conditional means nevertheless have correlation tending to one. Under a change of the true magnetic coefficient the two within-arc conditional derivatives vanish in \(L^2\) quadratically in the soft parameter, while the derivative of their ambient covariance has a strictly negative nonzero limit. The entire order-one regular response is in the correlated cut marginal. This is a quantitative actual-Wilson counterexample to making the typical magnetic term small from local score control or rare-field excision. It is not a lower bound for the isotropic four-dimensional native stress.

## 1. Keep the true compact transfer, at a precise ordered limit

Use the [actual open-square Wilson rotor with fixed physical magnetic tilt](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md), with its tree-gauge radial class coordinate \(x\in(0,\pi)\) and its literal center-neutral spatial plaquette \(V(x)=\cos x\). It is the full gauge-invariant Hilbert space of that particular open page, not an imposed one-coordinate restriction of the periodic four-dimensional theory. Fix physical period \(B>0\), put \(a=B/N\), and set
\[
 b=2/(a\varepsilon^2),\qquad
 K_a(n)=\big[I_n(b)/I_1(b)\big]^4,\qquad
 T_{a,\varepsilon,g}=e^{agV/2}K_a e^{agV/2}.
\]
Here \(n\ge1\) in the sine basis after the exact radial unitary. The spatial Wilson coefficient is \(ag\) at each time slice, and \(g>0\) is fixed in physical units. Use the original period partition \(\operatorname{Tr}T_{a,\varepsilon,g}^N\), not a vacuum law or a different period. The construction uses the [strictly positive Wilson transfer](https://bib-pubdb1.desy.de/record/396349) and the exact Bessel eigenvalues. First send \(a\to0\) with \(\varepsilon>0\) fixed, then \(\varepsilon\to0\). The established norm-resolvent and trace-tail bounds give the Dirichlet Hamiltonian \(H_{\varepsilon,g}=-\varepsilon^2\partial_x^2-g\cos x\) up to an immaterial scalar \(-\varepsilon^2\).

For later use, at every positive fixed interval \(\tau\), \(T_a^{k_a}\) converges in trace norm to \(e^{-\tau(H_{\varepsilon,g}-\varepsilon^2)}\) when \(k_a a\to\tau\). To see this, first truncate the sum of the largest M eigenvalues using the old convergence of finite spectral projections. For \((\tau/2)\le k_a a\le2\tau\), the former Bessel trace-tail proof is unchanged with time \(\tau/2\): the ascending thermal labels below the Bessel turnover have a fixed Gaussian upper envelope and the rest has a summable geometric tail going to zero as a goes to zero at fixed epsilon. The scalar factor from the bounded magnetic potential is at most \(e^{2\tau |g|}\). Now let M increase. This proves the required joint-time path moments for bounded position insertions at all distinct times, with the same partition. At coinciding times bounded local products have their own single-slice interpretation.

Let \(0<d<B\) be the second cut relative to time 0, \(0<t_+<d<t_-<B\) the insertion positions, and \(\mathcal H=\sigma(X_0,X_d)\) the two actual endpoint data. Set \(F=V(X_{t_+})\), \(G=V(X_{t_-})\), \(\mu=E_g F=E_g G\), \(h_+=E_g[F\mid\mathcal H]\), \(h_-=E_g[G\mid\mathcal H]\). In discrete time take the same ordered positions rounded to the mesh. The exact loop factorization gives conditional independence of the **two open arc interiors at both cuts**. It does not give independence of the marginal effects of the two chosen cuts. In particular
\[
 C(g)=\operatorname{Cov}_g(F,G)=
             E_g[(h_+-\mu)(h_--\mu)],
 \qquad E_g\operatorname{Cov}_g(F,G\mid\mathcal H)=0 .        \tag{1}
\]
Writing the same calculation before centering makes clear that \(F,G\) may each be regarded as the signed centered plaquette without changing the result.

## 2. Bounds for both within-arc derivatives and the retained signed score

In the continuous-time path model put \(S=\int_0^B V(X_t)\,dt=S_++S_-\), with \(S_\pm\) over the two arcs. In the Wilson path use the exact dimensionless derivative of the exponent with respect to \(g\): \(a\sum_j V(X_j)\), giving half weight at a cut once in each arc. Work with the uncentered \(h_\pm\) when differentiating. Conditioning on the two endpoints gives
\[
 \dot h_+=\operatorname{Cov}_g(F,S_+\mid\mathcal H),\quad
 \dot h_-=\operatorname{Cov}_g(G,S_-\mid\mathcal H),\quad
 U=E_g[S\mid\mathcal H]-E_g S .
\]
The true marginal score is \(U\), not a bare derivative of either unnormalized arc kernel alone. Differentiating (1) gives the exact connected response
\[
 C'(g)=E_g[(h_--\mu)\dot h_+]+E_g[(h_+-\mu)\dot h_-]
            +E_g[(h_+-\mu)(h_--\mu)U].                   \tag{2}
\]
The derivative of the common unconditional centering disappears by zero mean, not by freezing the unconditional mean as a physical approximation. The factors include the same \(g\)-dependent partition. Bounded fields justify these differentiations also directly on the continuum loops.

For the limit proof apply the [Feynman–Kac representation](https://www.ams.org/journals/tran/1949-065-01/S0002-9947-1949-0027960-X/), with killing at 0 and pi. At period B, before imposing killing, write \(X_t=x+\sqrt2\varepsilon\,\mathfrak b_t\), where \(x\) is uniform Lebesgue on \((0,\pi)\) and \(\mathfrak b\) is a standard real Brownian bridge of duration B independent of x. The free diagonal heat multiplier \((4\pi \varepsilon^2 B)^{-1/2}\) is constant and cancels. The exact normalized law reweights by survival times \(\exp[g\int_0^B\cos X_t\,dt]\). In the unweighted product reference, at each bridge realization, the proportion of initial x failing survival is at most \(2\sqrt2\varepsilon\sup|\mathfrak b|/\pi\), capped at one. The exponential tilt is bounded above and below on surviving paths, uniformly on a compact g range. The replacement of its exponent by \(Bg\cos x\) costs \(O_{B,g}(\varepsilon\sup|\mathfrak b|)\) in the likelihood (cosine is globally 1-Lipschitz). Thus the actual law of \(X_0\) differs in total variation by \(O_{B,g}(\varepsilon)\) from
\[
 d\nu_\theta(x)=\frac{e^{\theta \cos x}}{\pi I_0(\theta)}\,dx,
 \qquad \theta=Bg,                                       \tag{3}
\]
using the [Bessel integral](https://dlmf.nist.gov/10.32.E3). This is uniform Lebesgue before weighting, **not SU(2) Haar class density**: the radial Haar factors have already been transferred unitarily to the sine-coordinate heat kernel. Using \(\sin^2 x\,dx\) here would give the wrong limiting covariance. Every fixed moment of the Brownian-bridge supremum is finite, so uniformly over positions on the circle and g in a compact set,
\[
 \|V(X_t)-V(X_0)\|_{L^p(P_g)}\le C_{B,g,p}\varepsilon .
\]

Use conditional Jensen to deduce \(h_+=V(X_0)+O_{L^4}(\varepsilon)\) and \(h_-=V(X_0)+O_{L^4}(\varepsilon)\). In the same norm \(U=B(V(X_0)-E_g V(X_0))+O(\varepsilon)\). To estimate \(\dot h_\pm\), subtract the \(\mathcal H\)-measurable \(V(X_0)\) from F or G and the appropriate arc length times \(V(X_0)\) from its score. Each resulting \(L^4\) norm is \(O(\varepsilon)\) (use the time integral and Minkowski for the second). Conditional Jensen and Hölder on both terms of a conditional covariance imply \(\|\operatorname{Cov}(A,D\mid\mathcal H)\|_2\le2\|A\|_4\|D\|_4\). Hence both \(\|\dot h_\pm\|_2\le C\varepsilon^2\). The two conditional means, with their actual centering, differ by \(O(\varepsilon)\) in \(L^2\), each with variance bounded away from zero at fixed g. Therefore \(1-\operatorname{Corr}(h_+,h_-)=O(\varepsilon^2)\), using the squared distance between the two normalized centered vectors. In a model that independently redraws the two cut records the connected covariance would be identically zero, making an order-one error despite small within-arc sensitivity.

Combining (1) and (2) yields
\[
 \begin{split}
 C(g)&=\kappa_2(\theta)+O(\varepsilon),\\
 \|\dot h_\pm\|_2 &\le C\varepsilon^2,\quad
 E_g[(h_+-\mu)(h_--\mu)U]=B\,\kappa_3(\theta)+O(\varepsilon),\\
 C'(g)&=B\,\kappa_3(\theta)+O(\varepsilon),
 \end{split}                                             \tag{4}
\]
where \(\kappa_j\) are the cumulants of \(\cos x\) in (3). To verify these sequentially for the **actual time-discrete** Wilson cut, no convergence of conditional densities or interchange of the two limits is needed. The \(L^4\) bounds on increments transfer by the fixed-positive-gap traces just proved; for the scores use Jensen on their bounded Riemann sums and dominated convergence of the corresponding joint-time moments (the exceptional coincident times have measure zero). The same joint-time traces with one magnetic insertion give convergence of the full covariance derivative; the exact cut algebra and the bounds on both \(\dot h\) then identify the retained contribution to the stated error. This method also transfers the estimates of cut-to-mark increments by conditional Jensen without requiring a lower bound on all two-cut densities.

## 3. Strict sign at every positive physical tilt

Let \(r(\theta)=\int\cos x\,d\nu_\theta\). Differentiation of (3) gives \(r'=\kappa_2>0\), \(r''=\kappa_3\), and \(r>0\) for positive theta by symmetry at zero and monotonicity. Integrating the derivative in x of \(\sin x\,e^{\theta\cos x}\) gives the exact ODE
\[
 r'=1-r/\theta-r^2 .
\]
At small positive theta, the uniform-angle moments \(E_0 V^2=1/2,\ E_0 V^4=3/8\) and parity give \(r''=-3\theta/8+O(\theta^3)<0\). At any first positive zero of r'', the differentiated ODE gives \(r-\theta r'=2\theta^2 r r'>0\), and then
\[
 r'''=2(\theta r'-r)/\theta^3-2(r')^2<0.
\]
The first crossing from negative would instead have \(r'''\ge0\). Thus \(B\kappa_3(Bg)<0\) for all \(g>0\), uniformly bounded away from zero if g lies in a compact positive interval at fixed B. This exact sign, not a simulation, proves that the ordinary correlated term can change the normalized response at order one under a physically finite regular variation. The per-slice action change is only \(a\,dg\,V\); having small per-slice size and bounded moments is not a reason for the accumulated physical effect to vanish.

**Plateau and rare-field tests.** In the same actual rotor and order of limits the [independently derived positive-frequency band](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md#3-detect-interacting-positive-frequencies-without-following-individual-modes) has order-one positive mass at \(\omega\asymp\varepsilon\). For fixed times in the period, its positive exponential weight is bounded below uniformly as epsilon shrinks. Removing the exact equal-energy plateau from C therefore does not make the cross-arc response vanish: all its nonstatic surviving weight is in (1), as there is no other conditional covariance. This does **not** claim an order-one derivative of the plateau-subtracted quantity; the derivative of the plateau itself is not identified by (4). The obstruction is typical: \(F,G,S\) are uniformly bounded, so changing the law by conditioning on the complement of a fixed event of vanishing probability perturbs their ordinary connected moment and its likelihood-score derivative by \(O(P_g(E))\), with no physical unknown norm hidden there. This does not state a quantitative derivative bound for an event moving with g. The [finite rare Wilson field comparison](2026-12-11-native-finite-magnetic-rare-matching.md) is compatible; it controlled rare disturbances and never asserted the typical regular response was small.

**Decision.** The inference “small conditional scores on both sides + a normalized period + controlled rare fields implies small ambient signed change” is false in a genuinely interacting compact Wilson transfer, even with no nontrivial flux and fixed physical time separation. This is an anisotropic fixed open square and a bounded literal plaquette mark, not the complete normalized four-dimensional trace; it supplies neither an isotropic counterexample nor an extra Ward estimate. It does not rule out a native stress-specific cancellation or an interacting estimate of the actual correlated cut marginal. Do not repeat independent-exterior or one-sided tilting mechanisms: prioritize that retained joint law or a directly controlled signed magnetic transition in its original physical band. Maxwell, logarithmic soft weight, coherent curvature, hidden states, sign and perimeter/source controls remain required. No inverse-5/2 summability, common threshold, continuum existence, manuscript or priority claim.

**Verification.** [Reproduction](verify-wilson-rotor-retained-magnetic-score.mjs) checks 108 positively propagated finite-difference rotor configurations, comparing the exact two-endpoint split to an independent transfer trace and centered finite differences. It checks 36 soft-parameter sequences across two grids and two step counts and 16 angular ODE, sign and derivative values. The diagnostic is a positive finite-difference Dirichlet heat calculation, not the discrete Bessel Wilson regulator; its link to the latter is the analytic trace convergence and exact Wilson conditional geometry above. No independent referee.