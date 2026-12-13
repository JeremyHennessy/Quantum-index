# A sharp kinetic guard threshold for hard Wilson face clipping

December 13, 2026 UTC · Track A B/C/D1 · exact base 1c093dd62a0d1e1a27c6ec6e9f55a7ab843dbbe3. Internal exact finite-spacing fundamental SU(2) result. This tests a named use of the new [local Wilson normalization](manuscript-partial-color/PAPER-I-SU2-TRANSFER-NORMALIZATION-2026-12-13.md), not a generic control.

**Result.** At a single actual electric time step, an analytic excess attached to any specified group of distinct temporal plaquettes has an exponentially small, **two-sided relative form** on arbitrary signed or complex physical source legs, normalized by the actual original transfer on the respective legs. One cannot transfer this to replacing the excess by the pointwise-smaller hard event: the actual Gauss-invariant hard cutoff is unbounded relative to the original transfer, with both signs unbounded. For the explicitly defined full **kinetic** fractional guard, the exact fixed-coupling threshold is strict: \(\alpha>1/4\) is sufficient uniformly in spatial volume; every \(\alpha\le1/4\) fails, and a genuine split-spin network rules out equality. This does not identify kinetic guards with physical time or control the complete low-energy trace.

## 1. The new positive coupling order really pays an analytic source amplitude

Use the actual Wilson transfer \(T=M K M\) on the full gauge-invariant subspace of a finite rectangular spatial three-torus, all side lengths at least four. Here \(M\) is any original spatial Wilson half-action (bounded and boundedly invertible at each fixed lattice), and \(K\) is the product of the ordinary central temporal link convolutions on probability Haar followed by Gauss restriction. Fix \(b>0\) for the temporal coupling. One link has multiplier
\[
 \lambda_n(b)=2 e^{-b} I_{n+1}(b)/b,\qquad n=0,1,2,\ldots .
\]
For a chosen temporal face, price \(v=1-\tfrac12\operatorname{tr}g\), \(0<\eta<1\), and threshold \(H>0\) in action units, take the genuinely analytic path mark
\[
 G_{\eta,H}(v)=(e^{\eta b v}-1)/(e^{\eta H}-1)\ge {\bf1}_{bv\ge H}.
\]
Its tilted convolution is exactly \((K_{(1-\eta)b}-K_b)/(e^{\eta H}-1)\). The new SU(2) order gives
\[
 -K_b\le K_{(1-\eta)b}-K_b\le\big[(1-\eta)^{-3/2}-1\big]K_b.
\]
Hence its relative operator has norm at most
\[
 d_{\eta,H}=\frac{\max\{1,(1-\eta)^{-3/2}-1\}}{e^{\eta H}-1}.
\]
For distinct faces on one actual step (including neighboring links), inserting the product of their \(G_{\eta_p,H_p}\) yields the product of the corresponding **central commuting link matrices** before the common projection and spatial half-actions. If \(T_G\) is the full exact marked step, the form order is \(-(\prod d_{\eta_p,H_p})T\le T_G\le(\prod d_{\eta_p,H_p})T\), and therefore
\[
  |\langle u,T_G w\rangle|
   \le \left(\prod d_{\eta_p,H_p}\right)
      \sqrt{\langle u,Tu\rangle\langle w,Tw\rangle}.
\]
For the last statement, a bounded self-adjoint form on the range of \(T^{1/2}\) represents the difference; it extends by continuity and has the stated operator norm. This needs no low-band assumption, no bare Gibbs weight substituted for a source weight, and no source positivity. Physical source legs must actually factor through this one marked transfer; a long-range signed observable does not automatically do so. The normalized multiplication factors are analytic excesses, not physical event probabilities. No multiplication operator on the slice has been identified with the temporal mark.

## 2. The hard actual face defeats the same relative estimate

At one chosen temporal face let \(E={\bf1}_{v\ge q}\) with \(0<q<2\), and \(\theta_0=\arccos(1-q)\in(0,\pi)\). The convolution coefficient of \(k_bE\) on its link is
\[
 \mu_n=\frac{2}{\pi(n+1)}
        \int_{\theta_0}^{\pi} g(\theta)\sin((n+1)\theta)\,d\theta,
 \qquad g(\theta)=e^{-b(1-\cos\theta)}\sin\theta .
\]
Two integrations by parts on the interval, using \(g(\pi)=0\), give
\[
 \mu_n=\frac{2g(\theta_0)}{\pi(n+1)^2}\cos((n+1)\theta_0)+O_{b,q}((n+1)^{-3}).
\]
There are positive and negative subsequences bounded away from zero in the cosine, by the finite rational orbit or the dense irrational orbit. On the other hand \(I_{n+1}(b)\sim(b/2)^{n+1}/(n+1)!\) at fixed \(b\), immediately from its series. In a physical spin network with label \(n\) around any spatial elementary square containing this link and trivial labels otherwise, \(B=K\) with that one clipped factor has relative eigenvalue \(\mu_n/\lambda_n(b)\), unbounded in both signs. The spin networks are true Gauss singlets; at the square's vertices the two identical carriers contract, at others all labels vanish. Thus for the actual physical marked transfer \(T_E=M B M\) the unrestricted relative form bounds \(\pm T_E\le C T\) both fail: use test vectors \(M^{-1}\psi_n\) on the finite volume. This is a literal temporal Wilson face with all spatial Wilson terms and all other time faces unchanged.

Although \(0\le E\le G_{\eta,H}\) pointwise for \(H=bq\), that is a statement about positive *path kernels*, not about their PSD order. Absolute endpoint functions may be used for an operator-norm estimate, but need not retain either physical diagonal denominator in §1. There is no contradiction with the [established absolute slab bound](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) or its qualified true low-band diagonal consequence.

## 3. Exactly how much full kinetic guard is required

Divide both \(K\) and \(B\) by the same positive scalar \(\lambda_0(b)^{|{\cal E}|}\), writing \(\bar K,\bar B\) for this choice of units and \(r_n=\lambda_n/\lambda_0\). Define on finite spin-network sums
\[
 {\cal C}_\alpha=\bar K^{(\alpha-1)/2}\bar B\bar K^{(\alpha-1)/2},
 \qquad \alpha\ge0 .
\]
This is an explicitly auxiliary **kinetic** guard, not a fractional physical transfer power. Since a clipped temporal link remains central, \({\cal C}_\alpha\) is diagonal by edge labels, with coefficient
\[
  \frac{\mu_n}{\lambda_0}r_n^{\alpha-1}\prod_{f\ne e} r_{n_f}^\alpha .
\tag{*}
\]
No cutoff is applied to the true physical Gauss space.

**Lower obstruction.** On the single square loop the coefficient is \((\mu_n/\lambda_0) r_n^{4\alpha-1}\), so fails in both signs when \(\alpha<1/4\). At equality this square by itself is bounded. Instead take two distinct edge-disjoint three-edge detours around \(e\) on opposite sides in a transverse direction. Give each detour respectively \(j=\lfloor n/2\rfloor\) and \(k=n-j\) and give \(e\) label \(n\). At the two endpoints the actual \(V_n\) occurs at highest weight in \(V_j\otimes V_k\), and the two-valent internal vertices have matching labels. This is a physical invariant even at odd \(n\). Now (*) at \(\alpha=1/4\) equals
\[
       \frac{\mu_n}{\lambda_0}\left(\frac{r_j r_k}{r_n}\right)^{3/4}.
\]
The ratio in parentheses is asymptotic to a fixed positive constant times \((n+1)!/[(j+1)!(k+1)!]\), exponential in \(n\) with exponent \(\log2\). This outweighs the \(1/n^2\) event coefficient on both subsequences. The guarded hard insertion is therefore still unbounded at the critical value.

**Uniform upper for \(\alpha>1/4\) at fixed \(b\).** The triangle conditions for an invariant tensor imply every incident highest weight is at most the sum of the remaining ones; see the explicit invariant contraction formulation of [Oeckl–Pfeiffer, §§2–3](https://arxiv.org/pdf/hep-th/0008095#page=6). At each endpoint of \(e\), the incident labels other than \(n\) total at least \(n\); the two stars are disjoint after removing \(e\). At each other neighbor of one endpoint, its edge to that endpoint requires a total of at least that label in its other incident edges. There are no edges between those neighbors (no triangles), and no edge from them to the second endpoint (also a triangle). Hence these outward edges are distinct from both stars and are counted at most once. They total at least another \(n\). We have thus found a bounded-size set of other edges whose labels sum to at least \(3n\), independent of the size of the actual torus. This does not assume the spin network is a collection of simple closed curves or that the compensating color occupies two particular paths.

At fixed \(b\), \(-\log r_m=m\log(1+m)+O_b(m+1)\), uniformly for \(m\ge0\). For a set of at most \(L_0\) edges with total \(s\), Jensen gives a cost lower bound \(s\log(1+s/L_0)-C_b(s+L_0)\). Its scalar right side is increasing for all sufficiently large \(s\). Using \(s\ge3n\) supplies at least \(3n\log(1+n)-C_{b,L_0}(1+n)\) in the logarithm of the compensating product. Since \(|\mu_n|\le\lambda_0\), (*) for \(1/4<\alpha<1\) is bounded by
\[
   \exp\{-(4\alpha-1)n\log(1+n)+C_{b,\alpha}(1+n)\}.
\]
For \(\alpha\ge1\) boundedness is immediate from \(0<r_n\le1\). Thus there is a finite operator extension in exactly the stated fixed-\(b\) range, uniformly over qualifying spatial volumes. No uniformity as \(b\to\infty\) follows; no step replaces the genuine magnetic half-action by its worst-value estimate along refinement.

## 4. What this does and does not pay

The elementary analytic rare excess can pass through a true temporal step in the signed two-leg denominator. The discontinuous version cannot do so unrestricted, even though it is pointwise bounded by the same excess, and the exact strict threshold gives an independently testable first place where smoothing must enter a kinetic route. One can instead retain a physically qualified band or prove adequate propagation with the full \(T\), but \((MKM)^\alpha\) is not \(M K^\alpha M\); this benchmark supplies neither such a comparison nor an actual physical light-cone bound. It does not bound rare fields on all scales, the unchanged exterior covariance, a renormalized scalar mark, or the stress inverse-\(5/2\) moment. Maxwell, coherent curvature, hidden low-energy weight and perimeter amplification controls are not bypassed.

The [checker](verify-wilson-kinetic-guard-hard-face-threshold-2026-12-13.mjs) tests the exact hard Fourier asymptotic on both signs, the split-spin combinatorics and threshold asymptotics, genuine neighboring square-path layouts, and the analytic normalization. The key conclusions are proved above, not inferred from a numerical high-label cutoff. No external review or priority claim.
