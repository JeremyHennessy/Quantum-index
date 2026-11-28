# Nonlinear gauge control for the active trace of an open Wilson cell

Consider the four-dimensional open side-b integer cell (b≥2) of the [clamp analysis](LOCAL-OPEN-CUBE-CLAMP-AND-NULLSPACE.md), omitting pure-boundary plaquettes. For any SU(2) completion U of the boundary links use the included Wilson action
```text
S(U) = Σ_p (1 − Re Tr U_p/2).
```
Let h be the active tangential trace and let `D_inf(h)` be the infimum, over gauge values at its vertices, of the maximum active-link chordal distance from identity after gauge transformation. Use the unit-quaternion Euclidean chordal distance, equivalently the Frobenius norm divided by √2. Then for every boundary datum and completion,
```text
D_inf(h)² ≤ 2(3b−5) S(U).
```
In particular the same lower bound on action in terms of D_inf holds for the minimum over all completions, without a small-field hypothesis. An action budget at most ε²/[2(3b−5)] ensures a common gauge in which every active link has chordal distance at most ε. This is a nonlinear maximum-link bound, not the active L² Schur norm, a spectral gap, a uniform Hessian estimate, or a continuum construction.

## Fixed paths and the single-edge filling

Clamp each coordinate into [1,b−1] in a fixed order as in the earlier topology note. For each visible vertex v, let γ_v be the corresponding edge track from v to its clamped vertex c(v). A track may be empty. For each vertex u of the inner core choose the path L_u from (1,1,1,1) to u moving only in positive coordinate steps in a fixed increasing coordinate order. Define T_v to be the open parallel transport on the root-to-v path L_(c(v)) γ_v^(−1).

For an active edge e:v→w, compare `e γ_w` with `γ_v c(e)`, where c(e) is a core elementary edge or the constant path. Here one needs at most **one** included elementary face relation. An active edge has exactly one transverse boundary coordinate; clamping that transverse coordinate sweeps a unit prism if the edge is not already collapsed. Clamping its varying coordinate only shortens the edge or collapses it with cancellations, while all other transverse coordinates are already interior. If the prism occurs, the other two fixed coordinates are interior, so it is included, and it is not a core plaquette because it touches the transverse boundary. This describes actual edge-path equivalences with the vertex tracks, not a commutation of raw parallel transports.

For c(e) noncollapsed, it suffices to fill the core comparison `L_(c(v)) c(e) L_(c(w))^(−1)`. Consider first the positive orientation. Move the final step in its direction past the suffix of the ordered path whose directions are later in the fixed order. Each adjacent swap uses the boundary of a distinct core elementary plaquette; the sequence has at most 3(b−2) steps because each of at most three later directions has length at most b−2. The resulting path is L_(c(w)). In the negative orientation invert the comparison, with the same bound. For c(e) collapsed no core swaps are needed. Thus the loop `T_v e T_w^(−1)` contracts by cancellations and at most 1+3(b−2)=3b−5 distinct included plaquettes. Distinctness follows directly for the core strip: in a fixed swap direction successive squares have different starting points along that direction, and blocks with different swap directions use different axis pairs. The possible seam prism cannot coincide with a core square.

## Chordal estimate

A single face swap replaces an open-path holonomy at a cost exactly equal to the chordal distance of that face's holonomy from identity. One sees this by cancelling the common prefix and suffix and multiplying by inverses, using left/right unitary invariance of chordal distance. The face may be read with different basepoint or orientation, which only conjugates or inverts its holonomy. Triangle inequality over the swaps, followed by Cauchy–Schwarz and the exact identity `dist(U_p,I)²=2(1−Re Tr U_p/2)`, gives
```text
dist(T_v U_e T_w^(−1), I)²
 ≤ (3b−5) Σ_(p used for e) dist(U_p,I)² ≤ 2(3b−5) S(U).
```
The same family T_v works for all active edges; it is not a separate minimizing gauge for each edge. Taking the maximum and then the infimum over active boundary gauges proves the claim. Compactness gives existence of an action-minimizing completion for fixed boundary datum, so the bound applies also to the minimized action. It places no constraint on inactive edges excluded from all terms. Deriving a macroscopic continuum estimate still requires control in a scaling-appropriate norm and along an actual weak-bare-coupling trajectory.

Run `python verify_open_cell_nonlinear_gauge.py` for signed seam and exact distinct-face-count checks for b=2 through 6. The estimate itself is from the noncommutative path argument, not an extrapolation of those checks.
