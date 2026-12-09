# A single changed Wilson slab: joint endpoint affinity pays the coherent return

December 9 UTC · Track A C/D1. The [finite endpoint split](2026-12-09-wilson-finite-endpoint-drift.md) charged the nonlinear return using a one-endpoint displacement. An original-period scalar measurement now controls the **whole** finite signed slab insertion, including its nonlinear inverse-even return. The measurement uses the full correlated antipodal pair, can vanish for a large simultaneous symmetry change, and has an exact physical-frequency decomposition as an update cost. It is not a decay estimate for the selected native stress.

## 1. Keep one exact original period

Use the same finite compact isotropic SU(2) Wilson lattice, geometric positive transfer \(A=T/\|T\|\) in the physical gauge-invariant space (see [Lüscher](https://bib-pubdb1.desy.de/record/396349)), actual original \(N=2n\) and \(Z=\operatorname{Tr}A^{2n}\). For \(1\le d<n\) keep all unshifted spacetime plaquettes and propagation apart from one \(d\)-step blank slab whose two endpoint coordinates are pulled back by the same gauge-equivariant diffeomorphism \(\Phi\). As in the previous result take its real unitary Haar half-density pullback \(U\), and write
\[
 B_U=UA^dU^*-A^d,\quad
 Z_{d,U}=\operatorname{Tr}(A^{2n-d}UA^dU^*),\quad
 \delta_{d,U}=1-Z_{d,U}/Z.
\]
The changed kernel is a genuine positive half-density conjugate of the original slab, including both magnetic endpoint weights and both Jacobians. Thus \(Z_{d,U}\) is the integral of **one** genuine changed slab with the remaining original arc; changing the *entire* period by conjugacy instead would leave \(Z\) unchanged and conceal the return. No physical arcs are shortened in this comparison. Strict positivity makes \(Z_{d,U}>0\). Define the balanced positive Bohr measure \(\nu(B)\) using weights \((\lambda_i\lambda_j)^{n-d}|B_{ij}|^2/Z\) on \(\omega=|E_i-E_j|\), counting both orientations as in the prior note.

Write \(p=(n-d)/2\) just for the norm factor, \(X=A^pUA^dU^*A^p\), \(Y=A^n\). Schatten Hölder gives \(\|X\|_2\le\|A^p\|_{2n/p}^2\|A^d\|_{2n/d}=\sqrt{Z}\) and \(\|Y\|_2=\sqrt{Z}\). Cyclicity gives \(\operatorname{Tr}XY=Z_{d,U}\). The identity \(\|X-Y\|_2^2=\|X\|_2^2+Z-2Z_{d,U}\) and Cauchy–Schwarz against \(Y\) yield the two-sided finite result
\[
 0\le\delta_{d,U}<1,\qquad
 \delta_{d,U}^2 \le \nu(B_U)([0,\infty))
                  \le 2\delta_{d,U}.
\]
Thus the single-slab integral directly bounds every low-positive window, with no energy ceiling, no norm of \(U-I\), and no assumption of pointwise positivity of the **signed** source. If one chooses to normalize the modified law by its own exact partition, its positive-frequency mass between unequal energies is multiplied by \((1-\delta_{d,U})^{-2}\): the difference with the above insertion, apart from this scaling, is a multiple of \(A^d\), which is exactly diagonal. The actual original denominator remains the one in the theorem.

## 2. The scalar bound has a joint, not one-endpoint, probabilistic cost

Define
\[
 Q(U)=Z^{-1}\|[U,A^n]\|_2^2
     = Z^{-1}\sum_{ij}|U_{ij}|^2(\lambda_i^n-\lambda_j^n)^2.
\]
This is exactly the squared Hellinger distance between the genuine antipodal joint law \(A^n(x,y)^2/Z\) and its **simultaneous** pullback by \(\Phi\) on both complete slices. Indeed \((UA^nU^*)(x,y)\) is the positive square root of the moved density times \(\sqrt Z\), and unitary invariance gives \(\|UA^nU^*-A^n\|_2=\|[U,A^n]\|_2\). Data processing bounds \(Q\) by the squared Hellinger distance of the corresponding full original path laws. In particular if the move is identity off an invariant slice set \(E\), the simultaneous transformation is identity off the invariant union of the two exceptional slice sets, and \(Q\le2\mu(E_x\cup E_y)\le4\mu(E)\). Unlike on a single-slice marginal this test retains correlations between the two slices and all exterior integrations. One cannot replace it with either marginal.

Let \(\theta=d/(2n)\), \(x_i=\lambda_i^{2n}\). The true normalized deficit has the exact sum
\[
 \delta_{d,U}
 =Z^{-1}\sum_{ij}|U_{ij}|^2
 \big[(1-\theta)x_i+\theta x_j-x_i^{1-\theta}x_j^\theta\big].
\]
This follows from the doubly stochastic row and column sums of the unitary, not a positivity assumption on \(U\)'s matrix entries. All terms are nonnegative, including null-endpoint limits. For \(0<\theta\le1/2\) the bracket lies between \(\theta(\sqrt{x_i}-\sqrt{x_j})^2\) and \((1-\theta)(\sqrt{x_i}-\sqrt{x_j})^2\). These are the scalar refined and reverse [Young bounds of Kittaneh–Manasrah](https://www.zuj.edu.jo/wp-content/uploads/2014/05/yousef-manasrah.pdf), [reverse comparison](https://www.tandfonline.com/doi/full/10.1080/03081087.2010.551661). Direct proof of the lower bound: convexity of the weighted geometric term as a function of the weight between 0 and 1/2. For the reverse, weighted AM–GM gives \(x^{1-\theta}y^\theta+(1-2\theta)y\ge2(1-\theta)\sqrt{xy}\); rearrange. Summing proves
\[
 \theta Q(U)\le\delta_{d,U}\le(1-\theta)Q(U).
\]
Thus simultaneous exact invariance of the antipodal law implies \(B_U=0\) for **every** admitted \(d\), and this is stronger information than displacement of just one endpoint. For instance take a nontrivial spatial lattice translation acting simultaneously on both cuts of the actual periodic Wilson model. It commutes with the transfer so \(Q=0\) and all differences vanish. Single-slice displacement \(Z^{-1}\|(U-I)A^n\|_2^2\) is strictly positive on a nonaliasing torus where a literal local plaquette is moved to a different plaquette: the physical pullback is not identity, and the true positive transfer has dense range in the physical space. This is an exact distinction on the actual model, not an assertion that every correlated perturbation is a symmetry.

## 3. Inverse-even return and physical-frequency allocation of the debit

Let \(\bar\delta=(\delta_{d,U}+\delta_{d,U^*})/2\) and \(B_{\rm even}=(B_U+B_{U^*})/2\). The screened commutator \([ (U-U^*)/2,A^d]\) changes sign under inversion. Therefore \(B_{\rm even}\) is exactly the symmetrized nonlinear return from the preceding batch, not a discarded second-order proxy. Convexity of the squared balanced Hilbert–Schmidt norm gives
\[
 \bar\delta^2\le \nu(B_{\rm even})([0,\infty))\le 2\bar\delta .
\]
The same Cauchy bound against \(Y\) proves the lower inequality with \(\operatorname{Tr} X_{\rm even}Y=Z(1-\bar\delta)\). There is a testable exact spectral allocation
\[
 \bar\delta = \frac1{2Z}\sum_{ij}|U_{ij}|^2
      (\lambda_i^{2n-d}-\lambda_j^{2n-d})
      (\lambda_i^d-\lambda_j^d).
\]
Relative to each corresponding nonzero term in \(Q\), the ratio at \(\xi=na|E_i-E_j|>0\) is
\[
 r_\theta(\xi)=
 \frac{\cosh\xi-\cosh((1-2\theta)\xi)}{2(\cosh\xi-1)}
 =\tfrac12\left[1-\left(\frac{\sinh((1-2\theta)\xi/2)}{\sinh(\xi/2)}\right)^2\right].
\]
Its continuous lower limit is \(2\theta(1-\theta)\), its upper limit \(1/2\) for \(\theta>0\); equal ends carry zero in both sums. Monotonicity follows because \(u\coth u\) increases for \(u>0\), seen from \(\sinh(2u)>2u\). One zero endpoint has ratio \(1/2\) by limits; it is absent on the strictly positive physical transfer. Hence \(\bar\delta\) has a precise duration-sensitive coefficient on every original update-frequency block instead of a global cutoff in absolute energies. This is a spectral decomposition of the **cost**, not an equality of update and source windows. To see a separate bound on the actual coherent commutator part \(C=[(U-U^*)/2,A^d]\), the entrywise sinh ratio \(\sinh(da\omega/2)/\sinh(na\omega/2)\le d/n\) gives \(\nu(C)([0,\infty))\le(d/n)^2 Q(U)\), since \(\|[(U-U^*)/2,A^n]\|_2\le\|[U,A^n]\|_2\) by adjoints and the triangle inequality. The nonlinear \(B_{\rm even}\) need not be confined to the same update-frequency blocks.

## Decision and next test

Joint affinity is an exact finite regulator route to bounding the complete moved-slab signal by a single **interacting** integral. It removes strictly invisible motions and makes it possible to charge the whole nonlinear correction without estimating its signed intermediate terms one by one. It is not automatically small at fixed physical scales. The previously exhibited two-cylinder near-degenerate neutral transition is still allowed: its positive-source window does not vanish under \(\epsilon\downarrow0\) across regulators, even though each example has a controlled original-period cost. A Maxwell or other gapless system can have exact simultaneous coordinate symmetries too; no threshold is implied. For the physically selected terminal packet, the actual [Based calibration](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Source/Insertion.lean#L76-L111) is an equality of the pushed marked densities and a terminal linear coordinate. It does **not** identify the packet with \(B_U\), \(B_{\rm even}\), or a weighted combination plus a small remainder. That identification and a fixed-physical interacting estimate of its joint affinity (or a pivot to direct magnetic propagation) are the remaining work; no claim about the full inverse-5/2 moment, threshold or common gap.

[Exact checks](verify-wilson-joint-endpoint-affinity.mjs) reproduce 525 rational orthogonal scenarios, 9,450 scalar two-sided debit tests, 2,100 original-period identities/inequalities and six separate exact-symmetry costs. The characteristic-zero proof and actual Wilson kernel establish the result; the finite fixtures do not numerically fit a Wilson spectrum.
