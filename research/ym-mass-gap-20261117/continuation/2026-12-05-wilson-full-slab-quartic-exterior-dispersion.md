# A retained angular dispersion in the actual Wilson temporal quartic

December 5, 2026 UTC. Track A / C,D1. Base db179ac6120f7696d0221e345a209c289a91b44c. This connects the [local damped boundary response](2026-12-05-wilson-damped-boundary-staple-response.md) to the literal temporal quartic in the [matched Wilson quartic packet](2026-12-04-wilson-matched-quartic-commutator.md). It uses the actual isotropic action and original period, but is not a claim for the complete physically normalized stress trace.

## Exact elimination and a thermal estimate

For one nonaliasing temporal link, condition on all others in the original law. The link \(U\) has quaternion Haar bath tilted by \(\exp(\beta U\cdot S)\), with \(S=\sum_{j=1}^d A_j\) the incident temporal staple targets and \(d\le6\). Write \(h=|S|\), \(b=\beta h\), \(t_j=A_j\cdot S/h\) when \(h>0\), \(w_j=\beta(1-t_j)\), and \(\delta=\beta(d-h)=\sum_j w_j\). On \(h=0\) set \(t_j=0\), \(w_j=\beta\). Set \(u_j=U\cdot A_j\) and \(X_j=\beta(1-u_j)\). These variables and the formulas below are gauge invariant in the appropriate endpoint frames.

The retained conditional mean of the quartic can be evaluated exactly, without any weak-coupling error before physical multiplication: put \(V=U\cdot S/h\), whose one-variable law is proportional to \(e^{bV}(1-V^2)^{1/2}\) on \([-1,1]\). Given \(V\), the remaining axis is uniform on the unit two-sphere. Thus
\[
 \begin{split}
 E[u_j^4\mid{\cal E}]={}&t_j^4 E V^4
 +2t_j^2(1-t_j^2) E[V^2(1-V^2)]\\
 &+(1-t_j^2)^2 E[(1-V^2)^2]/5 .
 \end{split}
\]
The second moment uses the same radial integral and sphere variance \(1/3\). Together with the fourth moment this evaluates \(E[(1-u_j^2)^2\mid{\cal E}]\) exactly. At \(h=0\) use the isotropic Haar value (independent of \(t_j\)). This formula supplies an actual retained insertion in distant pairings, not an estimate of those pairings.

For a more interpretable leading term let \(m=E V\). Sphere integration by parts gives \(E V^2=1-3m/b\) for \(b>0\), so
\[
 \begin{split}
 E[X_j\mid{\cal E}]&=\beta(1-t_j m),\\
 E[X_j^2\mid{\cal E}]&=\beta^2[1-2t_j m+t_j^2+(1-4t_j^2)m/b].
 \end{split}
\]
The [large-argument Bessel expansion](https://dlmf.nist.gov/10.40) gives \(m=1-3/(2b)+3/(8b^2)+O(b^{-3})\). Since \(\delta\le \sum_j X_j\), the actual marked-face exponential bound from the earlier side calculation pays every fixed moment of \(\delta\). In particular \(h<d/2\) has arbitrarily high polynomially small probability, paying even the worst \(O(\beta^2)\) size of the quartic. On \(h\ge d/2\), use \(t_j=1-w_j/\beta\), \(0\le w_j\le\delta\) and \(h=d-\delta/\beta\). The first displayed mean becomes \(w_j+3/(2d)\); the second becomes \(w_j^2+5w_j/d+15/(4d^2)\). In each case the remainder is \(O(\beta^{-1})\) in fixed \(L^p\), using the uniform moments. In particular the \(1/b\) coefficient in the second mean is \(1+3t_j-4t_j^2=5(1-t_j)-4(1-t_j)^2\). The literal quartic \(\beta^2(1-u_j^2)^2/4\) differs from \(X_j^2\) by a quantity bounded by \(X_j^3/\beta+X_j^4/(4\beta^2)\), also paid in \(L^p\). It follows that
\[
 E\left[\sum_j\frac{\beta^2}{4}(1-u_j^2)^2-\frac5d\sum_j X_j+\frac{15}{4d}\ \middle|\ {\cal E}\right]
 =\sum_j w_j^2+O_{L^p}(\beta^{-1}).
\]
This is a specified subtraction of the thermal linear term, not the subtraction coefficient of the complete native stress. The original temporal quartic mean is recovered by putting that linear term and constant back.

## Entire one-step temporal slice and a control against scalar closure

On an even periodic spatial lattice (or a nonaliasing bipartite open spatial graph), choose all temporal links at black spatial vertices in the indicated time slab. Every temporal plaquette of that slab contains exactly one selected link; no action term contains two of them. The conditional bath factors given the common exterior. Consequently the full uniform temporal quartic of that slice has the exact exterior representation above, once per face, with the spatial terms untouched. For fixed deterministic weights, the leading weak-coupling approximation costs \(C_p/\beta\) times the absolute coefficient mass; this follows by Minkowski, not exterior independence. For any probe avoiding the selected slice links, its connected pairing with the exact conditional replacement is unchanged. This argument can eliminate two separate slab link sets, since each temporal plaquette lives in just one slab. Such conditional elimination does not imply spectral positivity of the reduced law or a bound on its ambient decay.

The dispersion \(D=\sum_j w_j^2\) obeys \(\delta^2/d\le D\le\delta^2\) but is not determined by \(\delta\) or the complete one-link bath. For \(d\ge4\) compare two opposite targets \(e^{\pm i\theta}\) with the remainder identity, against two copies each of \(e^{\pm i\theta'}\) with the remainder identity, where \(\cos\theta'=(1+\cos\theta)/2\). These are actual realizable temporal-star exteriors: choose the distinct opposite temporal links in their respective Haar charts with spatial edges fixed. Their \(S\) and entire local bath coincide; for thermal angles \(\theta=u/\sqrt{\beta}\) the first \(D\) is exactly twice the second, with nonzero limiting difference for \(u\ne0\). Thus even perfect knowledge of the bath axis and strength alone cannot recover the compensated quartic. This is pointwise, not evidence of typical correlated exteriors.

## Stop line

This isolates an actual angular neutral quantity in the temporal component of the physically motivated quartic. It does not estimate the mutual covariance of two such exterior dispersions, or their cancellation against signed spatial contributions. The \(O(\beta^{-1})\) simplification need not pay the physical prefactor; only the exact radial-integral replacement incurs no such error. Coherent shifts in a Gaussian comparator can produce the same effect, so it does not independently exclude Maxwell, logarithmically softened gapless spectra, or hidden states. No stronger physical inverse moment or common mass threshold follows. The next test should be a spatially separated signed source pairing with the **exact** retained functions, rather than another approximation of a single conditional bath.

Separate internal referee checked the moment expansion, same-bath control, conditional factorization and scope. [Fixture](verify-wilson-full-slab-quartic-exterior-dispersion.mjs): 768 exact expansion-coefficient checks, 192 coherent target pair checks, and 17,496 finite-grid plaquette incidence checks. They verify algebra and layout, not interacting spectral behavior.
