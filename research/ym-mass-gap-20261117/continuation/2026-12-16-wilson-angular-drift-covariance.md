# Two separated Wilson angular marks retain a coherent force drift

December 16 UTC · Track A C/D1 · original compact SU(2) law · base 8487868845402b8cb68f68cc85f1a49b0a066158 · research only.

**Result.** The two-staple noise isolated in the [previous calculation](2026-12-16-wilson-two-staple-angular-fiber.md) has no separated connected contribution from its *centered innovations* when the two stars and mobile-incident plaquettes are disjoint. The complete angular contribution instead propagates through an explicit, signed exterior-force drift. The original Wilson moment bound gives a volume-uniform \(O(\beta^{-1})\) RMS bound for this drift in bare units, with an improved bound conditional on smaller projected force mismatch. This is not a distance-decay estimate. An exact coherent configuration on the original compact lattice rules out a deterministic smaller-order bound in small plaquette caps alone.

## Exact conditional drift and separated covariance

Use the previous notation \(S=v+w,\ D=v-w,\ r=|D|,\ K=K_0+S\). Put \(u=K/|K|\), \(p=P_{S^\perp}u\), \(d=P_{S^\perp}(C_v-C_w)\) and \(t=\beta r|d|/2\). Set \(A=u\cdot D\); when \(K=0\) the native coefficient \(m(\beta|K|)\) is zero. Endpoints of \(|S|\) are null under the original law. Under the actual conditional law in the previous proof the tilted uniform sphere has partition \(z_2(t)=\sinh(t)/t\): the axial coordinate is uniform on \([-1,1]\) before the tilt. Its mean therefore gives
\[
 M=\mathbb E[A\mid\mathcal G]=r L(t)\,p\cdot d/|d|,
 \qquad L(t)=\coth t-1/t.
\]
At zero mismatch use \(M=0\). The original signed score is \(H_0-cA\), with \(c=(a_i-a_j)m(\beta|K|)/2\), \(\mathcal G\)-measurable. This sphere formula is classical (see [Fisher](https://palaeo.spb.ru/pmlibrary/pmpapers/fisher_1953.pdf)); the forces and multiplier here are those of the exact [Wilson heat bath](https://doi.org/10.1103/PhysRevD.21.2308), not fit parameters.

For two stars assume neither mark nor any mobile-incident plaquette in one star uses a mobile link of the other. Condition on the common raw complement and on both sums \(S_1,S_2\). No action plaquette spans mobile sets, so the conditional measure is the product of the two **tilted** spheres. All coefficients above for each sphere are unchanged by the larger conditioning: the additional bare links that were fixed in a single-star formula are not in its support. Consequently
\(\operatorname{Cov}(c_1A_1,c_2A_2)=\operatorname{Cov}(c_1M_1,c_2M_2)\), and likewise the two complete projected scores have covariance \(\operatorname{Cov}(H_{0,1}-c_1M_1,H_{0,2}-c_2M_2)\). Neither drift is averaged against an independent exterior. These are equilibrium bare correlation identities, not claims about time-dependent physical transfer spectra.

## Quantitative budget in the original measure

The identity \(L(t)/t=\sum_{n\ge0}[t^{2n}/(2n+1)!]/(2n+3)\big/\sum_{n\ge0}t^{2n}/(2n+1)!\) gives \(0\le L(t)\le t/3\), and the mean of a unit-axis coordinate is at most one. Thus
\[
 |M|\le r |p|\min(1,t/3),\qquad |M|\le \beta r^2 |p\cdot d|/6.
\]
In particular perpendicular mismatch gives **exactly** zero drift, not merely a norm-small one. Let \(Q\) be the sum of the six central face deficits. The four fixed staples are within \(O(\sqrt Q)\) of \(U\), \(r\le C\sqrt Q\), and \(|p|\le C\sqrt Q\): near \(Q=0\), both \(S\) and \(K\) are bounded away from zero and their normalized axes differ by \(O(\sqrt Q)\); at larger \(Q\) the bound follows by \(|p|\le1\). These inequalities are evaluated on the original configuration and hold without clipping. The [joint bare face exponential moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md) on its admitted native pages gives \(\|Q\|_j\le C_j/\beta\) for each fixed \(j\). Using first the bounded angular mean and then Hölder on the second bound gives
\[
 \|cM\|_2\le C|a_i-a_j|\min\{\beta^{-1},\,\beta^{-1/2}\|d\|_4\}.
\]
By the same face moment applied to the mobile-incident plaquettes, comparing each force to six times its realized link and then to \(6U\) gives generically only \(\|d\|_4\le C\beta^{-1/2}\). Hence the absolute two-drift connected contribution is bounded by \(C|a_i-a_j||a'_i-a'_j|\beta^{-2}\) uniformly in admitted bare volume, by Cauchy–Schwarz. This budget does not improve with separation, and it is not a substitute for the missing covariance with the other parts of a calibrated source.

## Compact control against automatic cancellation

On a sufficiently large torus choose opposite outer links at transverse offsets \(+1,-1\), with central direction along an orthogonal axis. Set all links to identity except the two mobile links and the exterior parallel link at offset \(+2\). Use the identity side-link frame, so \(U=(1,0,0,0)\); put \(v,w=(\sqrt{1-2/\beta},\beta^{-1/2},\pm\beta^{-1/2},0)\). The offset \(+2\) link is \((\cos(\beta^{-1/2}),\sin(\beta^{-1/2}),0,0)\), with orientation chosen in the same positive direction as the selected link. It appears in exactly one of the twelve force terms (the outward face at \(+1\)); quaternions on every other fixed side and middle link are identity. Thus \(K_0=4U,\ C_v-C_w=(\cos(\beta^{-1/2})-1,\sin(\beta^{-1/2}),0,0)\). All affected face deficits are \(O(\beta^{-1})\), yet \(r=2\beta^{-1/2}\), \(t\to1\), and \(\sqrt\beta\,p\cdot d/|d|\to-2/3\). Consequently \(\beta M\to-4L(1)/3\ne0\). This is a pointwise coherent Wilson countertest, **not** an ensemble lower bound or long-distance lower bound. Reversing the imbalance can reverse the drift. For uniform weights \(c=0\) and this term is absent.

The companion fixture checks the mean formula against direct quadrature, the coherent limit, and a shared-mean countertest where the centered conditional covariance is zero but the retained covariance is nonzero. The proof, not the fixture, establishes the estimates. The static argument allows Maxwell and logarithmically soft continua, hidden low-energy or neutral channels, and the dynamic retained-seam countertest; it makes no inference from absolute rare-event/perimeter bounds to relative normalized ones. Neither the actual physically normalized scalar covariance nor the inverse-\(5/2\) moment is paid. Two angular tests now leave the same exterior covariance unresolved; pivot to the calibrated transfer-source problem rather than repeating static fiber reductions.
