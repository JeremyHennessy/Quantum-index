# A truly gapped nonabelian zero-mode model still has a divergent scaled stress moment

December 21 UTC · Track A C/D1 · Exact source-weighted negative control on a classical leading small-box Hamiltonian, not a claim about the low-band overlap of full compact Wilson Yang–Mills.

## Model and the control supplied by prior work

[Lüscher, Nuclear Physics B 219, 233–261 (1983), §§4–5 and Appendix C](https://infomall.org/sites/dsc/jpac/QCDRef/1980s/SOME%20ANALYTIC%20RESULTS%20CONCERNING%20THE%20MASS%20SPECTRUM%20OF%20YANG-MILLS%20GAUGE%20THEORIES%20ON%20A%20TORUS%20-%20Luscher%20-%201983.pdf#page=13) establishes the constant-mode Hamiltonian and quantum confinement along its commuting valleys. [Van Baal and Koller, Ann. Phys. 174, 299–340 (1987), p. 314](https://www.ilorentz.org/research/vanbaal/DECEASED/HOME/JOUR/APNY174_299.pdf#page=16) distinguish this leading Hamiltonian from the one-loop effective potential and boundary effects. The model, g^(2/3) energy scale and compactness are prior. We test the *unchanged signed electric-minus-magnetic operator within this model*, not its substitution for the full lattice source.

Let x=(x_1,x_2,x_3)∈(R³)^3, K=−Δ_x, V(x)=Σ_(i<j)|x_i×x_j|², H(a,b)=a K+bV, a,b>0. Physical vectors are invariant under simultaneous color SO(3), and the scalar below is also invariant under spatial O(3) on the three carrier positions. Write Ω for the normalized ground state and G=H−E₀. Take r²=Σ|x_i|², D=x·∇+9/2, and the source S=aK−bV. Center by the exact vacuum Ψ=(S−⟨S⟩)Ω, with no change to higher energies.

At a=b=1, for each ordered pair i≠j, fixing x_i gives a two-dimensional oscillator in the transverse components of x_j, so −Δ_j+|x_i×x_j|²≥2|x_i|. Summing the six inequalities yields H≥2Σ_i|x_i|. Together with H≥−Δ, compactness follows by local Rellich compactness and the uniform form tail bound. This retains the full transverse oscillator zero-point energies; it does not set them to zero on the classical valley. Positivity improvement gives a unique, strictly positive ground state, hence it is color and spatial invariant. The physical gap at each fixed a,b is positive by discreteness and simplicity. The weighted regularity used below follows from Lüscher’s localized eigenfunction estimates. Directly, the identity q(fΩ)−E₀||fΩ||²=a∫|∇f|²Ω² and the linear confining form bound first give polynomial moments by induction with smoothly truncated (1+r²)^(j/2). The E₀ term is absorbed outside a fixed ball and the gradient weight has lower order. The same identity then gives all needed weighted first derivatives; the ground equation and commutators give the second derivatives in the operator domains used here. Smooth compact cutoffs justify the integrations and their limits.

## Two commutators fix the whole scalar overlap, not just its mean

On smooth compactly supported functions, [H,r²]=−4aD and [H,D]=2aK−4bV, so S=H/3+[H,D]/3. The centered vacuum source is consequently
```
Ψ = (1/3) G DΩ = −(1/(12a)) G² F,    F=(r²−⟨r²⟩)Ω.
```
The stationary energy only removes the vacuum. The full identity shows that this scalar is not dark: F is a nonzero gauge-invariant spatial scalar because Ω is strictly positive and r² is nonconstant. Since G is strictly positive on Ω^⊥, Ψ≠0. With the positive-energy spectral measures μ_Ψ and μ_F of G,
```
 μ_Ψ(dω)=ω⁴ μ_F(dω)/(144 a²), 
 ∫_(0,∞) ω^−5 μ_Ψ(dω) = ⟨F,G^−1 F⟩/(144a²)>0.
```
The latter is finite at fixed a,b, with a direct positive lower bound by Cauchy–Schwarz:
```
 ⟨F,G^−1 F⟩ ≥ ||F||⁴ / ⟨F,G F⟩ = Var_Ω(r²)^2 /(4a⟨r²⟩).
```
This uses the ground-state Dirichlet identity and ∇r²=2x, not a guessed creation operator or eigenstate. In particular two explicit powers of frequency in the amplitude pay four inverse powers in the squared measure, but the last inverse first remains nonzero.

## Vanishing ordinary weight, growing inverse weight under the same normalization

The unitary dilation x=(a/b)^(1/6)y takes H(a,b) and S(a,b) to e H(1,1) and e S(1,1) respectively, e=a^(2/3)b^(1/3). It preserves both symmetry projections. Thus a fixed positive dimensionless interval [d,D] carries strictly positive weight for the centered scalar (one may enclose any nonzero scalar excitation), and under H(a,b) its physical interval is [ed,eD] with weight exactly e² times that original interval’s weight.

For the leading small-box coefficients a=c_a g²/L, b=c_b/(g²L), take the explicitly stated volume-normalized homogeneous source L^−3/2 S. A further real calibration factor Z, if desired, multiplies its measure by Z²; none is assumed for real Wilson. The full inverse-fifth moment is exactly C_* Z²/g² for C_*>0 independent of g,L. Indeed e³=c_a² c_b g²/L³, cancelling the squared volume normalization. As e→0, restricting to (0,1] retains an asymptotically unit fraction of this moment by monotone convergence on the fixed unit model. One fixed dimensionless shell already gives ≥c Z²/g² as soon as eD≤1. For comparison the ordinary total mass is O(Z² g^(4/3)/L⁵), which vanishes at fixed L as g→0 for bounded Z. A positive reduced gap at any fixed g, exact stationarity, or a vanishing ordinary source norm thus cannot justify a claim of a uniform inverse moment for the same normalized signal. A genuine extra calibration with Z=O(g) could change the conclusion; Z=o(g) would suppress this contribution, and neither replacement is justified by the commutator alone.

The [independent symbolic fixture](verify-quartic-neutral-stress-scaling-2026-12-21.mjs) checks all three commutator identities on 220 Gaussian-polynomial vectors through degree three, 660 exact assertions. It is neither an eigensolver nor external review. The unchanged full Wilson source has not been shown to project to this leading quantum-mechanical source with any fixed calibration under logarithmic refinement; nonconstant modes, original finite period, exterior correlations and volume limits remain unpaid. This controlled non-Gaussian example complements Maxwell and the hidden-state controls; it does not imply continuum gaplessness or a positive mass gap in four dimensions. To apply a valley reduction to the original source, prove a **relative source-weighted projection estimate** at the physical scale or an interacting cancellation that survives this example, not simply spectral confinement or a positive reduced gap.
