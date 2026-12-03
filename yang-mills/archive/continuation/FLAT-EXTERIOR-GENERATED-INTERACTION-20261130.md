# Eliminating two links creates a non-small interaction even at flat exterior

30 November 2026. Applies to the actual eleven-face SU(2) Wilson stencil in [the effective weight calculation](EXACT-EXTERIOR-ELIMINATION-20261130.md). The question is whether small bare defects also make generated interactions small at the next conditional elimination. The following is a negative control in original link coordinates, not a comparison in a gauge-fixed optimized norm.

Take x,y parallel direction-0 links separated by one unit in direction 1. Start with all exterior links at identity. Perturb two distinct exterior direction-0 links, occupying the opposite edges of the two private direction-(0,2) faces of x, through V_s=exp(sX), V_t=exp(tX), with unit imaginary quaternion X. Those two exterior links do not share an elementary plaquette, since they are separated by two units in direction 2 (take L≥8); neither touches a private face of y. In the chosen orientation their two staple targets are exactly V_s,V_t, with transverse links fixed to identity. With normalized Haar and omitting the constant exp(−11β), the pair factor is
```
Z(s,t) = ∫ exp{β[<3I+V_s+V_t,x> + 5< I,y> + <x,y>]} dx dy.
```
The leftover bare action has no mixed s,t derivative. At s=t=0 the common vector-rotation symmetry shows E[x_X]=0, with x_X the X component of x. Differentiation of positive finite-dimensional integrals gives
```
∂_s ∂_t log Z(0,0) = β² Var(x_X) = β² E[x_X²] >0  (β>0).
```
There is no mixed derivative of the conditional exponent itself. Thus exteriors not sharing any microscopic face acquire a genuine mixed interaction when the two links are integrated. None of the original holonomies is rough at the reference point s=t=0.

## Weak-coupling coefficient
At s=t=0 the exponent divided by β has unique maximizer x=y=I: each of the eleven unit trace terms has upper bound 1, and the private ones force x=y=I at equality. Using chart coordinates (x_vec,y_vec) near I with scalar components sqrt(1−|x_vec|²), sqrt(1−|y_vec|²), its quadratic deficit from 11 is
```
(1/2) [6|x_vec|² + 6|y_vec|² − 2<x_vec,y_vec>].
```
The precision block in each of three vector directions is [[6,−1],[−1,6]], positive definite, with inverse x diagonal 6/35. For the moment limit, the complement of a small product chart has a strict energy deficit by compactness and uniqueness. In the chart the deficit is bounded below by a positive multiple of |x_vec|²+|y_vec|². After scaling coordinates by sqrt(β), the smooth Haar density is constant to leading order and both the denominator and second-moment numerator are dominated by integrable Gaussian bounds (with the needed quadratic weight). Hence
```
lim_(β→∞) (1/β) ∂_s∂_t log Z(0,0) = 6/35.
```
Equivalently the cross derivative of the β-normalized effective action tends to −6/35. Even evaluating at the flat exterior, where the incompatible gate is off, integrating out ordinary fluctuations does not merely add a rare, small correction to the original exterior action.

## Numerical—not certified—replay
With x0=cos θ, the relative one-coordinate mean square is sin²θ/3. The conditional y integral sees field norm |5I+x|=sqrt(26+10cos θ). A direct product midpoint quadrature on [0,π]² uses weight sin²θ sin²φ exp{β[5 cos θ + sqrt(26+10cos θ)cos φ−11]}. For β=5,20,100,500,2000, the estimated β E[x_X²] is respectively 0.16354947, 0.16945791, 0.17103441, 0.17134974, 0.17140886, compared with 6/35≈0.17142857. Refining the grid per dimension from 512 to 1024 changed these by <7×10^−14. The limiting assertion is the analytic chart argument, not these values.

The calculation shows an explicit generated interaction of order β in the logarithmic weight between previously uncoupled exterior coordinates. It does not prove that gauge-invariant decay fails, nor preclude a controlled renormalization. In particular a strategy that discards such interactions because the large-field gate is rare is false even in this simple flat test. Next bounded test: calculate the first quadratic exterior Schur complement along a full sparse sweep and separate this leading term from genuine nonlinear corrections before assessing repeated eliminations.
