# A restored Wilson seam has long continuous conditional memory near aligned endpoints

December 3, 2026. The [continuous covariant-gradient estimate](2026-12-03-actual-continuous-seam-covariant-gradient.md) cannot imply uniform angular decorrelation for arbitrary endpoint fields. At aligned endpoints the exact compact Wilson one-step conditional is the three-dimensional O(4) ferromagnet. A sign-even relative observable of two genuine draws has covariance approaching 1/16 uniformly at every transverse separation. We distinguish the extra gauge stabilizer at perfect alignment from a robust nearby generic conditional countercontrol. No positive-probability lower bound uniform in the physical limit is implied.

## Exact conditional rotor law and its infrared bound

Take the fully restored original Wilson action, with x as transfer normal, and set the two transverse endpoint configurations U,V to the identity. The normal crossing variables g_s are unit quaternions, Haar on S³ before action. Each normal plaquette contributes β Re(g_t g_s^*)=β g_t·g_s, so the conditional distribution is exactly
```
dπ(g) ∝ exp[β Σ_(nearest neighbours s,t) g_s·g_t] Π_s dHaar(g_s).
```
The intra-endpoint magnetic factors are constants at these fixed endpoints. The kernel density defines this regular conditional at every input, including exactly aligned fields, even though the aligned point has zero ambient mass. There are no frozen-sign or Gaussian substitutions. Use a compatible even periodic 3D transverse box, at bounded aspect ratios so the ordinary lattice Green sum is uniformly bounded.

By [Fröhlich–Simon–Spencer, Theorem 2.3](https://math.caltech.edu/SimonPapers/65.pdf#page=3) for the homogeneous nearest-neighbour model with normalized spherical law, the vector-spin spectral density has infrared bound C/[β ε(k)] on every nonzero Fourier mode. Here ε(k)=2 Σ_j (1−cos k_j) with constants immaterial. In d=3, normalized nonzero-mode sums of 1/ε(k) are uniformly finite on the stated family (bound by shell counts at distance j/L, whose j² count cancels inverse quadratic). Let C_st=Eπ g_s·g_t and m²=Eπ|mean g|². Its translation-invariant Fourier masses are nonnegative by positive semidefiniteness of this Gram covariance and sum to one because spins have unit length. The total nonzero-mode mass is 1−m²<=C/β. Therefore for **every** pair s,t, not merely on average,
```
C_st >= m²−(1−m²) >= 1−C'/β .
```
In particular 1−Eπ(g_s·g_t)²<=2(1−C_st)<=C''/β. This applies to pairs at fixed physical separations in expanding transverse lattice size, within the conditional model.

## A sign-even relative observable and exact covariance

Draw g,g' independently from this actual same-endpoint conditional and define Q_s=g_s g_s^T−I/4, and Q'_s from the second draw, as real symmetric trace-free matrices. Set
```
Z_s=Tr(Q_s Q'_s)=(g_s·g'_s)²−1/4
    =(Re(g'_s g_s^*))²−1/4.
```
This relative quantity is unchanged by a common endpoint gauge transformation applied to both replicas (the relative quaternion undergoes left-end conjugation) and is even under independent centre sign changes of the replicas. Under the aligned law its mean is zero. Joint O(4) invariance and the irreducibility of the symmetric traceless degree-two representation of real dimension nine make E(Q_s⊗Q_t) scalar on that space. Its trace is E(g_s·g_t)²−1/4. By independence of the two replicas,
```
Cov(Z_s,Z_t)
   = || E(Q_s⊗Q_t) ||_(HS)²
   = [E(g_s·g_t)²−1/4]²/9 .
```
Together with the infrared estimate this forces uniform convergence of the covariance to 1/16 as beta→∞, even for distant s,t. At one site the variance is exactly 1/16, using spherical fourth moment 1/8; this limiting covariance is as large as the on-site variance. It persists despite the availability of small local covariant gradient estimates and is not an artifact of an unbounded or centre-odd probe.

## Gauge stabilizer and positive-measure nearby boundary data

There is an important restriction on the exact aligned witness. Flat endpoint fields have independent constant residual SU(2) left/right endpoint stabilizers in each replica separately; Z is not invariant under applying **different** such global stabilizer transformations to the two draws. Indeed if one fixes one reference orientation in each draw independently using g_s g_root^*, the preceding two-point estimate gives E||g_s g_root^*−I||²<=C/β uniformly. The unnormalized departure of the anchored relative overlaps from their common identity value tends to zero. Thus the order-one perfectly flat witness must not be presented as physical Gauss-singlet memory modulo those independent exceptional stabilizers.

The obstruction is not confined to that measure-zero degeneracy. For general nearby endpoints, the two conditional energies differ pointwise by at most
```
β Σ_(transverse edges e)( ||U_e−I|| + ||V_e−I|| )
```
from the flat rotor energy, by compact product inequalities. If that sum is at most δ, the normalized density ratio is between exp(-2δ) and exp(2δ), and the two-draw law differs in total variation by O(δ), uniformly at fixed small δ. Since Z is bounded, all its covariances change by O(δ). Each finite regulator has a positive-Haar-measure open subset of arbitrarily nearby endpoints whose endpoint stabilizers are only the centre: take two noncommuting loop holonomies on each connected endpoint graph. A rooted gauge stabilizer must commute with each loop holonomy, so it is central in this case. The exact independent-centre invariance already checked for Z then deals with the residual stabilizers. For δ fixed sufficiently small and β large, those generic nearby endpoint fields retain an order-one conditional covariance at all separations. No lower bound on the actual Wilson probability of these shrinking endpoint neighborhoods is claimed.

## Consequence

A uniform-in-boundary angular-mixing assertion for the full compact seam cannot follow merely from small relative gradients or absence of large centre defects. The actual ambient estimate must exploit the law of endpoint twists or an actual signed source weight that prices these exceptional near-alignments. This conditional witness is not the full normalized stress trace, no nonzero ambient coupling to it has been proved, and no decay or mass-gap conclusion follows. The rotor infrared bound and quadratic harmonic identities are standard; the scope here is their exact use in the native conditional seam and the gauge-stabilizer check. Independent internal review checked the conditional model, Fourier normalization, covariance and role of the exceptional endpoints. [678 finite checks](verify-aligned-wilson-seam-neutral-memory.mjs) support the Fourier and moment identities.
