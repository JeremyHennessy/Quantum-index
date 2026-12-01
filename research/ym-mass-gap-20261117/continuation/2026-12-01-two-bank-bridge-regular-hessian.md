# Regular-region curvature of the actual two-bank bridge

Scope: deterministic locality of the **inverse Hessian** with exterior links fixed, plus actual-law control of the chance a selected link is not regular. This is not yet a covariance estimate for the bridge, let alone a time-decay estimate for the bank chain.

Use the exact [two-bank Wilson bridge](2026-12-01-two-bank-neutral-source-transfer.md) and put \(h=(g_-+g_+)/\sqrt\beta\). Up to a constant, the negative log density relative to product Haar is
\[
V_h(x)=\beta\left[\sum_{p\ \mathrm{spatial}}(1-\Re U_p(x))-\sum_e h_e\cdot x_e\right].
\]
View each SU(2) link as a unit quaternion on the round sphere of radius 1. Hold links outside a set D fixed. At a given x suppose, for every active link and incident spatial plaquette,
\[
|h_e-4x_e|\le 1/2,\qquad |1-U_p(x)|\le 1/16.
\]
No reference gauge is required: the first condition compares covariantly transforming real quaternions, the second is invariant under conjugation. The exterior need not satisfy any nonincident condition.

For product geodesic velocity \(v\) supported on D, each oriented link factor in a plaquette product is unit, with first derivative norm \(|v_e|\) and second derivative norm \(|v_e|^2\). Thus \(|U_p''|\le(\sum_{e\in p}|v_e|)^2\le4\sum_{e\in p}|v_e|^2\). Moreover the plaquette term is \(\tfrac12|1-U_p|^2\), so its second derivative is \(|U_p'|^2+(U_p-1)\cdot U_p''\). It is bounded below by \(-4|U_p-1|\sum|v_e|^2\), and the alternative exact expression \(-\Re U_p''\) bounds its absolute value by \(4\sum|v_e|^2\). The external term gives the diagonal quadratic form \(\sum_e (h_e\cdot x_e)|v_e|^2\), with coefficient between \(7/2\) and \(9/2\).

Every spatial link belongs to four spatial plaquettes on the ordinary 3D spatial torus (take side at least four). Counting gives \( (5/2)I\le \beta^{-1}\mathrm{Hess}_D V_h\le (41/2)I\); in particular we can use the simpler interval \([2,21]\). Off-diagonal blocks can connect only links sharing a plaquette. If \(d_D(e,f)\) is the distance in this induced active-link graph, then
\[
\|(\mathrm{Hess}_D V_h)^{-1}_{ef}\|
\le (2\beta)^{-1}(19/21)^{d_D(e,f)}.
\]
Indeed \(\|I-\mathrm{Hess}_D V_h/(21\beta)\|\le19/21\); its powers of degree below d have zero ef block. For disconnected links the inverse block is zero. This argument uses no limiting small-coupling truncation, no uniform convexity outside D, and no interaction gap assumption.

In particular this is a linear response bound for a **regular interior stationary branch** with frozen exterior under a local perturbation of h: differentiating the stationarity equation gives the inverse Hessian against the tangential source \(\beta u_f\). It is not a thermal expectation derivative. At perfect flat alignment \(h_e=4x_e\) the Hessian is exactly \(\beta(4I+d_x^*d_x)\), where \(d_x\) is the plaquette product differential at the flat x. The \(4I\) term is a conditional external pin and must not be interpreted as a physical mass.

## How often does a specified link fail regularity?

Under the true augmentation, reading the adjacent banks with their Gaussian noises conditionally independent on the history,
\[
h_e-4X_{j,e}=(X_{j-1,e}-X_{j,e})+(X_{j+1,e}-X_{j,e})
    +(\zeta_{j-1,e}+\zeta_{j,e})/\sqrt\beta .
\]
The temporal differences are the chord norms of temporal plaquette deviations in the same temporal gauge. The [prior true-vacuum chessboard tail](2026-12-01-vacuum-chessboard-latent-failures.md) and the Gaussian tail give \(Ce^{-c\beta}\), uniform in dyadic volume, for violating the first threshold at a specified link. There are four incident faces; the same chessboard estimate and a finite union give \(Ce^{-c'\beta}\) for the combined failure event. This is an averaged statement at a true sampled slice, using the exact two-bank law. It does not show that almost all bridge weight in a macroscopic region lies within one convex region; a union over physical volume can lose to the small constant in the exponent. It also does not show that all stationary branches are regular.

64 noncommuting quaternion fixtures independently compared the explicit plaquette product jets with direct centered geodesic second differences (worst discrepancy \(5.04\times10^{-7}\)), and checked the Hessian identity and deterministic lower bound. The analysis is independent of these finite checks.

The next quantitative task is to turn a local regular-region bound into a **source-weighted bridge response**. In particular the true derivative is a covariance, not inverse pointwise Hessian. A conditioning or localization argument must account for irregular regions and preserve the full two-bank source. Even a successful spatial bridge estimate would still leave temporal dependence of the full bank chain.
