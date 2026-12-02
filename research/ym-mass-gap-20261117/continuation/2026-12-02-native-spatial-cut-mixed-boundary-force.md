# The complete spatial-cut response differentiates to one actual boundary force per link

2026-12-02 UTC. This identifies the interacting quantities needed for a derivative-based upper on the [positive bare cut norm](2026-12-02-positive-spatial-bare-cut-trace-moment.md). No cutoff-uniform boundary Poincaré constant or mixed-force spatial decay is assumed.

Use the genuine signed native packet \(F_r\), supported a positive distance inside the left bare half. Let \(B\) be both complete antipodal spatial cuts, \(h_r(B)=E[F_r\mid B]\), and \(\mu^-_B\) the normalized left-half Wilson law. The finite-cutoff source is smooth and does not directly depend on a cut link. Conditional on B, write the left density as proportional to \(e^{\beta S_-(B,U)}\) against the fixed product Haar inside that half, where S is the sum of normalized real plaquette traces. Pure-cut action terms cancel in the conditional quotient. For a unit imaginary quaternion \(T\) and positive cut link \(b\), vary it by \(B_b\mapsto e^{tT}B_b\). A tangential cut edge participates in one plaquette entering this half in the normal direction; all its tangential plaquettes in the slice cancel. For both cuts this chooses the plaquette entering the *same source half*. If \(A_b\) is the vector satisfying \(T\cdot A_b=\partial_{b,T}w_{p_b}\), compact differentiation of numerator and denominator gives
\[
 T\cdot\nabla_b h_r=\beta\operatorname{Cov}_{\mu^-_B}(F_r,T\cdot A_b).
\]
For a traversed inverse the sign and the Lie frame are transported; in every case \(|A_b|^2=1-w_{p_b}^2\) in the unit-quaternion inner product. Indeed the derivative inserts T adjacent to a cyclically based holonomy, up to conjugation and sign, so its three components are the imaginary part of a unit quaternion. In particular \(|A_b|^2\le 2(1-w_{p_b})\). This is one **centered** Wilson force per tangential cut link, not a volume derivative and not the bare marginal score. For a finite change B→B' the exact corresponding identity is
\[
 h_r(B')-h_r(B)=
 \frac{\operatorname{Cov}_{\mu^-_B}(F_r,e^{\beta(S_-(B',U)-S_-(B,U))})}
      {E_{\mu^-_B}e^{\beta(S_-(B',U)-S_-(B,U))}} .
\]
For a one-link change of chord d the action difference is at most d after cancelling pure-cut terms. This identifies a local likelihood bridge without comparing the full measures at physical scale.

Gauge invariance of the actual source and the conditional law gives invariance of h under arbitrary site gauge transformations on the two cuts. Its differential is therefore orthogonal to infinitesimal gauge orbit directions; at each vertex the left gradients at outgoing edges cancel the corresponding incoming right gradients, with adjoint transports when expressed in one frame. There is no bound here on the transverse fluctuation scale after this exact removal of gauge directions.

## A precise sufficient energy bound and its missing uniform factors

Write \(\nu\) for the actual bare cut marginal and \(K_b(B)=\operatorname{Cov}_{\mu^-_B}(F_r,A_b)\). In the ordinary product group metric,
\[
 \sum_b E_\nu|\nabla_b h_r|^2
   =\beta^2\sum_b E_\nu|K_b|^2,\qquad
 |K_b|^2\le\operatorname{Var}_{\mu^-_B}(F_r)\,
                    E_{\mu^-_B}(1-w_{p_b}^2).
\]
The first follows pointwise from the derivative and is the stronger source-weighted target. The second is generally too crude, since source conditional variance at coincident support may diverge while the separated cut norm is finite. A useful energy inequality would have to retain conditional covariance cancellation or bound the associated two-independent-half force insertions. Gauging away directions does not establish a Poincaré inequality for the actual cut marginal. If a useful \(C_{\rm P}\) were independently available, it would give the sufficient estimate
\[
 {\cal B}_{N,p}(r)\le C_{\rm P}\,\beta^2
                  \sum_b E_\nu|K_b|^2 .
\]
No such cutoff/volume-uniform constant is used. Even the exact finite one-coordinate fact that its complete conditional marginal has a density ratio bounded by \(e^{12\beta}\) follows only from the six original plaquettes and their price range; it does not imply approximate tensorization across cut coordinates. A full product-Haar bounded-density comparison can cost exponential in \(\beta\) times cut size, not a useful ordered-limit bound. Likewise replacing the right side by absolute local staple or ordinary vacuum-clustering estimates would not pay for the actual normalized source.

The actionable missing inputs are the mixed boundary-force energy at growing physical separation in the correct normalization and a comparison for the effective cut marginal, or a direct estimate of \(h_r\) avoiding that extra coefficient. The exact reduction survives in massless comparators, does not suppress neutral channels and has no infrared rate. Independent internal review checked conditional differentiation, identical pure-cut cancellation, gauge transport and limits.

The [fixture](2026-12-02-boundary-force-and-route-weights-fixture.mjs) checks the differential and finite likelihood identities in a continuous circular conditional model; it does not model four-dimensional force decay.
