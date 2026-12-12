# From magnetic occupation to the actual Wilson endpoint

December 12, 2026 UTC · Track A D1/C · exact base bc303583f5f4c00553692808cb17de2caa531bee · research only.

**Result.** In the actual time-refined SU(2) Wilson law, on the dyadically tiled cubic spatial tori of the [magnetic time-block estimate](2026-12-12-wilson-magnetic-time-block-tail.md), let \(b=\sqrt{\kappa\gamma}\ge2\), \(t_*=\sqrt{\kappa/\gamma}\), and \(B\ge4t_*\). The original single-time Gibbs law obeys
\[
 \mathbb E_B e^{\,b(1-w_p(U_0))/128}\le
   \exp\{C(1+\log b/L)\}
 \tag{1}
\]
for any spatial face p. This is a true endpoint estimate, not Jensen applied backwards to the time average. Its missing input is a source-local gauge-aligned motion bound: spatial reflection reduces a short guarded kinetic comparison to one *relative* heat cost, controlled using the actual [Gauss-projected magnetic mean](2026-12-12-wilson-gauss-magnetic-mean.md). In particular the complete signed local Hamiltonian cell (electric and magnetic) now has uniform original Gibbs Schatten-four norm at bounded speed and bounded \(\log b/L\). The continuum stress normalization and low-frequency signal are separate unresolved obligations.

## 1. Measure gauge-covariant motion on the original short guard

Choose the same spatial tiles of width four, \(L=4\cdot2^k,\ k\ge1\), with p strictly inside one tile. Let \(t_c=B/M\in[t_*,2t_*)\) as in the time-block theorem. For \(0<s\le t_c\) and a link \(e=(x,y)\) of p, align \(U_e(s)\) with \(U_e(0)\) using the temporal transports at x and y from 0 to s. Denote the geodesic distance on the unit-quaternion three-sphere between the two aligned link values by \(d_e(s)\). It is gauge-invariant: after parallel transport both values transform by the same left and right rotations at the starting vertices. In temporal gauge on the marked interval it is exactly \(d(U_e(0),U_e(s))\). All the transporting temporal links lie strictly interior to the same spatial tile. There is a single seam Gauss integral in the remaining, unmarked time interval. This description follows by the ordinary temporal change of variables, not by conditioning the thermal law to have trivial holonomy.

Apply only the three **spatial** site reflections from the preceding time-block proof to
\[
 G_s=\exp\big(\alpha b\sum_{e\in p}d_e(s)^2\big),\qquad \alpha=1/16.
\]
The same dyadic Schwarz gives \(\mathbb E_B G_s\le (\mathbb E_B\prod_\nu G_{s,\nu})^{1/Q_s}\) for \(Q_s=(L/4)^3\). Each reflected plaquette involves four distinct links and no duplicate with any other cell. The mark has a gauge-invariant finite-a Wilson formulation with temporal transport at its ends (even when an orientation reverses). To pass to time continuum, take the endpoint s along time-grid values tending to s. After temporal gauge the marks are bounded continuous functions of the pair of endpoint link configurations at fixed volume and b. Uniform approximation by finite sums of separable continuous functions on the compact product identifies each limit with the standard raw heat pieces and a Gauss projector in the remaining piece. On separable terms use multiplication by bounded continuous functions and trace-norm convergence of the two fixed positive-length heat pieces, proved for the [actual Wilson time limit](2026-12-12-wilson-electric-guard-light-front.md); small endpoint rounding leaves the limiting times unchanged. The same argument at fixed volume applies before projecting on Gauss, by the same compact kinetic trace domination. Uniform approximation costs only the approximation error times the common normalized probability. Thus no uniform-in-refinement estimate on complex Wilson paths or a simultaneous isotropic limit is assumed.

## 2. Pay the *relative* cost of removing the potential over length s only

Use \(H^+=D+\gamma S\ge0\) and \(Z_H(v)=\operatorname{Tr}_{\rm Gauss}e^{-vH^+}\) as in the magnetic mean proof. The kinetic one-link heat parameter is \(\tau=s/(2\kappa)\le1/b\). For the unit three-sphere, [Nowak–Sjögren–Szarek, Theorem 1](https://arxiv.org/pdf/1802.09385#page=1) bounds the radial heat kernel by upper and lower universal multiples of \( (\tau+\pi-\varphi)^{-1}\tau^{-3/2} e^{-\varphi^2/(4\tau)}\) at distance \(\varphi\), for \(0<\tau\le1\). Normalizing Haar instead of surface measure cancels in ratios. With \(2\tau\le1\) this gives, including the antipodal point,
\[
 e^{\alpha b\,\varphi^2}K_\tau(\varphi)
 \le C_0 K_{2\tau}(\varphi),
\]
since \(b\tau\le1\), the Gaussian ratio has exponent \(-\varphi^2/(8\tau)\), and the prefactor ratio is ≤\(2^{5/2}\). This is not a sharp heat-kernel theorem claimed here; the cited theorem supplies the absolute comparison.

For the disseminated marks in the temporal gauge on \([0,s]\), use the raw finite-volume Feynman–Kac kernel. Drop the **nonnegative** magnetic potential on that interval only; the marked kernel is bounded pointwise by \(C_0^{4Q_s}\) times the product free heat kernel with time doubled on the \(4Q_s\) selected links and original time on all others. That broadened kinetic multiplier is a positive contraction on the raw product Hilbert space, commutes with Gauss, and preserves Haar normalization. The remaining interval still carries the exact interacting heat kernel and the single Gauss average, which is positive in the kernel comparison. Consequently
\[
 \mathbb E_B\prod_\nu G_{s,\nu}
 \le C_0^{4Q_s} \frac{Z_H(B-s)}{Z_H(B)}.
 \tag{2}
\]
For clarity, the operator inequality used after the pointwise integration is only \(\operatorname{Tr}_{\rm Gauss}(e^{-(B-s)H^+}K_{\rm broad})\le Z_H(B-s)\), because \(0\le K_{\rm broad}\le I\). There is no comparison of \(e^{-H^+}\) versus the kinetic heat in PSD order and no reliance on an unnormalized conditional Brownian bridge.

Here \(B-s\ge2t_*\). The preceding actual energy bound \(\mathbb E_v H^+\le C L^3(1+\log b/L)/t_*\) for every \(v\ge2t_*\) gives
\[
 \log[Z_H(B-s)/Z_H(B)]
 =\int_{B-s}^{B}\mathbb E_v H^+\,dv
 \le C L^3(1+\log b/L)\,s/t_* .
\]
This *relative* ratio is the reason for retaining the full interacting complement. Dropping the magnetic potential for the entire period instead would lose an extensive low-temperature cost. Taking the spatial chessboard root of (2), with \(s/t_*<2\) and \(L^3/Q_s=4^3\), proves
\[
 \mathbb E_B G_s\le \exp\{C(1+\log b/L)\}
 \tag{3}
\]
uniformly in \(0<s\le t_c\). The bound at s=0 is immediate. We need no moment of the supremum of a Brownian displacement.

## 3. Recover the endpoint and price the full local cell

For unit quaternions \(h_p(U)=\|U_p-I\|^2/2\). The telescoping chord triangle for the ordered four-link product, including inverse orientations, gives for every aligned path
\[
 h_p(U_0)\le2h_p(U_s)+4\sum_{e\in p}d_e(s)^2 .
\]
Integrate this deterministic inequality over \(s\in[0,t_c]\). Cauchy–Schwarz for the two positive exponential factors, then ordinary Jensen in the one direction that is valid for the displacement average, gives
\[
 \mathbb E_B e^{\lambda b h_p(U_0)}
 \le (\mathbb E_B e^{4\lambda X_{p,t_c}})^{1/2}
 \left(\frac1{t_c}\int_0^{t_c}\mathbb E_B e^{8\lambda b\sum_ed_e(s)^2}\,ds\right)^{1/2}.
\]
At \(\lambda=1/128\), the first factor is covered by the time-block tail and the second by (3). This proves (1). Rare instantaneous curvature now has an honest exponential absolute probability debit, without a trace-density or relative small-signal conclusion.

Let \(v=\ell/t_*\) be bounded; then \(\ell\gamma h_p=v b h_p\). Its uniform moments imply a spatially uniform \(\|\rho^{1/4}\ell\gamma h_p\|_4+\|\ell\gamma h_p\rho^{1/4}\|_4\) bound and exponential absolute \(S_4\) omission of \(b h_p>R\), by trace Cauchy–Schwarz and polynomial-exponential domination. Combined with the independent [ordinary electric cell bound](2026-12-12-wilson-adaptive-electric-guard.md), any fixed real signed stencil of actual local electric and magnetic Hamiltonian cells with bounded coefficient sum has uniform same-period weighted \(S_4\) price after the time limit. Use the triangle inequality for the two native contributions, not a positive replacement of the signed mark. This normalization is \(\ell\) times a microscopic link or face energy; it is **not** the normalized physical stress density, nor a claim that the omitted component is small relative to a vanishing spectral signal.

## 4. What this does not establish

The regime remains time-continuum-first (not simultaneous isotropic refinement) and on the stated spatial tori. It gives no proof of continuum covariances, no uniform commutator derivative bound in physical units, no inverse-5/2 moment, no null exclusion and no dense-family threshold. Local electric and magnetic moments can coexist with a massless transverse Maxwell comparison; logarithmically soft spectra and hidden physical weight are not removed. The missing estimate is now the physically normalized signed connected source or a controlled conversion of these short-scale moments into transport/derivative bounds, not another instantaneous plaquette intensity moment.

[Independent structural checks](verify-wilson-magnetic-endpoint-bridge.mjs): 2,400 quaternion endpoint tests, 9,600 gauge-aligned scalar-product checks, 336 sharp-envelope cases including the antipode, 70 positive remaining-period checks, and 1,000 positive trace-contraction cases. These are not simulations or external referee review.
