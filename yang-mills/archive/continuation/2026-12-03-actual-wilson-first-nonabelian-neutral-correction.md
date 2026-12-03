# First non-Abelian correction of the actual fixed-box neutral Wilson transfer

December 3, 2026. For the [full fixed-box compact Wilson transfer](2026-12-03-actual-open-two-cube-neutral-gluing.md), a nonzero cubic kernel perturbation exists, but it cannot shift the vacuum or first physical singlet band at order beta^(-1/2). At order beta^(-1) the part mediated by odd cubic/quintic singlets is positive semidefinite before vacuum normalization and is a finite oscillator calculation. Neither the full correction's sign nor a physical-scale uniform estimate follows.

## Explicit nonlinear transfer coefficients

Put t=beta^(-1/2), use the rooted and cotree principal-log spaces from the exact compact proof, and regard log charts as signed with t positive or negative only for the expansion. Let a face word have ordered imaginary quaternions v_1,...,v_k (including negative orientations). Define homogeneous polynomials L_d(v) as the coefficient of t^d in 1-Re prod_j exp(t v_j), with no factorial outside this coefficient. Then
```
L_2 = |Σ_j v_j|²/2,
L_3 = Σ_(i<j<k) (v_i×v_j)·v_k,
L_4 = -Re Σ_(d_1+...+d_k=4) prod_j v_j^(d_j)/d_j! .
```
These follow by multiplication of the quaternion Taylor series, whose second powers are scalar and whose ordered triple's real part is minus the oriented triple product. They are the **full word** coefficients, not assumed to be Casimir functions or a commuting Lie-algebra action.

Define S_d by summing actual temporal word L_d and the two end-spatial sums with factor 1/2, with all roots and orientations carried from the original transfer. In its β-normalization the exact exponent is -(S_2 + t S_3 + t² S_4 + ...). The chart factor uses sqrt Haar at x,y and full Haar at rooted gauges g; its quadratic contribution is -t² J_2, where
```
J_2 = (|x|²+|y|²)/6 + |g|²/3 .
```
Indeed the Haar density relative to its value at identity is (sin(t|u|)/(t|u|))². After the normalized rooted Gaussian integral from S_2, write E_g for that Gaussian with covariance independent of x,y and mean linear in x-y. The **rescaled actual transfer**, extended by zero in the log embedding as before, satisfies
```
K_t=K_0+t K_1+t² K_2+o(t²)         in Hilbert–Schmidt norm,
K_1(x,y)/K_0(x,y) = E_g[-S_3],
K_2(x,y)/K_0(x,y) = E_g[S_3²/2−S_4−J_2] .
```
To justify the norm estimate, cut each of x,y,g at R(t)=C sqrt(log(1/|t|)) using the fixed-box Gaussian bounds on spatial and rooted tree action. The neglected exact kernel and coefficient tails in HS, with their polynomial factors, are o(t²) for C large enough depending on this box. On the retained region uniform finite-word Taylor remainders and exponent multiplication are bounded by O(|t|³ (1+R)^k) against the quadratic Gaussian envelope for a finite fixed k. The prefactor is o(t²); integrate first over g and then square-integrate endpoints. This proves an actual norm expansion, not simply a stationary phase formula at one configuration. The coefficients are self-adjoint on the exact residual invariant subspace, by exact symmetry and coefficient uniqueness.

The first kernel coefficient is not a formal nuisance: on the unit-cube chart in the [explicit six-face calculation](2026-12-02-actual-cube-thermal-gauss-magnetic-sign-cycle.md), choose three distinct cotree logs on the unique face with four cotree edges as three orthogonal pure quaternion axes and set all other cotree logs to zero. Every other face has at most two nonzero cotree logs. The spatial cubic sum is then one triple product of absolute value one. On the diagonal x=y the rooted Gaussian has zero mean and independent identical color covariances. The temporal cubic mean vanishes: terms odd in g vanish; terms with one fixed color vector and two g's contract a fully antisymmetric tensor against a scalar color covariance and vanish. No purely endpoint triple is present. Thus K_1(x,x)/K_0(x,x) is this nonzero spatial cubic up to sign. By continuity the operator kernel is nonzero. It is simultaneously rotation-invariant in both endpoint color coordinate lists under common rotations; the spectral comparison below does not require that the nonzero value persist under a separate endpoint gauge average. The signs do not supply a positive Markov transition on electric labels.

## Effective correction on the actual invariant first band

The simultaneous log inversion operator J has J K_0 J=K_0, J K_1 J=-K_1, J K_2 J=K_2, from exact parity or the displayed polynomials. Isolate either the vacuum or the first physical singlet cluster of the limiting compact Gaussian on the SO(3)-invariant space; both lie in even parity. Denote its projection by P, eigenvalue by λ and complement by Q=1-P. Since P K_1 P=0, the eigenvalues in this cluster have the expansion λ+t² eigenvalues of E_P+o(t²), where
```
E_P= P K_2 P + P K_1 Q (λ−Q K_0 Q)^(-1) Q K_1 P .
```
The identity follows directly from the compressed eigenvalue equation: solve the Q component at resolvent (λ−QK_0Q)^(-1), substitute into the P component, and use the uniform norm expansion and the nonzero fixed spectral separation. This standard degenerate perturbation step is not itself new; see [Kato, Ch. II §2.2, Eq. (2.20)](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf#page=101). If λ_0 is vacuum top and c_0 its scalar correction, then the normalized first ratios change at order t² by eig(E_P)/λ_0−(λ/λ_0)c_0/λ_0. State energies require the separate logarithm. No sign conclusion survives merely from positivity of part of E_P.

For the glued box only two zeta=3 modes have the largest one-quantum ratio r_3. A multidegree block involving at most two spatial vector labels cannot contain an odd simultaneous SO(3) scalar: the configuration of those two vectors can always be sent to their simultaneous negatives by a proper rotation, which leaves the scalar unchanged. Each multidegree oscillator block is itself rotation-stable. Thus an odd singlet involves at least three distinct labels (and degree at least three). Consequently the largest odd invariant eigenratio is r_3² r_4, attained by the determinant of the two soft vectors and a zeta=4 vector. All higher-degree odd scalar modes have an extra oscillator factor less than one. With λ=λ_0 r_3², the reduced resolvent on the odd subspace is positive and bounded by 1/[λ(1−r_4)]. Thus the cubic feedback block is PSD and its norm at most ||K_1 P||²/[λ(1−r_4)]. On the one-cube benchmark the analogous odd maximum is r_4³. The direct K_2 block and vacuum subtraction remain unpaid for any sign.

Finally K_1/K_0 is a polynomial of total endpoint degree at most three, and K_2/K_0 at most six. Their action on a ground Gaussian times a polynomial of degree d yields the ground Gaussian times a polynomial of degree at most d+3 or d+6, respectively, by completing the Mehler integral. K_1 P can therefore visit only odd degrees 3 and 5 on the first physical band and only degree 3 from the vacuum (degree one invariant is absent). The reduced resolvent on those images is a finite diagonal division by known oscillator eigenvalue gaps. Thus the entire correction is a finite Wick/Hermite expression for the actual nonlinear Wilson family rather than an unbounded spectral inverse at this fixed box.

## Decision and limits

This identifies the first order at which the non-Abelian interaction can change the low neutral transfer, and why linearized magnetic dynamics cannot justify that shift. The next calculation is the actual K_2 block and cubic feedback together, or an estimate of their behaviour under interacting boundary influence. Fixed-box control uses box-dependent Gaussian domination. It does not bound the centre law on physical boxes, the complete normalized native trace, the missing inverse moment, or a mass threshold. Maxwell lacks the cubic Wilson interaction, but the nonzero K_1 coefficient alone does not distinguish the physical infrared mechanism. Internal independent verification checked the norm Taylor order, parity, odd singlet denominator, and scope. [4,272 finite checks](verify-wilson-nonlinear-transfer-expansion.mjs) exercise quaternion coefficients and odd oscillator denominators; they do not certify a gap.
