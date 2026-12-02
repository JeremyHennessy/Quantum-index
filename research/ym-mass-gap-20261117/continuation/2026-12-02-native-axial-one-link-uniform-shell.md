# Actual axial-tag shell has a width-independent power

2026-12-02 UTC. This replaces the fixed-patch product-density argument by a one-link conditional estimate. It is for the actual nonlinear axial selector, with a nonflat arbitrary exterior. It is not a terminal-depth estimate for a physically normalized stress observable.

## One-link formula with the other links fixed

In a nonwrapping patch with a plaquette, fix the tag and choose an off-tree link e. Condition on all links other than e (and on the earlier predictor for a fresh injection). The tree gauge depends only on the fixed tree links. In that gauge let x be the quaternion at e. Its conditional law is a fixed Haar translate of the native fresh density, or the bare Wilson link heat bath. The tree cost is zero, and every other off-tree link's axial cost is independent of x. Thus the cost variable at e is exactly |x−1|. Every plaquette containing e uses it exactly once; cyclic order and inversion identify its chord with |x−z_j| for a unit quaternion z_j determined by the fixed links. One can take d≤6, with no independence or generic-position conditions on the z_j. Put κ=cH. The native raw margin is
$$
G(x)=a+|x-1|-κ\sum_{j=1}^d |x-z_j|,qquad
a=A_{\rm rest}-κ F_{\rm rest}.
$$
The raw shell is |G|≤ε. Assume κ≥2 and initially ε≤1. If the shell is nonempty, |a|≤3+12κ. For κ>1 fixed, the same reasoning below gives a bound with constants locally uniform away from 1; no package can assume a value for the selected c that has not been verified.

## A fixed-degree witness with no exterior restriction

Eliminate the d+1 radicals by multiplying all 2^(d+1) signed factors. Every signed factor is nonzero as a function on S³ for **every** exterior. At x=1 its symmetric directional derivative has the radial cusp coefficient
$$
sigma_0+κ\sum_{j:z_j=1}sigma_j .
$$
This is a sign plus κ times an integer, hence cannot be zero for κ>1. All other centers contribute smooth terms and cancel from the symmetric first difference. Each factor is real-analytic on the connected complement of the finite set of centers and is not identically zero there. The product is invariant under sign changes of each radical, so it is a polynomial in the radicands and parameters. The product is not identically zero, and its degree is bounded by an absolute constant because d≤6. Both statements remain true when centers coincide and on every open chart.

On two compact stereographic unit balls covering S³, clear the chart denominator and take the squared Euclidean norm of the numerator's coefficient vector. For each d, chart, and κ≥2, minimize over the compact parameter set |a|≤3+12κ, z_j∈S³. The minimum is strictly positive by the cusp and compactness. It is semialgebraic by quantifier elimination; a positive one-variable semialgebraic function has a polynomial lower bound at infinity by the [growth dichotomy](https://doi.org/10.1017/S0004972715000726), with bounded κ intervals covered by joint compactness. Thus the chart coefficient norm is bounded from below by c(1+κ)^(-K) for absolute constants after folding in the finitely many charts and d. Degree is fixed, so equivalence of norms for polynomials on the unit ball gives the same type of lower bound for its supremum. At a shell point one factor is small and the remaining finitely many factors have size O(1+κ), hence the chart numerator is ≤C ε(1+κ)^K in absolute value. [Multivariate Remez](https://www.mathnet.ru/eng/im2251) and bounded Haar chart Jacobians now yield
$$
\Pr_{\rm Haar}(|G|≤ε)\le \min\{1,C(1+κ)^K ε^\alpha\}
$$
for an absolute α>0, K<∞ and C<∞, with exponents not optimized. The estimate extends to ε≥1 by adjusting C.

Only the weighted density of **one** link is paid: the conditional superscript here does not mean conditioning on an event involving the chosen link. For actual fresh noise at concentration λ or a bare heat bath with effective concentration ≤6β, the conditional bound becomes
$$
 B(ε)=\min\{1,C(1+λ)^{3/2}(1+κ)^K ε^\alpha\},
$$
using λ=6β as a uniform bound in the bare case. It takes no restriction on Q or on any ancestral noise. This is a nonlinear, finite-patch theorem with universal exponent and polynomial growth, not just fixed-patch absence of atoms.

## Relative shell and where source weighting enters

Since F(x)≤F_rest+12, the normalized shell |A/(HF)−c|≤h at F>0 is contained in the raw shell of width ε=hH(F_rest+12). This uses the actual conditioned face sum, not a lower bound or absolute clipping assumption. For any nonnegative exterior-measurable influence W (and even exterior-measurable h), the expected influence on this shell is bounded by E[W B(ε)]. When W depends on x, conditional Hölder instead gives E[||W||_{L^p(x|outside)} B(ε)^(1−1/p)] for p>1, but that conditional moment must be established for the actual source, not replaced by a convenient constant. Average any of these bounds over the independent enumeration of tags. Do not condition away the event to claim independence if the selection was adaptive in x. If the noisy law itself is clipped and includes an atom, the statement applies to the original continuous draw; the atom must be priced separately or the comparison attached to the unclipped marginal.

This removes exponential patch-rank loss from the axial margin estimate. It does **not** resolve bond-best stability, conditioned normalized source moments, rare influence under arbitrary refinement, coherent curvature, or physical source transport. Even the polynomial κ loss may dominate physical scale choices; no small cumulative error is claimed. The next link is to couple this bound to the actual paired defect-to-face ratio and the relative influence of an axial switch, rather than applying the margin cutoff to the full observable uniformly. The mechanism is selector geometry rather than genuine decay: it does not discard a neutral singlet, preclude Maxwell or hidden low-energy states, or cure relative Wilson perimeter attenuation.

Independent internal review confirmed the conditional one-link reduction, cusp, uniform coefficient estimate, and finite-width limitations. Arithmetic cross-checks: 4,000 noncommuting quaternion conversions to chord centers (max discrepancy 8.9e−16), and 560 symmetric cusp comparisons with coincident centers (max error 3.6e−6 at angular displacement 1e−7). This is a proof-based geometric estimate, not a numerical claim or verified literature-priority claim.
