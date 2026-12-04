# Freeing the Wilson strip end marks: a tunable zero in source overlap

Base bf1999a4a0297ee2a74f327d8fb7c500bed8fdf3. Additive controlled Track A diagnostic, following the [exact triangle-strip and prescribed exterior-bias comparison](2026-12-04-wilson-replica-triangle-strip-exterior-bias.md). This calculation concerns the **original finite Wilson conditional weights** on a special strip and is not an estimate of the ambient normalized scalar stress.

Retain the padded strip with \(m\ge2\). Instead of attaching the two extruded side links at each endpoint to the ordered exterior, let their swaps be free, fixing only their unordered Cartan pairs. The remaining ordinary exterior values agree between replicas. Select swap labels so the oriented angles contributed by each freed pair are \(\alpha\pm u\). A new horizontal link and its own parent horizontal link share exactly the intended extrusion face. New horizontal links offset at the same end in two different transverse directions cannot share a face; new links at opposite ends cannot because \(m\ge2\). There is no shared face between a new horizontal link and an original active vertical link (in the original plane). These facts and the padding ensure that every other face involving a new link depends on at most one active swap, with the rest of that face replica-identical. Its weight is swap-independent. Thus each of the four private signs enters exactly one nonconstant factor.

For an endpoint horizontal sign \(s\) and its private mark sign \(r\), that factor is
\[
e^{2\beta\cos\alpha\cos(\delta s+u r)}
=e^{2\beta\cos\alpha\cos\delta\cos u-Ksr},\qquad K=2\beta\cos\alpha\sin\delta\sin u.
\]
Summation over \(r\) is independent of \(s\). The marginal strip law and the exact transition coefficient \(q\) from the reference calculation remain unchanged. Given the strip, the four private signs are independent, with \(\mathbb E[r\mid s]=-s\tanh K\). The same thermal plaquette difference now has
\[
Y=-\beta\sin\alpha\sin(\delta s+u r),\quad
\mathbb E[Y\mid s]=Fs,\quad
F=-\beta\sin\alpha(\sin\delta\cos u-\cos\delta\sin u\tanh K).
\]
Under this conditional strip model \(\mathbb E[Y]=0\), and identical end probes satisfy \(\operatorname{Cov}(Y_0,Y_m)=F^2q^m\). In contrast, fixing the two reference ordered outer data rather than freeing them gave an additional constant mean product. This separates the prescribed bias from actual transmission through the strip.

For \(\beta>0\), \(0<\delta<\pi/2\), and \(0<|\alpha|<\pi/2\), the function \(u\mapsto\tan u\,\tanh K\) has strictly positive derivative on \((0,\pi/2)\) and increases from zero to infinity. It equals \(\tan\delta\) at exactly one simple root. There \(F=0\) but
\[
\operatorname{Var}(Y\mid s)=(\beta\sin\alpha\cos\delta\sin u)^2\operatorname{sech}^2K>0 .
\]
For fixed \(A\ne0,d>0\) with \(\alpha=A/\sqrt\beta,\delta=d/\sqrt\beta\), the exact root obeys \(\sqrt\beta u\to B_*\), the unique positive solution of \(B_*\tanh(2dB_*)=d\). Indeed multiply the root equation by \(\sqrt\beta\), use uniform convergence on each bounded \(B=\sqrt\beta u\) interval, and bracket around the strictly increasing limiting function's root. The variance tends to \(A^2 B_*^2\operatorname{sech}^2(2dB_*)>0\). A nonzero conditional transmission coefficient and positive probe variance cannot guarantee even a nonzero probe overlap with that transmission.

Internal independent review covered the actual face geometry, unchanged chain, sign, variance and simple-root argument. Initial geometry/weighted checks: 17,280 face incidences and 144 weighted cases. [Additional reproducible fixture](verify-wilson-replica-strip-private-overlap-zero.mjs): 3240 exact marginal/pair/variance checks; 24 numerical root checks. The exact integer fixtures cross-check the marginal and variance algebra with abstract positive weights; they are not Wilson ensemble samples. This does not decide original-law probability of the qualified configuration, any contribution of farther asymmetry, the physically normalized trace or the mass gap. Future work should not substitute additional conditioned strips for the ambient exterior estimate.
