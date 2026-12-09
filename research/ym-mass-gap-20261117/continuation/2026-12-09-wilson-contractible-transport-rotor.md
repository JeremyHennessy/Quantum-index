# A contractible transported curvature pair keeps the neutral rotor at physical normalization

December 9 UTC · Track A C/D1. The [exact winding-layer obstruction](2026-12-09-wilson-adjoint-winding-layer.md) is not a sufficient test for the local native scalar, and [elementary contractible plaquettes](2026-12-09-wilson-contractible-layer-exception.md) on that layer depend only on rotor gradients. A different result holds for **two contractible curvature slots transported across the layer**. Their conditional scalar covariance is given by the full cross-side color tensor; it survives physical $a^{-4}$ normalization of each scalar and fixed spatial separation on explicit retained fields of uniformly bounded discrete curvature. This rejects replacing arbitrary contractible transported-slot packets by active-layer gradients. It does not bound the ambient covariance or claim a nonzero coefficient in the chosen native source.

## 1. Original conditional compact Wilson law

Use the original isotropic periodic $N^4$ lattice, $a=L/N$, even $N\ge12$. Condition on all links except the temporal links $U_x$ from time 0 to 1. Choose retained spatial links on times 0 and 1 to be identity. The exact normalized conditional law is the periodic nearest-neighbor $O(4)$ rotor law
$$
 \pi(dU)\propto\exp\big(\beta\sum_{\langle x,y\rangle}U_x\cdot U_y\big)\prod_x d\mathrm{Haar}(U_x).
$$
This is the same positive conditional version of the full Wilson measure as in the winding note. All retained links and the Wilson conditional partition factor remain part of the original exterior marginal. Use the time-reflection center between 0 and 1.

At each x take a rooted spatial clover in each coordinate plane at times $-1$ and 2. Use the imaginary quaternion component of its oriented holonomies, averaged with orientation signs, as lower and upper curvature vectors $B_{x,p}, A_{x,p}\in\mathbb R^3$, with $p=12,13,23$. Transport them (along fixed vertical links) to the endpoints at times 0 and 1. In the displayed exterior frames these vertical links are identity; the definition is gauge covariant in any frames. Reversing a plane changes both slot signs. The scalar mark is the exact gauge-invariant real cylinder
$$
 F_x(U)=a^{-4}\sum_p B_{x,p}\cdot\mathrm{Ad}_{U_x} A_{x,p},\qquad
 M_x=a^{-4}\sum_p B_{x,p} A_{x,p}^{\mathsf T}.
$$
The clover uses the four loops along signed (i,j,-i,-j) edges, with weight equal to the product of the coordinate signs. Thus the sum is invariant under all signed *spatial* permutations. Time reflection exchanges the two slots and inverts the connecting holonomy, which preserves the dot product. It is center-even. The cylinder is a finite sum of contractible real traces: for unit quaternions (H,K), the dot product of their transported imaginary parts is
$$
 \mathrm{Re}(UHU^{-1}K^{-1})-\mathrm{Re}(H)\mathrm{Re}(K).
$$
Each loop is built from a small lower or upper plaquette and a retraced connector. There is no winding in either time or space, or nonlocal closing reference. The maximum graph size of a term in the mark is bounded as $a\downarrow0$. The factor $a^{-4}$ is the curvature-square scaling; it is **not** a determination of the chosen native scalar's running coefficient, terminal inverse, signed translation or complete packet.

## 2. Exact conditional tensor criterion and uniform estimate

Haar invariance of the law under simultaneously $U_z\mapsto gU_zh^{-1}$ for independent unit quaternions $g,h$ gives $E_\pi F_x=0$. For any $A,A',B,B'\in\mathbb R^3$, at fixed $u,v\in SU(2)$, average the product of the two matrix elements of $\mathrm{Ad}_{guh^{-1}}$ and $\mathrm{Ad}_{gvh^{-1}}$. First the $g$-integral replaces $BB'^{\mathsf T}$ by $(B\cdot B')I/3$; then the $h$-integral replaces $AA'^{\mathsf T}$ by $(A\cdot A')I/3$. These are ordinary real rotation averages (scalar matrices are the whole commutant of the three-dimensional rotation representation). The result is
$$
 \frac{(B\cdot B')(A\cdot A')}{9}\operatorname{Tr}(\mathrm{Ad}_{u^{-1}v}),\qquad
 \operatorname{Tr}(\mathrm{Ad}_{u^{-1}v})=4(u\cdot v)^2-1 .
$$
Apply this to every slot pair and preserve all signs and coefficients. Setting $D_2(d)=E_\pi[(4(U_x\cdot U_y)^2-1)/3]$ yields the exact formula
$$
   \operatorname{Cov}_\pi(F_x,F_y)=\tfrac13D_2(x-y)\langle M_x,M_y\rangle_F .
$$
It is valid even for $x=y$, with $D_2(0)=1$. On one retained exterior, the full signed cross-side term is blind to the rotor at x exactly when $M_x=0$, since its conditional squared norm is $\|M_x\|_F^2/3$. Adding an orientation-independent term does not affect this covariance. This is not a criterion involving the sum of absolute slot charges: actual sign cancellations **must occur in the tensor** before applying a bound. It applies to an arbitrary finite sum of such two-sided bilinears at a single bridge link; it is not asserted for arbitrary higher-degree slot terms or many bridge links.

For completeness the classical [Fröhlich–Simon–Spencer infrared bound, Theorem 2.3 and Eq. (2.3)](https://math.caltech.edu/SimonPapers/65.pdf#page=3), in the original periodic rotor variables, gives $\widehat C(k)\le4/(\beta\Delta(k))$ for $k\ne0$, $C(d)=E_\pi[U_x\cdot U_{x+d}]$, $\Delta(k)=4\sum_j\sin^2(\pi k_j/N)$. Here $C(0)=1$ and $\widehat C(k)\ge0$ by Fourier squares. With least-magnitude integer representatives, $\Delta(k)\ge16\|k\|_\infty^2/N^2$; the count at radius $r$ is at most $26r^2$. Since $1-\cos\le2$ and $r\le N/2$, the spatial Fourier sum gives $1-C(d)\le13/(2\beta)$ for every $d$. Since $1-(4t^2-1)/3\le(8/3)(1-t)$ on $[-1,1]$, obtain $1-52/(3\beta)\le D_2(d)\le1$. This holds in the original normalized finite conditional law, not a Gaussian approximation, a thermodynamic broken-symmetry selection, or an estimate of the exterior density.

## 3. Real retained fields and fixed-separation signing

Take separated centers $x=0$, $y=(N/2,0,0)$ and use disjoint bounded spatial coordinate neighborhoods around them. For each frozen upper and lower marked slice and each neighborhood, choose only coordinate-2 links nontrivial. At a link tail with local first coordinate $k_1$ in the neighborhood, put $\exp(k_1 a^2 Q)$, for a prescribed unit imaginary quaternion $Q$. Take the neighborhood to contain the root and every edge of the clover and all their first-coordinate representatives; put remaining links outside the neighborhood to identity. All other temporal retained links are identity. In the full clover stencil, the signed (12) plaquettes are exactly $\exp(\epsilon_1\epsilon_2 a^2 Q)$. In every other clover plane they are identity, since the link angle within the neighborhood depends only on $k_1$. This uses neighborhoods also padded in directions 2 and 3. Thus each clover's (12) value is exactly $\sin(a^2)Q$ and its two remaining vectors vanish. Every retained link is $O(a^2)$ from identity uniformly; every original plaquette formed **entirely** from retained links has price $O(a^4)$ by the chord triangle inequality, including those along the patch cutoff. This is bounded discrete curvature, not a family with uniformly bounded curvature derivatives. It gives no upper bound on plaquettes that include actual sampled active links. All changed links are off the two slices fixing the active density, so the conditional law is exactly identical for all choices of axes.

Take upper (Q) the same at x and y, and take lower vectors at x and y the same, opposite, or orthogonal. Then the exact covariance is, respectively,
$$
 \pm \frac{\sin^4(a^2)}{3a^8}D_2(y-x),\qquad 0 .
$$
The nonzero values are of the same order after this curvature-square normalization. At fixed $L>0$ and any $\beta\to\infty$, including logarithmic running, they tend to $+1/3$ and $-1/3$, at spatial separation $L/2$. Both nonzero signs persist with slightly smaller magnitude on open exterior neighborhoods at every positive finite regulator by continuity of the normalized compact integrals. Their actual exterior probabilities have **not** been bounded below uniformly. Local angular rotations at space-time sites also rotate the retained connectors, so they do not remove the gauge-invariant marked covariance. This is a relative-orientation effect which an Abelian lattice gauge group would miss: conjugation on the Abelian group is trivial and the same two-slot scalar is independent of $U_x$. The exact control nonetheless does not prove a mass gap or rule out gapless non-Abelian comparators.

## 4. Decision for the native proof

The earlier elementary-price result does not extend automatically even to time-reflection-even, spatial-cubic-invariant, center-even local contractible curvature packets. The precise test is whether the **chosen** section and native normalization have an uncancelled cross-side tensor after the true cut and its exact calibration, or are outside this restricted class. The chosen section is not replaced by this test packet and its coefficients are not inferred from soundness. A uniform bound for all such retained exteriors solely from bounded curvature, contractibility, or removal of a center-odd channel is false. Next pay the actual exterior law and source combination; conditional counterexamples without a source-weighted exterior measure are not ambient propagation. No Matsubara-frequency identification, contact-subtracted stress moment, common physical threshold, manuscript change or priority claim. A gapless Maxwell or log-soft spectral test, hidden low weight, coherent curvature, rare amplification, and perimeter/source normalization remain separate controls.

[Exact fixture](verify-wilson-contractible-transport-rotor.mjs) checks the two Haar rotation averages, signed tensor contractions, quaternion trace decomposition, clover plaquette incidence and finite Fourier-grid bound. Verified 1,764 exact two-sided rotation moments, 343 quaternion traces, 36 signed tensor norms, 456 clover exponents and 172,790 Fourier terms (the Fourier checks are numerical diagnostics). The conditional law and infrared theorem are analytical inputs, not numerical claims or a separate referee.
