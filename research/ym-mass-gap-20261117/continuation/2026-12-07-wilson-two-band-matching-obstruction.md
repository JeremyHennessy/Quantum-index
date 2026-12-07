# No common higher-order matching rate for two uniform Wilson resonances

December 7 UTC · Track A C/D1. Follow-up to the [cubic uniform action-score resonance](2026-12-07-wilson-cubic-uniform-score-resonance.md). Here **take one genuine magnetic derivative at ε=0 at each fixed β first**, before β→∞. This tests the linear response in magnetic coupling. It is not a second-order assertion along the simultaneous ε=cβ⁻³ path.

## Exact infinitesimal matching formula

On the same three-face open compact Wilson ladder use T(ε)=exp(εV/4)K exp(εV/4), with K the full temporal Wilson product. Let p≠q be positive exact eigenvalues of K, with P_p,P_q their complete projections, and V_pq=P_p V P_q. Consider the true single-insertion coupling score (s ε∂_ε+t β∂_β)T normalized with T^−1/2 on both sides. Take its matrix block between the two actual T eigenvalue groups evolving from p and q; transport each group to K by the direct rotation. Its value at ε=0 vanishes, and the linear coefficient in ε is
```
C_pq = (p+q)/(4√(pq)) · V_pq · (s−t R_pq),
R_pq = β∂_β log |(q−p)/(q+p)|
     = β∂_β log |tanh((log q−log p)/2)|.
```
This identity for the specified matrix coefficient only requires log temporal derivatives of p and q in the chosen original spin-network labels. If at isolated β a kinetic accidental degeneracy joins label types with unequal β derivatives, take the corresponding entry in their common kinetic-diagonal basis; the same formula holds in that entry. Indeed the zeroth score is kinetic diagonal, and the first group-rotation entry from q to p is `(p+q)V_pq/[4(q−p)]`. The bare derivative of that off-block insertion is `(s+t β∂_β)[(p+q)V_pq/4]`; rotation adds `tβ(p'−q')(p+q)V_pq/[4(q−p)]`. These combine to the stated factor after normalization. This calculation never resolves a degeneracy inside one group using arbitrary eigenvector derivatives. Changes of the outer normalized roots are block-diagonal in the group decomposition and multiply a cross block that vanishes at zero. Vacuum scalar shifts are diagonal and irrelevant.

## Two genuine magnetic transitions and their distinct rates

Use the two spin networks A,B from the previous result, and a second pair formed by adding 2 to every spatial edge label of A and of B (not to missing exterior edges). All interior triangle and parity conditions persist; endpoint valence-two equalities persist. The middle plaquette gives the only possible nonzero magnetic transition in each case. In the lifted case its local touched inputs are (2,4,4) at the top and (4,4,4) below, with horizontal raised and rung lowered. In the spinor invariant `[xy]^α[yz]^b[zx]^γ`, b equals 3 or 2 respectively, so x·∂_y produces the single nonzero term proportional to b. The same multiplicity-one argument as before proves both matrix elements nonzero.

Only the local four labels affect log q−log p. For the first pair the old labels (0,2,2,2) change to (1,3,1,1). For the lifted pair they are (2,4,4,4) and (3,5,3,3). Using the fixed-order [Bessel expansion](https://dlmf.nist.gov/10.40) through order five (and differentiating by the same Bessel recurrence),
```
∆₀ = (5/2) β⁻³ [1 + 3/β − (15/8)/β² + O(β⁻³)]
∆₂ = (9/2) β⁻³ [1 + 3/β − (183/8)/β² + O(β⁻³)] .
```
For reproducibility the kth unlogged expansion coefficient multiplied by 8^k k! at Bessel index ν is A_k=(-1)^k ∏_(j=1)^k(4ν²−(2j−1)²). With the same scaling the log coefficient is L_k=A_k−Σ_(j<k) binom(k−1,j−1)L_j A_(k−j), from differentiating the formal log. Subtracting the common ν=1 terms does not affect differences across pairs.

Replacing ∆/2 by tanh(∆/2) alters the log derivative only at O(β⁻⁶). Each pair demands its own rate s/t:
```
R₀ = −3 − 3/β + (51/4)/β² + O(β⁻³),
R₂ = −3 − 3/β + (219/4)/β² + O(β⁻³).
```
For any scalar s(β), and any fixed nonzero t, `max |s−tR_i| ≥ (|t|/2)|R₂−R₀| = (21+O(β⁻¹))|t|β⁻²`. The two finite nonzero magnetic matrix elements and positive relative pair factors at original N=β convert this to a nonzero lower bound of order β⁻² for at least one **linear score coefficient** after optimizing the common rate, hence order β⁻⁴ for its squared coefficient. The partition bound is the same full fixed-volume Wilson link bound as before; raised colors increase the finite excited energy but cannot make the limiting thermal factor zero. Both actual kinetic detunings are of order β⁻² on physical time step a=β⁻¹.

Thus the exact leading match s=−3t, even after universal order-β⁻¹ correction, cannot be universally improved through order β⁻² within this infinitesimal model. A separately controlled nonlinear magnetic correction could alter a simultaneous-limit rate and has not been bounded here. No inference to the native full stress trace, interacting isotropic continuum or a gap. After two compact rate studies, pivot to a native source identity rather than calculating more orders of this benchmark.

The [separate fixture](verify-wilson-two-band-matching-obstruction.mjs) returned 2,926 exact coefficient and vertex checks, including the two displayed coefficient sets and additional even lifts. The range extrapolation is not needed for the two-pair result.
