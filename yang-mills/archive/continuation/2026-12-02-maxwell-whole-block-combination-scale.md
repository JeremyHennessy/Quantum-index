# Whole blocks still need a quantitative physical width in the neutral Maxwell control

**2026-12-02 | Research only | Parent 72724a994ca1afaf6b1ebaa81fd90151d5d3e1d8.** This extends the [packed-link combination obstruction](2026-12-02-maxwell-packed-innovation-combination-obstruction.md) to fully interacting-shaped spatial block updates, with no packing constraint. It measures the scale a proposed combination step must cross if its local inputs are only of order \(aE_{\rm phys}\).

Keep the gauge-quotient Gaussian Maxwell model and normalized transverse Fourier scalar \(X\) with \(Y=(X^2-1)/\sqrt2\). Let the spatial period have \(L\asymp a^{-1}\) sites on each axis. For a spatial cube of side \(b\) lattice sites keep **all** its spatial link coordinates active throughout the normal period, and reveal their complement modulo restrictions of the gauge and harmonic subspace. Use a once-covering partition into such cubes (shared boundary links assigned to one box), \(2\le b\le c_0 L\) for sufficiently small fixed \(c_0\). For ordinary equal box tilings, with boundaries assigned so that interior subcubes are present, the sum of innovations obeys
\[
    \sum_{\rm boxes} \|(1-E_{H_I})Y\|^2\asymp (ab)^2 .
\]
The upper bound also holds for bounded-overlap boxes of comparable widths. The normal period is unchanged; these are spatially growing normal tubes, not single lines.

## Conditional precision without deleting internal gradients

For active links \(I\) of one cube, the exact conditional covariance of the linear normalized mode is the variational quantity
\[
 v_I = \lambda \sup_{\substack{A\ {\rm supported\ on}\ I\\ \|dA\|>0}}
               \frac{|\langle\phi,A\rangle|^2}{\|dA\|^2}.
\]
Indeed the fiber modulo gradients and harmonics is the space of classes represented by supported links. It now can have internal gauge degeneracies in its representatives; the same quotient eliminates them, and the transverse nonzero Fourier test vanishes on them. The Gaussian conditional precision is the curl form on this fiber. As before the exact neutral-square innovation is \(2v_I-v_I^2\). The formula needs no unphysical componentwise pinning of the gauge degrees.

## Compact discrete primitive for the upper bound

Take a lattice 2-form \(G\) only in plane \(12\). In direction 1 choose its discrete primitive matching the direction-2 component \(\phi_2\) on the whole box plus a one-step halo, and return that primitive to zero over \(O(b)\) additional exterior sites so it is compatible with the period. In directions 2 and 3 multiply by box cutoffs equal to one on the box and the derivative halos and supported in \(O(b)\)-width neighborhoods; leave it constant in the normal-time direction. Then \(d^*G\) agrees with \(\phi\) on all active slots: the unwanted direction-1 derivative of \(G_{12}\) in direction 2 is zero there, and the other components vanish. This is discrete summation along direction 1, with sign chosen for the adjoint difference. Since \(\phi\) is a physically fixed Fourier mode normalized over the whole torus, each primitive value is at most \(Cb\) times its sup amplitude, and the support occupies \(O(b^3/L^3)\) of the volume. Thus
\[
       \|G\|^2\le C b^2 b^3/L^3 .
\]
Cauchy–Schwarz in \(\langle\phi,A\rangle=\langle G,dA\rangle\) gives \(v_I\le C\lambda b^2 b^3/L^3\). Summing the bound over the box cover gives the upper scale.

## Lower scale on antinode boxes

For boxes entirely inside a fixed antinode region of the Fourier wave, choose \(A\) polarized in direction 2 and equal there to the mode times a supported bump of scale \(b\). Its link support stays in the active box, its lattice first differences are at most \(C/b\) times the mode envelope, and a central subcube of comparable volume has nonzero bump. Then
\[
   |\langle\phi,A\rangle|\ge c b^3/L^3,\qquad
   \|dA\|^2\le C(b^{-2}+a^2)b^3/L^3 .
\]
A fixed fraction of the tiles can be chosen in such antinode regions by taking \(c_0\) small. Since \(b\lesssim L\), insertion in the variational ratio gives the corresponding lower order \(c\lambda b^2b^3/L^3\) on those boxes. The positivity range \(0\le v_I\le1\) makes the quadratic innovation comparable to \(v_I\). The same scale bounds also hold for a fixed positive transverse Gaussian mass: use the massive covariance normalization and add a nonnegative \(a^2m^2\) quotient term to the precision. It cannot increase the upper bound, and costs only the same \(O(a^2)b^3/L^3\) in the lower trial bound.

## Consequence for an actual Wilson strategy

In this control the best scale-independent combining step must actually pay at least \(c(ab)^{-2}\) at block width \(b\). Even **if** genuine Wilson estimates of size \(O(aE_{\rm phys})\) were obtained for the sum of the analogous local innovations, a comparison using only that budget and a universally valid combining coefficient cannot force a vanishing error at \(b\ll a^{-1/2}\). At \(b\asymp a^{-1/2}\) the scale comparison alone is at best order one; to get vanishing from this mechanism one would at least need \(b\gg a^{-1/2}\) or a stronger local source budget. Thus increasing microscopic conditional chart widths by small exponents of logarithmic \(\beta\) cannot rescue this particular approach. This is a scale obstruction for the proof scheme, not a lower bound on a Wilson coefficient or a diagnosis of mass (the massive control has the same obstruction).

Independent internal review checked the quotient kernel, supported primitive, antinode trial and summation. [14 finite Dirichlet inverse controls](2026-12-02-verify-maxwell-block-scale.mjs) check the related scalar one-dimensional scale law. No normalized compact Wilson trace bound or physical gap is established.
