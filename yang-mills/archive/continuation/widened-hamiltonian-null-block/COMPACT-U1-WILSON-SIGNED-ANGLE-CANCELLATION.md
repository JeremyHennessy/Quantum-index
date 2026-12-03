# Signed Wilson-angle cancellation on a periodic four-torus

Status: finite-lattice compact U(1) Wilson result. No claim about the nonlinear blocking map, non-Abelian Yang–Mills, the fixed-coupling limit, or the Clay problem.

Let F be the oriented principal plaquette angles on the periodic L^4 cubic torus, L≥4, with Wilson weight exp[−β Σ(1−cos F)]. Let D be the real link-to-plaquette coboundary, E=im D, P its Euclidean orthogonal projector, and H the six-dimensional space of orientation-wise constant two-forms. Fix β≥1 and 0<θ<π/3. For real plaquette weights l, put X_l=⟨l,F−sin F⟩. Constants below depend at most on θ.

## Results

1. If G specifies the affine principal-angle sheet, the mask of |F_j|>θ and the values at those masked faces, then, for p≥2,
   ||X_l−E[X_l|G]||_p ≤ C p^(3/2) β^(−3/2) ||l||₂.
2. There is a single event A, independent of the weights, on which the mask is empty and F lies in the zero sheet E. It has complement probability δ ≤ min(1,C L⁴ e^(−cβ)). On A the conditional mean is exactly zero. Consequently, for any finite family {l_i} of weights and thresholds u_i>0 (omitting zero weights),
   P(∃i: |X_{l_i}|>u_i) ≤ δ + Σ_i min(1,C exp[−cβ (u_i/||l_i||₂)^(2/3)]).
   This removes the growing b² penalty for signed smeared probes of norm at most one, including probes at fixed fractions of L, when β≥B log L for sufficiently large B at fixed tolerance and polynomial family size. The bound is for the signed comparison, not for the individual unsigned discrepancy.
3. For any deterministic l and t real,
   |E exp(it√β⟨l,F⟩) − exp(−t²||Pl||₂²/2)|
   ≤ 2δ + C |t| ||Pl||₂/β + (2 log C₀)/β · (1−exp(−t²||Pl||₂²/2)),
   where C₀=e^(1/2)π^(3/2)/2.
   Thus finite collections of bounded-norm linear probes have a quantitative Gaussian characteristic-function comparison in the joint large-β regime where δ tends to zero. For varying L or varying probes this comparison has L-dependent covariance ⟨Pl_i,Pl_j⟩; an actual continuum assertion would require identifying its limit. No restriction to test weights already in E is required in this result.

## Conditional fluctuation

Pushforward of link Haar under the torus coboundary is Haar on exp(iE). In the principal-angle box its inverse images are disjoint parallel sheets E+2πn, n integral, counting equal planes once. Each plane carries the same density constant against intrinsic Euclidean volume: the covering by E has kernel E∩(2πZ)^M (M is the number of faces), and a translated sheet has the same local Jacobian. With Wilson reweighting this gives the density above on each sheet. Conditioning masked coordinates uses a constant linear coarea Jacobian on the sheet, for almost every realized mask value. The remaining measure is an affine convex polytope of good angles with potential Hessian bounded below by κ=β cosθ in its tangent space. Point slices give zero centered error.

The strongly convex measure on this polytope satisfies Ent(f²)≤2κ⁻¹ E|∇f|². For example, extend each unmasked cosine potential outside [−θ,θ] by its matching quadratic of curvature κ. Restrict to the slice's affine hull and add n times the squared distance to the polytope. Approximate the convex remainder smoothly, preserving κ, apply the Bakry–Émery inequality and take the penalty limit for bounded smooth test functions. Relative interior in the affine hull has positive measure. Functions used below are smooth on the polytope, with |Y| powers justified by regularization. See [Ledoux's log-Sobolev treatment](https://proceedings.centre-mersenne.org/articles/10.5802/jedp.79/) and [Aida–Stroock's moment method](https://intlpress.com/site/pub/files/_fulltext/journals/mrl/1994/0001/0001/MRL-1994-0001-a009.pdf).

For centered Y on a slice, differentiation of ||Y||_s² gives (2/s²)||Y||_s² Ent(|Y|^s)/E|Y|^s. The inequality for |Y|^(s/2) and Hölder bound this derivative by κ⁻¹||∇Y||_s². Starting at s=2 by Poincaré, and integrating to p, gives ||Y||_p²≤(p−1)κ⁻¹||∇Y||_p². For Y=X_l−E[X_l|G], the tangent gradient is an orthogonal projection of the good-coordinate vector with entries l_j(1−cos F_j). Average the pth-power inequality over G. By Minkowski in L^(p/2) the unconditional gradient norm in L^p is at most ||l||₂ sup_j ||1−cos F_j||_p. The [one-face coupling-lowering estimate](COMPACT-U1-WILSON-JOINT-ANGLE-TAIL.md) gives E exp[β(1−cos F_j)/2]≤C₀. Integrating its tail (or using x^p≤(p/e)^p e^x for x≥0) bounds that last L^p norm by C p/β. Optimizing Markov's inequality in integer p gives the stated stretched-exponential bound. This step does not say the conditional mean is always zero.

## Controlling the conditional mean at logarithmically growing β

Let B be the event all angles are in [−θ,θ]. By the exponential energy moment, P(B^c)≤6L⁴ C₀ exp[−β(1−cosθ)/2]. On B, dF is a multiple of 2π on each cube; its absolute value is at most 6θ<2π, so it vanishes. Cellular cohomology of the torus then writes the closed sheet as E+h(k), with h_{μν}=2πk_{μν}/L², k in Z⁶. Indeed the integer periods follow by summing the plaquette angles modulo 2π over coordinate two-tori. The difference after subtracting h has zero periods and is exact. Conversely each h(k) has integral periods in units of 2π, so it is cohomologous to 2π times an integer cocycle and is an admitted affine plane. One representative for a basis integral cocycle is supported on the μν-oriented faces with two fixed μ,ν coordinates, with all other coordinates free. The zero sheet has a neighborhood of zero inside the good box, so its restricted partition function is positive.

For h anywhere in H, define
Z(h)=∫_E 1_{e+h∈[−θ,θ]^M} exp[−β Σ_j(1−cos(e_j+h_j))] de.
Orthogonality of E and H gives ||e+h||²=||e||²+||h||². Thus exp(κ||h||²/2) Z(h) is the marginal over e of the joint integrand with the same factor inserted. This new integrand is log-concave: on the convex box, subtracting κ||e+h||²/2 from the potential leaves a convex function, and restoring κ||e||²/2 preserves convexity. The zero extension off the box is log-concave as a density. By [Prékopa's marginalization theorem](https://acta.bibl.u-szeged.hu/14411/) the marginal is log-concave, and even by e→−e and h→−h. It takes its maximum at zero, proving Z(h)/Z(0)≤exp(−κ||h||²/2).

There are L⁴ plaquettes of each orientation, so ||h(k)||²=4π² |k|² in dimension four. The ratio of total good nonzero-flux mass to the good zero-flux mass is at most Σ_{k≠0} exp(−2π²κ |k|²) ≤ C exp(−2π²κ) for β≥1. Define A=B∩{F∈E}; the claimed δ follows. Conditioned on A the measure is invariant under F→−F on a single sheet and X_l is odd, proving the mean claim. Outside A the conditional mean can be nonzero, including slices whose mask fixes every angle. Apply the centered estimate once per weight and charge A^c only once. There is no assumption that all angles are below an L-dependent threshold, nor any claim uniform in fixed β as L→∞.

## Exact-sector sine Ward identity and Gaussian benchmark

For w=Dv, Z=√β⟨w,sin F⟩ and φ(t)=E exp(itZ), integrate a link derivative in the direction v against periodic Haar. This gives
φ′(t)=−t E[e^(itZ) Σ_j w_j² cos F_j].
This is the finite-torus sine version of the lattice integration-by-parts method of Driver and Gross; compare [Driver's lattice-current treatment](https://mathweb.ucsd.edu/~bdriver/DRIVER/Papers/Drivers_Papers/A1-U%281%29_4-Lattice.pdf). Write σ²=||w||₂². The forcing in φ′+tσ²φ is bounded by |t| σ² (2 log C₀)/β by Jensen applied to the exponential energy moment. Solve the linear equation from φ(0)=1 for t≥0 and use conjugation for t<0. This yields the last term of result 3. Also φ″(0)=−Σ w_j² E cos F_j, so the second moment has the same relative O(β⁻¹) comparison. For the unwrapped angle test take w=Pl. On A, ⟨l,F⟩=⟨w,F⟩. Replacing F by sin F in the latter characteristic function on A costs at most |t|√β E[1_A |X_w|] ≤ C |t| ||w||₂/β by result 1 with p=2 and vanishing conditional mean on A. Outside A charge at most 2δ. This proves result 3, including w=0.

## What is still missing

The estimates control signed linear tests on the original plaquette field. They do not verify the coarse-link lift, cutoff/fallback certificates, or comparison between the actual nonlinear blocking map and the linear averaged map at physical scale. In particular an unaveraged loop or ribbon can have a different weight norm. This result does not construct a continuum field, imply a mass gap, or transfer to the non-Abelian Wilson law.
