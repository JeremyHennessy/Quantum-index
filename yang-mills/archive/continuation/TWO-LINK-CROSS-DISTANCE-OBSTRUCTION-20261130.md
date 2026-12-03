# All cross-target distance tests can miss a strictly incompatible pair

2026-11-30. Negative control for the [six-face Wilson bound](TWO-LINK-EXTERIOR-CHESSBOARD-20261130.md). Work in the exact same two-link private-plus-shared constraint model with angular ceiling r=0.30. This is a deterministic exterior fixture, not an estimate of its probability.

Choose unit quaternions c_1,c_2 at spherical distance d_0=0.36 and a unit vector w in R^4 orthogonal to both. In each of the two private-target lists use both q_(i,+) and q_(i,−), repeating to obtain five targets, where
```
q_(i,±) = cos(a)c_i ± sin(a)w,   a=0.299.
```
Each private problem is strictly feasible at c_i, because a<r. Each same-side pair is separated by at most 2a=0.598<2r. Every cross pair is separated by at most
```
arccos(cos(a)^2 cos(d_0) − sin(a)^2) = 0.6952053... < 3r.
```
Thus every necessary pairwise private and cross-target angle test passes, even if all twenty-five cross pairs are checked.

But any point x_i satisfying its two opposite private targets has <x_i,c_i>≥cos(r)/cos(a), by adding its two cap inequalities. Therefore d(x_i,c_i)≤s=arccos(cos(r)/cos(a))=0.0248498.... For a jointly private-feasible pair, the shared angle is bounded below by d_0−2s=0.3103003...>r. This rules out any joint angular repair, with no reference to an action inequality. Exact formulas have strict slack; elementary Taylor bounds confine cos(r)/cos(a) above cos(0.025), and the cross angle below 0.696. Thus the conclusion is stable under sufficiently small perturbations of the private targets. The ten distinct opposite edges of the two parallel moved links realize all targets independently with transverse edges set to I, as in the [preceding exact stencil](EXACT-TWO-LINK-ACTION-UPDATE-20261130.md).

**Decision.** The three-face boundary witness is genuinely useful for a subset but cannot classify all angular incompatibility. Do not replace the full repair failure event by the union of all cross-pair loop tests. The next distinct tactic is an action lower bound using the simultaneous cap inequalities or concentration of the actual affected observables, not checking more pairs.
