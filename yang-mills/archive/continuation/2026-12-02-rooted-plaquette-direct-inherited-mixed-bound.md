# A rooted plaquette gauge bounds the immediate/inherited quadratic interaction

2026-12-02 UTC. This controls one distinct mixed quadratic term in an exact conditional representation of the actual kernel. It is not a bound on the intrinsic multilevel prediction, nonlinear remainder, stress correlation, or mass gap.

## Exact conditional law of the one-plaquette log

Take an ordinary plaquette with four distinct edges in order \(\mu+,\nu+,\mu-,\nu-\), based at vertex 0. Condition on the entire predicted configuration \(Q\) at the final blocking step, including the selected tag. From the [actual central kernel](2026-12-02-stopped-wilson-noise-and-flag-density.md), each positive directed edge has \(V_e=W_e Q_e\) with independent conjugation-invariant SU(2) noises. Choose vertex gauges along the first three oriented predicted edges, with base gauge 1, to set their predicted values to 1. The fourth oriented prediction becomes the original based predicted plaquette \(Q_p\). This uses no assumption that \(Q\) is flat. The based output holonomy is unchanged by the gauge. At each positive directed edge, the transformed \(W_e\) is conjugated only by the gauge at its canonical tail. Conditionally on \(Q\) and all earlier inputs at this step, their law is still the independent central noise law.

Positive traversal puts its noise on the left; negative traversal puts its inverse noise on the right of the inverse prediction. Hence the exact conditional law of the based holonomy is
\[
 V_p\ \stackrel{\mathrm{law}}=\ W_1 W_2 W_3^{-1}\,Q_p\,W_4^{-1},
\]
with the \(W_a\) now taken as fresh independent variables of the same stage noise rate and independent of earlier inputs. Orientation and rootedness matter here. This is a one-plaquette prescription; it does not give a shared root gauge for overlapping plaquettes. It holds equally when all noises are scaled as \(\exp(tY)\), because the scaled distributions remain central. The law at each \(t\) is exact; the germs need not coincide if the original, rather than reparameterized, individual noises are held fixed.

## The mixed term and its uniform bound

At flat bare input with earlier independent log noises, write the earlier prediction as \(\log Q_p(t)=tX+t^2Q^{(2)}+O(t^3)\) in the fixed finite geometry. Use \(W_a(t)=\exp(t Z_a)\) for the four final noises in the rooted conditional representation. The order-two BCH terms that use one final-noise variable and one earlier variable are exactly
\[
 M=\tfrac12[Z_1+Z_2-Z_3,X]+\tfrac12[X,-Z_4]
   =(Z_1+Z_2-Z_3+Z_4)\times X .
\]
Other quadratic terms are \(Q^{(2)}\) itself and purely final-layer cross products; they are not part of \(M\).

In this coupling \(S=Z_1+Z_2-Z_3+Z_4\) is independent of \(X\) and has covariance \(4v_m I_3\), where \(v_m\) is the scalar per-coordinate variance of a final noise log. Thus \(E(|M|^2\mid X)=8v_m|X|^2\). In particular if \(X\) has covariance \(v_XI_3\), then \(E|M|^2=24v_m v_X\). No Gaussian approximation or lower bound on the chart probability is used. At flat bare input \(X\) is precisely the inherited tangent tail of the [composed noise calculation](2026-12-02-flat-inherited-noise-uniform-tail.md), starting at \(i=m+1\), because it excludes the final four inserted noises. The rates obey the same shooting-band lower bound. It follows that
\[
 E|M|^2\le \frac{C}{\widehat\beta_m^2 L_m^2 J(m+1)^3},
\]
uniform in the terminal depth with embedded support. More generally if only inherited layers \(i\ge m+s\) are used in \(X\), the bound is \(C/(\widehat\beta_m^2 D_{m+s}^2 J(m+s)^3)\). This is a genuine *quadratic mixed-coefficient upper in the specified law coupling*: its scale follows from the true central noise and the full composed first derivative, not a pointwise assumption of small inherited holonomies.

The intrinsic earlier predictor coefficient \(Q^{(2)}\) remains uncontrolled. The current reduction applies only to terms involving the unaveraged last injected layer on this face; earlier noise variables also enter subsequent predictors and their averaging, where a plaquette-by-plaquette gauge cannot be substituted into the full update. The [coherent mixed-layer obstruction](2026-12-02-multilevel-quadratic-noise-chaos.md) is consistent with the rooted bound and still constrains solutions. No uniform compact remainder, actual nonflat prior law, physical correlation, signed deletion ratio, or mass gap follows.

Independent internal review checked the conditional law and the sign of the fourth noise's mixed contribution. The [quaternion fixture](2026-12-02-rooted-plaquette-gauge-fixture.mjs) preserved 256 based holonomies with maximum residual below 1.5×10⁻¹⁵.
