# Exact two-replica switching localizes the remaining inverse forced gas

2026-12-02 UTC. This is an exact identity in the actual finite signed exact-cover representation used for the stopped forced singletons. It works with signed activities, including a marked address with zero vacuum activity. No probabilistic decay or identification with the propagated mixed source is asserted.

Fix a field U at an admissible reference stop. For the fixed flag set F, the actual [admissible lists](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/Activities.lean#L114-L129) cover F exactly with pairwise disjoint supports. Every eligible address's inventory is its support intersected with F. Write Z for the signed vacuum gas and M_x,M_y for the once-marked numerators of two actual normalized sections, as in [single forced deletion](2026-12-02-stopped-trace-forced-cover-deletion.md), absorbing the physical coefficient into the mark when applicable. For a signed spatial difference one may use linearity at the mark, or apply the identity separately to its signed translated roots. Do not replace the signed field by two positive normalized ratios when estimating its whole response.

Define M_xy as the auxiliary exact-cover gas with **two distinct designated entries**, one bearing the x-mark weight and one the y-weight, with both entries in the same cover. This is the coefficient of the product of two formal mark parameters from locally perturbing the same vacuum activities linearly. It is not the true two-marker coefficient obtained by pushing the product of bare sections. In the native formalism the latter can also contain different terms; see the [normalized posterior identity](2026-12-02-normalized-wilson-two-marker-covariance.md).

## Involution at fixed field

Expand M_x M_y into red and blue exact covers, with x in red and y in blue. Expand M_xy Z into red and blue covers with x and y both red. Add an edge between address **copies** of opposite colors whenever their supports intersect. Same-color supports are already disjoint. If the component of y does not contain x, swap the colors of every vertex in that component.

This preserves all admissibility constraints. Every flag covered by a red inventory in this component is also covered by a blue inventory whose address meets that red address at the flag, so the blue address lies in the same component. The converse proves equality of the unions of inventories in the component. Swapping then preserves exact coverage, and no new same-color clash with an outside vertex can occur: it would have been an opposite-color edge into the component. Inside the swapped component, crossing relations are identical as unordered edges; outside it there were no intersecting supports across colors, nor any existing same-color overlaps. The graph therefore has the same components after the switch. The marks and numerical weights stay on their own addresses, so the signed product is unchanged and swapping a second time reverses the map.

If the two markers use the same address in different colors, their supports overlap and they are automatically in the connected remainder; same-cover designated entries cannot coincide. Nonzero marked weights never have to be divided by their vacuum values. Absolute summability follows on each finite torus from the same vacuum and marked budgets as in one-deletion (the two marked budgets multiply and the rest is bounded by the exponential of the vacuum absolute budget), justifying reindexing even for the countable alphabet.

Let C_xy be the weighted sum over red-x/blue-y **connected** pairs minus the weighted sum over two-red-mark **connected** pairs. Then exactly
$$
 M_x M_y=M_{xy} Z+C_{xy}.
$$
The component of the marked vertices need not be a whole component of the full active-address graph; the connected restriction uses only the two **chosen** cover lists. This is stronger than assuming a deterministic empty annulus in a graph containing even tiny nonzero possible activities. The surviving path consists of alternating-color intersecting supports and has summed support diameters at least the root separation, by telescoping along intersection points. For the native connected-cover size each diameter is at most its stipulated ball-cover constant times the cover size when that geometry is available. No frequency bound on such paths is implicit.

## The exact missing normalized connected term

Let the actual positive stopped density be e^Q Z, with total normalization calZ. Its expectation of the product of forced singletons is exactly
$$
 E_\mu[(M_x/Z)(M_y/Z)]
   = E_\mu[M_{xy}/Z] + \frac{1}{\mathrm{calZ}}\int e^Q C_{xy}/Z\,dH.
$$
The first contribution requires **no inverse gas** in the integrated numerator, whereas the second requires one inverse gas and only contains spatially connected alternating pairs. The covariance still subtracts the product of means, and the untouched regular and regular/forced terms still have to be combined. In addition the integrated conditional mixed responses have not been controlled. It would be incorrect to call either displayed term the actual full D1 covariance, or to bound signed path contributions by their count.

Full positivity by itself cannot pay the remaining denominator. As a finite cover algebra control, two compatible-with-the-flag but mutually overlapping address choices of one common inventory can have vacuum weights 1 and −1+ε, 0<ε<1. Allow their supports to contain both distant roots, and two unit marked weights (scale to any given small bound if desired). Then Z=ε, there is no same-cover pair of distinct marks, and C_xy/Z can be of order ε^(-1). Small mark amplitudes and a long path alone do not provide a bound uniform in ε. This is not a field constructed in the actual stopped Wilson distribution: it identifies why an actual weighted conditional estimate, or a sign/cancellation theorem, is required.

This partial separation advances D1 by reducing the inverse normalization obstacle to the **connected** signed exact-cover sum, not by improving the third inverse spectral moment. It does not idealize the flags to a positive gas, assume a gap or rule out surviving neutral transmission. Next test must bound this actual alternating-chain term with its remaining inverse weight, or relate M_xy to an independently controlled true propagated mixed insertion; isolated activity bounds cannot substitute for either. Independent internal referee and 512 signed exact-cover fixtures with 3,523 cover pairs checked the equality, including 606 switched pairs, 2,917 connected pairs and zero-vacuum marked entries. No literature-priority claim.
