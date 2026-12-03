# A thermal covariance bound in the two-bank bridge, with a quantified local discard

This replaces the earlier [inverse-Hessian response](2026-12-01-two-bank-bridge-regular-hessian.md) by a thermal expectation bound. It concerns spatial covariance inside a conditioned slice, not temporal bank-chain decay.

Fix the full banks, an active link set D, and frozen exterior links. Consider a product of geodesic balls in the active unit-quaternion factors, each of radius below \(\pi/2\), on which the exact bridge potential has Hessian at least \(2\beta I\). Use the normalized restriction of the bridge to this product, with reflecting (Neumann) boundary for the Poisson equation. For smooth real f and g with active gradient supports S and T, respectively,
\[
|\operatorname{Cov}_{\rm chart}(f,g)|
 \le \beta^{-1}(2/3)^{d_D(S,T)}
       \|df\|_{2,\rm chart}\,\|dg\|_{2,\rm chart}.
\]
For separate connected components the covariance is zero because the potential splits. The distance otherwise is the usual shared-plaquette link graph.

## Proof using the weighted Poisson equation

Write \(V\) for the potential and \(L=\Delta-\nabla V\cdot\nabla\). Solve \(-Lu=f-\mathbb E f\) with Neumann condition and zero mean. On a compact connected product of balls, the smooth positive density is bounded above and below at fixed regulators, so the mean-zero solution exists by the variational method and the unweighted product Poincaré estimate. Then \(\operatorname{Cov}(f,g)=\langle du,dg\rangle\).

Let \(w_e=(3/2)^{d_D(e,S)}\) on connected components meeting S. Let \(W\) multiply the component of a one-form along link e by \(w_e\). Test the differentiated Poisson equation against \(W^2du\). This is the weighted Bochner form of the [Witten covariance method](https://www.sciencedirect.com/science/article/pii/S0022123697932390). Explicitly its left side is the sum of the nonnegative derivative energy \(\|\nabla(Wdu)\|_2^2\), the Ricci and Hessian terms paired against \(W^2du\), and the second fundamental form of the reflecting boundary applied to the same gradients. Product geometry makes the component multiplier parallel; each face has its nonnegative second fundamental form within a single factor. This justifies using these weights without a gradient in configuration space. To see the corner justification directly, approximate u in the scalar Neumann graph norm by finite sums of tensor products of smooth scalar ball Neumann eigenfunctions. Indeed \(\Delta u\in L^2\) by the bounded drift and variational equation; this graph norm controls \(H^2\) via the unweighted integrated Bochner formula with nonnegative face terms on the finite sums. The weighted differentiated identity for the smooth sums can be passed by \(H^2\) convergence, pairing \(d(-Lu)\) weakly with the tangential test and taking face traces. Edges where faces meet have no face surface measure. No smoothness at the corners of the exact solution is used.

Diagonal, Ricci and face terms commute with W. Write \(z=Wdu\); the Hessian form differs from \(\langle z,(\mathrm{Hess} V)z\rangle\) by its off-diagonal blocks multiplied by \(\tfrac12(w_e/w_{e'}+w_{e'}/w_e)-1\). The off-diagonal block row sum is at most \(12\beta\): at most four plaquettes touch a link, each containing three other links with mixed derivative norm at most \(\beta\) per plaquette. For an adjacent pair the multiplier is at most \(\cosh(\log(3/2))-1=1/12\). Symmetry and the row/column norm bound therefore cost at most \(\beta\|z\|_2^2\). The resulting coercivity is at least \(\beta\|z\|_2^2\). Its source side is \(\langle W df,z\rangle\) and \(Wdf=df\) on S, so \(\|Wdu\|_2\le\beta^{-1}\|df\|_2\). Pair with \(W^{-1}dg\) for the result. Smooth sources follow by density if their gradients are in the form domain.

## Actual local comparison, not a global chart assumption

Let \(n_e=h_e/|h_e|\) for the two-bank field \(h\). Use balls of radius \(r=1/256\) centered at \(n_e\) on D; define the chart center by these links and the frozen exterior. Certify the chart using only banks and exterior: check \(\big||h_e|-4\big|\le r/2\) on D and all incident center plaquette chords \(\le 1/32\). On this event the entire chart has \(|h_e-4x_e|\le r/2+4r<1/2\) and incident chords \(\le1/32+4r<1/16\), hence the needed Hessian. If a true sampled slice has \(|h_e-4X_e|\le r/2\) and incident plaquette chords \(\le1/64\), then the certificate passes and it belongs to the chart. Indeed \(|n_e-X_e|\le|h_e-4X_e|/2\le r/4\), which implies geodesic distance less than r; replacing only the active links to form the center increases any incident chord by at most r.

The earlier actual vacuum link and plaquette tails give probability at most \(C|D|e^{-c\beta}\) for any of these true-sample sufficient checks to fail, uniformly at each finite regulator. This also bounds the **averaged** discarded conditional probability (count a failed chart certificate as a full discard), by the tower property of the exact Wilson bridge conditioned on banks and exterior. On passing certificates the restricted law is the genuine conditional law conditioned further on the chart. If \(\epsilon\) is its discarded probability, the error between the two covariances is at most \(6\epsilon\|f\|_\infty\|g\|_\infty\); on failed certificates bound the original covariance by \(2\|f\|_\infty\|g\|_\infty\). Thus, averaging banks and exterior, the mean absolute **original conditional covariance with exterior frozen** is at most
\[
\beta^{-1}(2/3)^{d_D(S,T)}\|df\|_\infty\|dg\|_\infty
  + C |D|e^{-c\beta}\|f\|_\infty\|g\|_\infty .
\]
Here the gradient sup norms are Euclidean norms on the product tangent components. Checks on the constants: a 3D link has four incident spatial plaquettes, so the mixed row estimate is 12 even counting repeated neighbors; \(\cosh(\log(3/2))=13/12\) exactly; the incident chart chord threshold is \(3/64<1/16\).

For logarithmic tuning this discard is useful for microscopic boxes, but may fail to pay inverse powers of a or chart volumes at fixed physical size. This also leaves the covariance of exterior-dependent conditional means, and all temporal bank dependence, untouched. Next test: use local regular crossings together with cluster control to replace the volume discard by a source-weighted bad-region penalty; otherwise identify a mechanism on the bank dynamics itself.
