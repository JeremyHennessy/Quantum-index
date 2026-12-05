# The actual paired Wilson seam response decays in time on narrow interacting sides

December 5, 2026 UTC · Track A C/D1 · base 796ee8252d905f7061cb86da434f4fdf17b2dc4b. The [weak adjacent seam calculation](2026-12-05-wilson-weak-adjacent-seam-response.md) isolates the two interior responses but leaves them unbounded as the sources move. This batch pays **every boundary character**, including at full pulse strength, on two genuinely interacting thin sides. The result reaches fixed physical time separations in that geometry, not full transverse volume or fixed physical spatial separation.

## True geometry, denominator and mark

Use two mirrored open spatial \(2\times w\) Wilson sides, with their full equal-coupling internal actions, \(1\le w\le\beta^{1/16}\), at the original finite temporal period \(N\ge4\). Connect parallel boundary edges by a single nonaliasing crossing spatial face. Activate that face at times 0 and 1 only, with \(1\le g\le\beta\); retain all crossing kinetics. Other crossing magnetic terms remain absent. This is precisely the neighboring-pulse setup, now with specified interacting interiors. The normalized *side* scalar transfer \(P=A_\beta/\Lambda_\beta=\Pi+R\) obeys
\[
 \|R\|\le r=1/6,\qquad \operatorname{Tr}R^2\le C_0^w,\qquad
 Z_N=\operatorname{Tr}P^N\ge1
\]
by the [two-coupled-row physical transfer estimate](2026-12-05-wilson-coupled-row-periodic-seam-covariance.md), for sufficiently large β. The scalar restriction follows from gauge invariance; these are eigenvalues of the true time transfer, not update or electric mode rates.

For each n use the normalized boundary character \(f_n(x)\) from the weak-seam calculation, inserted at the actual one-step temporal plaquette at 0→1. Let \(D_n\) be the symmetric mark operator for \(f_n-1\), divided by \(\Lambda_\beta\). It satisfies the dimension-independent bound
\[
 \|D_n\|\le C b_n,\qquad b_n=\min(1,(n+1)^2/\beta).
\]
Indeed pointwise \(|f_n-1|\le2\) pays \(2A_\beta\), and \(|f_n-1|\le C(n+1)^2 x/\beta\) permits the other bound: \(x e^{-x}\le C e^{-x/2}\) for the one actual face action. The insertion is dominated in its positive path kernel by the same step with just that temporal face weakened to half coupling, retaining the original normalization. That weakened step is \(\le2^{3/2} A_\beta\) in form order by the [single-link multiplier estimate](2026-12-05-wilson-repeated-temporal-mark-multipliers.md), positive kinetic comparison, unchanged magnetic sandwich and Gauss compression. Absolute-value kernel domination therefore bounds the possibly signed marked operator norm by \(C\Lambda_\beta\) times \((n+1)^2/\beta\). One must not claim that \(f_n-1\) itself is positive as an operator.

## Original-period side responses at a moving time

Let F be any bounded real gauge-invariant scalar multiplication on slice m, \(2\le m\le N-1\). Set \(j=m-1,k=N-m\), both positive, and
\[
 \Delta_m=r^j+r^k+C_0^w r^{N-3}.
\]
In the **original periodic side law**, let \(v_n(F)=\operatorname{Cov}_L(F,f_n(x))\). Then
\[
 |v_n(F)|\le C\|F\|_\infty b_n\Delta_m .
\]
To show it, subtract the vacuum expectation from F and replace \(D_n\) by \(D_n-\langle\phi,D_n\phi\rangle P\), a subtraction of an actual constant one-step mark. In the normalized trace \(\operatorname{Tr}(F P^j D_n P^k)/Z_N\) the two vacuum legs term vanishes. A single excited arc costs \(r^j\) or \(r^k\) times the product of operator norms. Two excited arcs cost \(\|R^j\|_{\mathrm{HS}}\|R^k\|_{\mathrm{HS}}\le C_0^w r^{N-3}\) since \(j+k=N-1\). The product of the residual mean shifts after vacuum centering is also paid: the centered F mean costs \(C_0^wr^{N-2}\|F\|_\infty\), and the D mean is bounded by \(C b_n\) since \(\operatorname{Tr}P^{N-1}/Z_N\) is not necessarily bounded, but the literal mark has actual expectation \(O(b_n)\) by the one-face exponential moment and \(|f_n-1|\le2\), plus its vacuum centering \(O(b_n)\). No clock or thermal normalization is replaced by vacuum. The same proof holds for G on its own side slice \(m'\).

## Crossing the seam without a distance-independent perturbative remainder

Let the exact opened two-pulse kernel be \(K(x,y)=\mathbb E_\pi f_n(x)f_n(y)\), normalized at the identities, with \(\pi\) as in the weak-seam report. Its actual product-side normalizer satisfies \(Z\ge c>0\) uniformly for \(1\le g\le\beta\). To see this, distribute the principal root equally across its four-increment convolution bridge with two strengths g and two strengths \(\beta\). Their common-endpoint identity law is invariant under simultaneous conjugation even when strengths differ. Jensen as in the [exact bridge comparison](2026-12-05-wilson-adjacent-pulse-neutral-contraction.md) gives a lower bound \(\exp[-(2g+2\beta)(1-\cos(\theta/4))]\ge\exp[-\beta\theta^2/8]\). The compact core \(x,y\le4\) has uniformly positive base mass by the true one-face bounds, and the lower bound on the kernel there is uniform.

After baseline centering F and G, their exact opened connected covariance is
\[
 \frac{Z\,\mathbb E_\pi[v_n(F)v_n(G)]-
       \mathbb E_\pi[v_n(F)\mu_{R,n}]\,
       \mathbb E_\pi[\mu_{L,n}v_n(G)]}{Z^2},
 \qquad \mu_{L,n}=\mathbb E_L f_n(x),\quad
        \mu_{R,n}=\mathbb E_R f_n(y).
\]
Since \(|\mu_{L/R,n}|\le1\), Cauchy–Schwarz pays this by \(C\|v(F)\|_{\pi,2}\|v(G)\|_{\pi,2}\). The actual [Bessel label tail](2026-12-05-wilson-weak-adjacent-seam-response.md) gives \(\mathbb E_\pi(n+1)^4\le Cg^2\) uniformly for \(1\le g\le\beta\): the denominator is at least \(c g^{3/2}\) by taking \(n\le c'\sqrt g\), using the character Taylor bound and one-link angular second moments to make both \(r_n(g),r_n(\beta)\) bounded below there (n=0 handles bounded g). The numerator is bounded by the label tail. Thus the whole opened connected covariance, without a separate \(O((g/\beta)^3)\) error, satisfies the temporal product estimate. Restoring the true period by the established relative comparison gives
\[
 |\operatorname{Cov}_{\rm actual}(F,G)|
 \le C\|F\|_\infty\|G\|_\infty
       \left[(g/\beta)^2\Delta_m\Delta_{m'}+\eta\right],
 \qquad \eta=O(\epsilon_{N-1}+m_{\mathrm{cross}}\epsilon_N).
\]
Here \(m_{\mathrm{cross}}\) counts all crossing temporal rings, not a time separation. The additive term is required; the relative period comparison has not shown the same temporal power on it. The estimate treats fully restored *selected pulses* \(g=\beta\) as well as weaker ones, with no additional coupling expansion. For \(N,j,k,j',k'\) of order \(1/a\), logarithmic \(\beta\), and polynomial crossing volume (in the qualified geometry), both the bracketed transfer and relative-period errors vanish faster than any power of a. The supports may move, and thermal plaquette marks of norm ≤2β remain compatible with this restricted conclusion.

The side cross sections still shrink physically, and the magnetic connection is active only on two steps. The estimate does not prove propagation through full transverse volume, decay at fixed physical **spatial** separation, a bound on the complete signed stress trace, or an inverse moment. The strong open problem is preserving the response control on broad neutral modes when the transverse dimension grows on the physical rather than logarithmic scale.

Separate internal review checked the actual one-step marked comparison, the matched-period trace split, the unequal-strength bridge lower bound, and the all-label connected estimate. [Diagnostics](verify-wilson-periodic-seam-temporal-propagation.mjs): 24,750 finite trace checks, 90 two-response checks, and 23,040 period-tail inequalities. This is internal research, not peer review.
