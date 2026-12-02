# Exact response of a stopped source to one local penalty parameter

2026-12-02 UTC. This is a finite native-law diagnostic for the distribution of covariance between the stopped and conditional pieces. The variation of a penalty below is purely mathematical; no change of the native production clock is proposed. No long-distance bound follows.

In the exact positive history, vary only the final noise penalty lambda at one bond, holding its native prior, all other output bonds, and all source definitions fixed. Reconstruct the bond offset with its original mixture as in the [common-output bound](2026-12-02-common-output-native-bond-activation-weight.md); the dummy weight is harmless in best mode. The pointwise logarithmic derivative of this normalized noise factor is s=v·q−m_lambda, with m_lambda the mean real quaternion under its central noise. In particular the one-copy mean score is zero. Let D(V), M_F(V), M_G(V) be the stopped density and inserted numerators for true finer signed sources F,G, and set J=integral M_F M_G/D (section fixed; probability base normalized).

Differentiate the exact normalized integral at the finite cutoff. At each V take **three independent posterior arms** using their restored offset weights and use score s_i in arm i. Then
$$
 \frac{dJ}{d\lambda}=E[F_1G_2(s_1+s_2-s_3)].
$$
The third arm comes from the derivative of the actual denominator; omitting it does not compute this response. Finite torus and bounded cutoff sources justify differentiation through the strictly positive noise. True forward noise independence may bound the first two score terms when the corresponding ordinary source moments are available. The third score is only conditionally independent given V, not annealed independent of F_1G_2; its mean cannot be dropped. The total fine covariance and individual fine means are unchanged by this one reporting-noise variation (the output factors integrate to one), so the integrated conditional mixed change exactly compensates the stopped covariance change.

There is an exact small-penalty benchmark, non-asymptotic in geometry but not uniform in cutoff. Let Y denote all the other stopped output bonds. Their marginal and the finer/offset prior conditional on Y are independent of the chosen lambda, since integrating the chosen bond's output kills its noise factor exactly. At lambda=0 the chosen v is Haar independent of that prior. The normalized conditional singleton displacement first has derivative v·Cov(F,q|Y), and likewise for G. The linear terms vanish in J by the exact tower identity after integration over v at every lambda. The Haar quaternion second moment is I/4 and changing lambda to negative lambda is equivalent to v→−v for the purpose of this full normalized average. Therefore for bounded F,G at each fixed finite regulator,
$$
 J(\lambda)-J(0)=
 \frac{\lambda^2}{4} E_Y[\operatorname{Cov}(F,q\mid Y)\cdot
                             \operatorname{Cov}(G,q\mid Y)]
 +O(\lambda^4).
$$
This tests the genuine source-sensitive link channel and says neither that a conditional vector survives every gauge restriction nor that the actual large penalty makes a contraction. No sign order for different sources is implied. It avoids the selected signed forcing representation but does not provide an estimate for its actual high-coupling substitute, a UV-uniform error, an inverse trace moment, gauge-neutral channel exclusion or a mass gap.

Independent internal check and 70 symmetric finite noise-mixture diagnostic fixtures checked the differentiations and the quadratic coefficient (max numerical discrepancy 8e−10). These fixtures check algebra, not a physical parameter fit.
