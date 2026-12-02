# Actual Wilson blocking supplies a local finite-energy bound but not rare predicted flags

2026-12-02 UTC. Exact finite-regulator statements for the final step to any fixed reference scale. This advances flag geometry and gives a precise stopping point for bounds based only on the added noise; it is not a coarse mixing or continuum-gap result.

## Conditional law of the stopped coarse links

At the pinned source, [StepData.prediction, likelihood and noise](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L36-L78) give the exact push used by the actual family. First draw the fine gauge configuration from its normalized level m+1 vacuum; given it draw the tag with its explicitly normalized likelihood; then draw output links independently, conditional on the full prediction Q from that pair:
\[
 V_e=W_e Q_e,\qquad
 W_e\sim \rho_\lambda(dW)=Z(\lambda)^{-1}e^{-\lambda\,\mathrm{price}(W)}dH(W).
\]
Here \(\lambda=b\,\beta(N,p,m+1)\) and b is the blocking noise penalty, not \(\beta_{\rm ref}\). No independence is claimed of Q's components. Normalization of the noise in the actual kernel is [proved here](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Block.lean#L138-L159), and [History.Conv.band and Transfer](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L213-L227) give one common upper \(\Lambda_m=2b\widehat\beta_{m+1}<\infty\) at fixed m for every p and every N>m. Compare only within a given N,p,m so its \(\lambda\) is fixed. From [the exact price range \(0\le\mathrm{price}\le2\)](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/MatrixGroup.lean#L112-L145), if V and V' differ on r links the same factor bound holds for every positive fine/tag component, hence for their positive mixture:
\[
 e^{-2\Lambda_m r}\le D_m(V)/D_m(V')\le e^{2\Lambda_m r}.
\]
For an individual output link the conditional density against Haar, even given every other output link, is a mixture of single-link noises. It is bounded below by \(c_m= e^{-2\Lambda_m}/Z(\Lambda_m)>0\). Indeed \(e^{-2\lambda}/Z(\lambda)=1/\int e^{\lambda(2-\mathrm{price})}dH\) decreases in λ. This is a local finite-energy estimate, not a decorrelation estimate for the latent predictors.

## Large all-good regions are rare at the fixed stopped scale

In the actual [RG flags](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Masks.lean#L29-L45) any plaquette above the chord threshold flags all its visited sites. In the fundamental SU(2) case with usual normalized trace w, \(\mathrm{chord}^2=2(1-w)\); for \(0<\theta_m\le1\), the Haar probability of chord above \(\theta_m\) is at least the probability of \(w<1/2\), equal to \(2/3+\sqrt3/(4\pi)>0\) from the unit-quaternion Haar density. Fix a collection of M plaquettes with disjoint edge sets in the coarse region. Conditional on the fine state and tag, the events are independent. For each, hold three links fixed and integrate the fourth: its conditional density minorizes Haar by \(c_m\), and Haar translates/inverts to Haar for the plaquette word. The conditional chance of a bad plaquette is at least \(q_m=c_m(2/3+\sqrt3/(4\pi))>0\), uniformly in the complete prediction. Hence
\[
 \Pr_{\mu_m}(\text{no flags in the region})\le(1-q_m)^M
\]
when all chosen plaquettes are contained in the region. On an n⁴ (nondegenerate) torus take plaquettes of one coordinate orientation at bases with that orientation's two coordinates spaced by two and arbitrary perpendicular coordinates. This supplies \(\lfloor n/2\rfloor^2n^2\) disjoint edge sets. An interior cube has the corresponding order R⁴. Thus global absence of flags becomes exponentially rare in the volume at fixed reference stop. This does *not* imply flag percolation, a lower bound on the size of a connected covering component, or a quantitative useful constant without knowing the clock and penalty. It rules out a blanket strategy that discards all flagged configurations at this stop.

An upper test also follows, but requires dynamical information on Q. Bi-invariant chord subadditivity gives \(\mathrm{chord}(V_p)\le\mathrm{chord}(Q_p)+\sum_{e\in p}\mathrm{chord}(W_e)\) for an ordinary plaquette with four distinct edges. If \(\mathrm{chord}(Q_p)\le\theta_m/2\), a bad output needs one noise chord above \(\theta_m/8\). The exponential moment bound gives
\[
 \rho_\lambda\{\mathrm{chord}>u\}
 \le \frac{Z(\lambda/2)}{Z(\lambda)}e^{-\lambda u^2/4}.
\]
For SU(2), the Haar density of price x is proportional to \(\sqrt{x(2-x)}\) on [0,2]; hence \(Z(\lambda)\asymp(1+\lambda)^{-3/2}\), by integrating on \(0\le x\le(1+\lambda)^{-1}\) for the lower bound and comparing to a gamma integral for the upper bound at large λ. The four-link union estimate is therefore \(\delta=\min(1,4C e^{-\lambda\theta_m^2/256})\). For M edge-disjoint chosen plaquettes, the probability that all output plaquettes are bad is at most
\[
 \Pr\big(\text{at least }M/2\text{ of the predictions fail }\mathrm{chord}(Q_p)\le\theta_m/2\big) + \delta^{M/2}.
\]
Indeed on the complementary event at least half the predictions are healthy by that test, and conditional on the predictors the noise events on the fixed subset are independent. No bound on the first term for the actual connected geometries has yet been proved.

## The noise attenuation is exact but leaves the predictor correlations

As a complementary diagnostic, \(E[W_e]=r_1(\lambda)\,I\) in the fundamental representation, by invariance and the SU(2) tilted half-trace integral. The inverse noisy link has the same mean factor. On any elementary plaquette p the conditional output half-trace is exactly \(r_1(\lambda)^4 w(Q_p)\). For edge-disjoint p,q, conditional independence and the law of total covariance give the exact identity
\[
 \operatorname{Cov}_{\mu_m}(w(V_p),w(V_q))=
 r_1(\lambda)^8\,\operatorname{Cov}_{U,\mathrm{tag}}(w(Q_p),w(Q_q)).
\]
This concerns raw individual stopped plaquette probes, not the complete stopped calibrated trace. The explicit factor controls one step, not increasing physical separation in Q. There is no replacement of the signed forced gas or its [one-deletion ratio](2026-12-02-stopped-trace-forced-cover-deletion.md) by this positive physical density; they are different objects.

An independent internal check reviewed the finite-energy comparison, disjoint-edge flag minorization, the conditional upper test and the exact covariance identity. The productive next test is whether the actual connector/frame prescription gives a useful multi-plaquette upper on rough predictions after integrating fine fields and the tag. Neither the disappearance of all flags nor decorrelation of Q follows from the last-step noise itself. No actual signed cover-tail rate, trace decay, or gap is established.
