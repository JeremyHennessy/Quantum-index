# Actual Wilson law suppresses a smooth tube around a localized unstable Cartan flux

December 4, 2026 UTC. Track A C/D1; native-coupling negative control. A product Haar change of variables gives a coupling-exponential suppression of a specific smooth coherent tube, conditional on arbitrary remote exterior. The result makes no claim about typical rough fields or about the probability of a gauge-saturated event. It is a precise distinction between a prescribed smooth Cartan background and the unpaid shared neutral exterior.

## Exact periodic compact background and a physical-size descent direction

On a four-dimensional unit torus with N sites per side and a=1/N, let I,J,K be the imaginary quaternion generators. Use B=128π, f=B/N². At plane coordinates i,j modulo N put U_2(i,j)=exp(f i I), U_1(N−1,j)=exp(−fNj I), and set all other U_1 and all U_3,U_4 to one. Thus every positively oriented 12 plaquette is exp(f I), including the corner wrap since N²f=2π·64, and every other face is flat. It is stationary for the exact Wilson action S=Σ_p(1−Re U_p): the two 12 plaquettes incident to each corresponding link contribute opposite first derivatives, since their phases commute in the same Cartan and conjugating that generator does not change it. Flat faces have zero first derivative.

The chromomagnetic negative mode is established prior art, including lattice analyses by [Cea–Cosmai, hep-lat/9610028](https://arxiv.org/pdf/hep-lat/9610028); no novelty claim is made for the instability. To impose originally fixed external links, use a smooth test perturbation with support strictly inside one physical patch. In the symmetric gauge around its center A_1=−By I/2, A_2=Bx I/2, define charged fields in the (J,K) plane with complex structure [I,·]/2. Choose a_1=w, a_2=−i_complex w and a_3=a_4=0, where
```
w = exp(−B r²/2) χ(r) g(x_3,x_4),    r²=x²+y² .
```
Take χ=1 for r≤1/8, supported for r<1/4 with |χ′|≤16. Choose a smooth real g supported in a square of side 3/4 with ∫|∇g|²<40∫g²: a smoothed approximation in H_0¹ to the product of the two lowest sines has quotient tending to 2π²/(3/4)²<40. Place all supports away from the coordinate seams. The covariant derivatives D_1=∂_x−i_complex By and D_2=∂_y+i_complex Bx give D_1 a_2−D_2 a_1=−i_complex e^(−Br²/2)(∂_x−i_complex∂_y)χ g. Also [a_1,a_2]=−2|w|² I. The Hessian of (1/2)∫Σ_(μ<ν)|F_μν|² on this direction is
```
Q = ∫ e^(−Br²) [ g² (|∇χ|² − 4B χ²) + 2χ² |∇g|² ] .
```
The radial derivative integral is ≤256(π/B)e^(−B/64), while the χ² integral is ≥(π/B)(1−e^(−B/64)). Hence Q<0 with finite strict margin. This is a change in a gauge-invariant action, not a gauge-orbit mode. The perturbation is supported at fixed physical size, not on a shrinking lattice box.

On the local patch carry the variation back to the exact Landau gauge through its smooth Cartan gauge transform. Let U^t be the exact ordered lattice edge transport of the smooth perturbed connection there, leaving every link outside the perturbation support unchanged; at t=0 this is exactly the named periodic background. For every changed plaquette the usual path product Taylor calculation gives log U_p^t=a² F_p^t+O_(C² in t)(a³). It follows by Taylor expansion of each oriented edge up to degree two in a (with the product commutator and first derivative differences producing F) and uniformity of derivatives on the fixed smooth compact patch. Thus S(U^t)−S(U^0) converges uniformly with two t derivatives to its continuum difference by a Riemann sum. Since the finite backgrounds are stationary and Q<0, there are t_0,c>0 so that, for all sufficiently fine lattices,
```
S(U^t) − S(U^0) ≤ −c t²   (0<|t|≤t_0).
```
The constants are fixed by the physical patch and the smooth prescribed background; β has not been averaged.

## Native-law consequence without extrapolating smoothness

Fix a nonzero t in that interval. Form T(U)_e=H_e U_e with H_e=U_e^t(U_e^0)^(-1), identity outside the perturbation support. This is an invertible product Haar shift on the affected links, leaves all other raw links unchanged, and has |H_e−1|≤C a |t|. Let E_ε be the **fixed-frame** tube obtained by requiring every link of every potentially affected plaquette to satisfy |U_e−U_e^0|≤ε a and every such plaquette to satisfy |U_p−U_p^0|≤ε a². Include all incident links in the conditions, even if they belong to the given exterior.

Let δ_p(U)=P_p(TU)−P_p(U) using quaternion coordinates. Expand the product difference: each term has at least one shift insertion H^{±1}−1 (for reversed edges use (HU)^(-1)=U^(-1)H^(-1)). Telescoping that difference between U and U^0 also retains one link difference, so
```
|δ_p(U)−δ_p(U^0)| ≤ C ε a² |t|.
```
Smooth compact transport gives |δ_p(U^0)|≤C a²|t|, and the background plaquette chord is O(a²). Using the exact Wilson price h(P)=|P−1|²/2, the difference between the action drops at U and at U^0 per affected plaquette is bounded by C ε a⁴|t|. Sum over O(a^-4) affected faces and choose ε≤c′|t| with sufficiently small c′ independent of a. Then S(TU)−S(U)≤−c″t² on E_ε. Let G be any exterior not containing shifted links. Haar change of variables in each conditional Gibbs law consequently gives
```
P_β(T E_ε | G) ≥ exp(c″ β t²) P_β(E_ε | G),
P_β(E_ε | G) ≤ exp(−c″ β t²).
```
These are actual finite-regulator Wilson inequalities for almost every exterior, including empty tube slices. They do not use an assigned effective transfer energy. The order of limits keeps the fixed physical localization and fixed t, with fine a and the original β.

## Scope and next mechanism

The tube requires both smooth link control in one frame and smooth plaquette control at scale a². It is not the union over internal gauges, nor does it contain generic thermal plaquettes of scale β^-1/2 in lattice units at logarithmic coupling. A normalized stress weight, or an exponentially numerous family of rough perturbations preserving the same outer collective energy, is not constrained by this single Haar injection. The method excludes a specific proposed source of robust smooth coherent trapping, not coherent neutral transmission in the true ambient law or any low-energy spectral measure. The useful next test is whether a covariant descent can be made insensitive to thermal roughness with a source-weighted volume comparison, rather than arguing from the prescribed Hessian alone. Maxwell has no charged commutator term, but this distinction is not a mass-gap criterion.

Independent internal review checked the gauge/charge signs, support, Hessian, and the true conditional probability comparison. [127,385 exact checks](verify-wilson-cartan-flux-tube.mjs) verify seam flux, non-Abelian commutator and mixed quaternion product steps, not Gibbs sampling.
