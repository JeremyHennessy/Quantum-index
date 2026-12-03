# Even genuine translation Ward identities do not pay the mixed inverse trace moment

December 3, 2026. The [earlier Ward countermodel](2026-11-30-trace-ward-inverse-mass-moment.md) used a conserved generalized-free tensor insertion without asserting it generated translations. This test makes the comparison stronger: each phase below has a genuine local stress tensor generating translations, continuous fixed separated tests through the phase endpoint, no phase plateau, and a nonzero separated trace anchor. Its mixed trace still fails the first missing inverse moment. This is a counterexample to that route of inference, not to the actual Wilson construction or to the selected-phase mass-gap problem.

## Actual charges, not merely a covariant two-point ansatz

Use signature (+---). For every m∈[0,1] take independent ordinary free real Klein–Gordon fields φ_m of mass m and a spectator χ of fixed mass one. Each phase is the Fock vacuum for those fields. Use the normal-ordered symmetric conformally improved tensor for each, plus on φ_m the fixed, nonzero linear improvement
```
I_ab = c (∂_a∂_b − η_ab □) φ_m ,
```
with c independent of m in fixed physical units. The full tensor is a genuine conserved local tensor. The improvement convention is classical, cf. [Callan–Coleman–Jackiw](https://www.sciencedirect.com/science/article/pii/0003491670903945). Directly, its divergence vanishes by commuting derivatives, its time row is a spatial divergence (I_00=cΔ_sp φ_m, I_0i=c∂_i∂_0 φ_m), and current integrals with a spatial cutoff do not change the translation derivations. For any fixed local observable take the cutoff constant in the accessible spatial neighborhood during the compact time smearing; the derivative cutoff term then has zero local commutator by locality. The ordinary quadratic improvement has the same spatial-divergence property. Thus the original phase translation generator is unchanged, not replaced by an operator only satisfying the linear conservation identities.

Take the direct integral of these models with uniform mass measure dm; equivalently use a common algebra of named local smeared polynomials and their continuous family of states, with mass allowed as a central phase parameter. This is a nonfactorial mixture of free theories, not one fixed Yang–Mills action. Normal ordering in each phase makes the trace one-point function zero. The spectator supplies a strictly positive common separated reflected trace contribution. Free propagators and derivatives at fixed separated Euclidean times are bounded uniformly in 0≤m≤1 by the corresponding integrable momentum envelopes: at low momentum 1/E_m≤1/|k| is locally integrable in three dimensions, and at positive separated time polynomial derivatives are dominated by exponential falloff. The limits as m→0 and fixed separated Wick tests are continuous by dominated convergence. The compact boosted-annulus one-stress spectral bounds are uniform as well; see the explicit densities below. These statements do not assert uniform bounds for arbitrary moving test supports.

## Exact low-mass weight and failure

The trace of I is −3c□φ_m=3c m²φ_m. The quadratic trace of the conformally improved free massive scalar is m² :φ_m²: in this signature (its sign would not affect the following variance). The normal-ordered quadratic and the one-particle part excite orthogonal Fock sectors, so their positive trace shell weights cannot cancel. The independent spectator only adds nonnegative weight and has threshold ≥2 in mass units (quadratic trace). In the canonical one-particle Wightman shell normalization the linear weight in phase m is 9c² m⁴ δ_(m²)(ds). For uniform dm it becomes exactly
```
dσ_linear(s) = (9c²/2) s^(3/2) 1_(0<s≤1) ds .
```
The two-particle quadratic density is a constant times m⁴ sqrt(1−4m²/s) 1_(s≥4m²) ds, obtained by the elementary rest-frame convolution of two mass shells. For 0<s≤1 its mixture is bounded by C ∫_0^sqrt(s)/2 m⁴ dm = C' s^(5/2), and the spectator contributes nothing there. Thus there is no null trace atom, and both parts satisfy the genuine Ward inverse-second moment. The first missing moment, however, has the lower
```
∫_(0,1] s^(−5/2) σ(ds) ≥ (9c²/2) ∫_0¹ ds/s = ∞ .
```
Every m>0 phase in this example has a positive trace threshold, but there is no common positive threshold. The endpoint phase may have massless states invisible to the trace: the trace of each massless term of φ₀ is zero.

## Consequence for the research strategy

The stronger abstract inputs of actual translation charges, conservation, positivity, vanishing plateau, continuous separated phase tests and a nonzero anchor still cannot bridge the required inverse-moment power for a mixed trace. A proof needs further Wilson-specific or genuinely uniform infrared control, not another consequence of those inputs. This comparison does not model the dynamics or exact source normalization of the interacting lattice theory, is not a counterexample in a fixed factorial phase, and supplies no actual Wilson small-energy estimate. Internal independent review checked charges, the phase-space density and the separation from the earlier non-generating tensor test.
