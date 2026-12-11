# The nonstatic retained Wilson rotor response has an exact small-tilt cusp

December 11, 2026 UTC · Track A C/D1 · base ce99dfd7e218e1a9c625ad0ec5be6cd751264962.

**Result.** The actual compact open-square Wilson rotor's changing cross-cut covariance is not explained away by its equal-energy plateau. After subtracting that plateau at each actual regulator, the fixed-period response has a limit equal to a **classical within-orbit variance averaged over the true Gibbs energy distribution**. At small positive physical magnetic tilt its decrease from the untilted value is of order the square root of tilt, with a strictly positive explicit coefficient. In contrast the total covariance changes smoothly, only at quadratic order. This is a new **nonstatic** obstruction to dropping the correlated cut marginal, not a claim about the isotropic four-dimensional source.

## 1. Original Wilson period and exact nonstatic split

Use the same bounded gauge-invariant spatial mark \(V(x)=\cos x\), \(x\in(0,\pi)\), physical coupling \(g>0\), physical period \(B>0\) and actual two-cut law as in the [retained magnetic response](2026-12-11-wilson-rotor-retained-magnetic-score.md). The original transfer, in its exact physical Dirichlet radial chart, is
\[
 T_a=e^{agV/2}K_a e^{agV/2},\qquad
 K_a(n)=\big[I_n(2/(a\varepsilon^2))/I_1(2/(a\varepsilon^2))\big]^4,\quad n\ge1.
\]
Here \(N a=B\), and **first** \(a\to0\) at each fixed \(\varepsilon>0\); **then** \(\varepsilon\to0\) at fixed g and B. Time and spatial coupling have distinct scalings. Keep all original plaquettes of this open model and the original vacuum normalization (a common scalar in the Hamiltonian cancels exactly in normalized traces). The [established norm-resolvent and original-period trace-tail bounds](2026-12-09-wilson-rotor-fixed-magnetic-tilt.md) give
\[
 H_{\varepsilon,g}=-\varepsilon^2\partial_x^2-g\cos x
\]
up to that scalar. Choose the two literal plaquette insertions separated by \(t\in(0,B)\) in different open arcs between the actual cut variables. Conditional covariance given the two cuts is exactly zero at all regulators by the Wilson Markov splitting. Thus their entire connected covariance is the covariance of the two signed conditional means.

Subtract the connected equal-energy term before the soft limit. At fixed ε after the time limit, with real normalized Dirichlet eigenvectors and eigenvalues \(E_n\), the ordinary covariance, centered plateau and off-diagonal remainder are
\[
 \begin{aligned}
 C_{\varepsilon,g}(t)
 &=Z^{-1}\operatorname{Tr}(e^{-(B-t)H}V e^{-tH}V)-\mu_\varepsilon^2,\\
 P_{\varepsilon,g}
 &= Z^{-1}\sum_n e^{-BE_n} |V_{nn}|^2-\mu_\varepsilon^2,\\
 D_{\varepsilon,g}(t)
 &=C_{\varepsilon,g}(t)-P_{\varepsilon,g}
 = Z^{-1}\sum_{i\ne j}e^{-(B-t)E_i-tE_j}|V_{ij}|^2 .
 \end{aligned}                                                   \tag{1}
\]
The continuum Dirichlet eigenvalues are simple. At finite Wilson time mesh, define the plateau by the **whole actual degenerate transfer blocks**, not diagonal entries in an arbitrarily chosen basis. For fixed ε the previously verified physical spectral convergence gives those low projections of rank one eventually, on any finite cutoff avoiding the limiting eigenvalues. For the remaining plateau tail apply \(\sum_j|V_{ij}|^2\le1\) and the same actual-period trace-tail bound. This justifies the time limit of the plateau in (1), in addition to that of the full normalized pairing. Thus (1) does not replace the finite Wilson action by a fictitious heat kernel or delete off-diagonal near degeneracies as exact zeros.

## 2. Direct spatial eigenstate law, including the turning points

Put \(q_E(x)=E+g\cos x\). For each regular classical energy \(E>-g\), \(E\ne g\), define
\[
 \overline V_g(E)=
 \frac{\int_{q_E>0} \cos x\,q_E(x)^{-1/2}\,dx}
      {\int_{q_E>0} q_E(x)^{-1/2}\,dx},\qquad x\in(0,\pi).
                                                               \tag{2}
\]
This is the expectation along the one-dimensional orbit with the actual dwell-time measure, not the uniform position mean.

Here is an elementary proof of spectral diagonal convergence, without a WKB approximation at a turning point. Extend a Dirichlet eigenfunction oddly to the \(2\pi\)-periodic circle, and normalize there. The smooth even potential makes this an exact periodic eigenfunction. For a sequence \(\varepsilon\to0\), \(E_\varepsilon\to E\) regular, take a weak limit \(\rho\) of \(|\phi_\varepsilon|^2dx\). The positive derivative-energy measures are bounded by the eigenvalue identity. On the circle, the exact weak identities, with the current energy in \(q\), are
\[
 \begin{aligned}
 \varepsilon^2\int f|\phi'|^2
   &=\int f q|\phi|^2+\tfrac{\varepsilon^2}{2}\int f''|\phi|^2,\\
 \partial_x(\varepsilon^2|\phi'|^2+q|\phi|^2)&=q'|\phi|^2.
 \end{aligned}
\]
The first follows by integration by parts, the second by differentiating and using the eigen-equation. In the limit the derivative-energy measure is \(q_E\rho\ge0\), so there is no mass in a forbidden region. The identities give \(2(q_E\rho)'=q_E'\rho\). Where \(q_E>0\) they imply \((\sqrt{q_E}\rho)'=0\), so the density is a constant times \(q_E^{-1/2}\). On the circle the allowed set is one connected interval containing x=0, or the full circle. Its flux \(q_E\rho\) approaches zero at each simple turning point, so the derivative has no point mass there. A putative atom of \(\rho\) at that point is then excluded by \(q_E'\ne0\). The odd extension also treats the endpoints and excludes spurious wall masses where \(q_E>0\). Normalization and evenness give (2) for \(V_{nn}\) on the half interval. This is the 1D weak analogue of classical flow invariance of semiclassical measures; compare [Zworski, §5.2, Theorems 5.3–5.4](https://math.jhu.edu/~lindblad/633/Zworski_final.pdf#page=112). The proof here is direct for this rotor.

The convergence is uniform on each compact regular energy range by subsequence contradiction and continuity of (2). The energy counting law needed to integrate it follows by partitioning \((0,\pi)\), comparing Dirichlet and Neumann counts with the extremal potential on each subinterval, and then refining the partition:
\[
 \varepsilon\,\#\{n:E_n\le E\}\longrightarrow
 \pi^{-1}\int_0^\pi\sqrt{(E+g\cos x)_+}\,dx.
\]
There are no phase-space atoms at the bottom or separatrix; their omitted neighborhoods have arbitrarily small normalized heat weight. The finite heat tails are uniform by the free Dirichlet comparison \(E_n\in[\varepsilon^2 n^2-g,\varepsilon^2 n^2+g]\), applied at B and B/2. Thus the plateau limit is \(\operatorname{Var}(\overline V_g(\mathcal E))\) for the phase law
\[
 (X,P)\sim Z_{\rm cl}^{-1}e^{-B(P^2-g\cos X)}\,dX\,dP,\qquad
 \mathcal E=P^2-g\cos X.
\]
The [original rotor short-noise trace and covariance result](2026-12-11-wilson-rotor-retained-magnetic-score.md) gives \(C_{\varepsilon,g}(t)\to\operatorname{Var}(V(X))\) at each such t. Disintegrating in \(\mathcal E\) gives the conditional law (2). In particular the exact nonstatic result is
\[
 \boxed{D_B(g)=\lim_{\varepsilon\downarrow0}D_{\varepsilon,g}(t)
       =\mathbb E_{B,g}\!\left[\operatorname{Var}(V(X)\mid \mathcal E)\right]>0.}     \tag{3}
\]
Strict positivity follows, e.g., from any positive heat-weight regular interval of energies above g where the position variable is not constant. No claim of interchange between a g-derivative and the two regulator limits is used.

This really is an arbitrarily soft **positive** frequency contribution, not a replacement plateau. In (1) use \([H,V]=-\varepsilon^2(V''+2V'\partial_x)\) and the thermal expectation of \(\varepsilon^2|\partial_x|^2\), bounded uniformly by the free heat comparison. Convexity bounds \(e^{-(B-t)E_i-tE_j}\) by a convex combination of \(e^{-BE_i}\) and \(e^{-BE_j}\). Thus the second Bohr-frequency moment is \(O_{B,g}(\varepsilon^2)\). At the symmetric separation \(t=B/2\) the two frequency signs have equal weight and exactly zero is already removed; the positive window \((0,\sqrt{\varepsilon}]\) has limit \(D_B(g)/2\). At any fixed \(0<t<B\) this same limit follows from the factor \(e^{(B/2-t)(E_j-E_i)}\) on that window and the same tail bound outside. The periods used in these comparisons are the actual original ones.

## 3. What a small magnetic change does after exact plateau removal

Write \(\theta=Bg\) and, for \(r>-1\), \(m(r)=\overline V_1(r)\). Values at the critical points are immaterial. For \(r\ge2\), the zero uniform-angle mean of \(\cos x\) and \((1+\cos x/r)^{-1/2}=1+O(1/r)\) imply \(|m(r)|\le C/r\). Elsewhere \(|m|\le1\). Scaling momentum by \(P=\sqrt g\,u\) therefore yields
\[
 E[\overline V_g(\mathcal E)^2]
  = \frac{\sqrt\theta\, J(\theta)}
          {\sqrt{\pi}\,\int_0^\pi e^{\theta\cos x}\,dx},
 \quad
 J(\theta)=\int_0^\pi dx\int_{\mathbb R}du\
 e^{-\theta(u^2-\cos x)}m(u^2-\cos x)^2.                 \tag{4}
\]
Both \(J(0)\) and its right derivative are finite by the \(u^{-4}\) tail of \(m^2\), leaving an integrable \(u^{-2}\) tail after one derivative. \(J(0)>0\) because \(\mathcal E/g<-1/2\) has positive phase area and then \(V>1/2\) along the allowed orbit. The ordinary variance of the canonical position law is \(1/2+O(\theta^2)\) by evenness, and its squared mean is \(O(\theta^2)\). At \(g=0\), the diagonal cosine entries of the free sine states vanish exactly. Consequently
\[
 D_B(g)=\tfrac12-c\sqrt{\theta}+O(\theta^{3/2}),
 \qquad c=J(0)/\pi^{3/2}>0 .
\]
Also the derivative of the **limiting** function with respect to θ is \(-c/(2\sqrt\theta)+O(\sqrt\theta)\). For any sufficiently small fixed positive θ, the two true positive couplings \(g=\theta/B\) and \(4g\) thus have a nonstatic difference \(-c\sqrt{\theta}+O(\theta^{3/2})\), strictly separated as the regulators tend in their stated order. The small within-arc conditional scores at both couplings do not account for this difference. It is the **retained joint law's nonstatic response**, despite the fact that the raw covariance changes only by \(O(\theta^2)\) in that comparison. No claim about the limit of the derivative of the finite-regulator spectral projectors is needed.

As an independent scale check, \(\theta^2D_B(g)\to1/4\) at large θ after the same regulator limits. Put \(v=\theta(1-\cos X)\), \(k=BP^2\). The two variables are independent before conditioning on \(e=v+k\); \(k\) is \({\rm Gamma}(1/2,1)\) and \(v\) has density proportional to \(e^{-v}v^{-1/2}(1-v/(2\theta))^{-1/2}\) on \((0,2\theta)\). Split at v=θ to get convergence of all fixed moments to the same gamma law, including uniformly integrable second moments of e (the upper half contributes a polynomial times \(e^{-\theta}\)). On e≤R the conditional density of v is the arcsine beta density on \((0,e)\) multiplied by \((1-v/(2\theta))^{-1/2}\), normalized; the multiplier converges uniformly to 1. Therefore its variance tends to \(e^2/8\). The tail is dominated by \(e^2\), and \(E e^2\to2\), giving the stated coefficient and showing the typical, not rare-event, nature of (3).

## Decision and limits

The finite-temperature response cannot be controlled merely by arguing that whatever survives the local conditioning is a static holonomy signal. In this exact interacting model the plateau subtraction itself exposes the leading cutoff-resistant variation. This changes the target: a bound for the actual isotropic source must constrain the dynamically active part of the joint marginal, not simply subtract a static thermal mixture, and must hold with the chosen regulator order and physical source normalization. Our open rotor is neither the full four-dimensional trace nor a common mass gap. Its slow mode is detected at a positive thermal frequency before the soft limit, and disappears from any fixed window bounded away from zero. Retain the Maxwell, logarithmic gapless, hidden-state, gapped extensive, coherent-curvature and relative source controls for the full theory. No inverse-5/2 moment, isotropic comparison, priority or external review is claimed.

[Diagnostic](verify-wilson-rotor-nonstatic-cusp.mjs): two independent-resolution quadratures of the energy disintegration check 22 tilts against direct position variance, exercise the cusp and large-tilt limits, and reproduce the discrete arcsine moment identities. Numerical approximation of c is only a check; positivity, asymptotic order, and the turn-point analysis are analytic.
