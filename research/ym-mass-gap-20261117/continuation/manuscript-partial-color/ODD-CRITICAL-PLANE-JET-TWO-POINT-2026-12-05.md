# A complementary-indicator test closes the odd critical plane-jet progression beyond n=11

December 5, 2026 UTC · Track B · base bef136d5229e94a2b1a933c40e77fa67f5229366.

For \(n=32L+11,\ L\ge1\), let \(K=\lfloor n/4\rfloor\), \(r=6L+2\) and \(m=2L+1\). In the [critical residue setting](CRITICAL-PLANE-JET-RESIDUES-2026-12-05.md) the mixed sum U comprises the actual 15 pair and 10 complementary triple cut ranges. We prove \(U\cap E^rR_m=0\). Thus all positive grades at exact even critical depth are now covered except \(n=11\). This does not compute the full mixed rank.

## A test in the unresolved irreducible component

Use the same anchored five-variable circular space \(J=B\ominus B_<\) and \(Q=P^{(\alpha)}_{(m,m)}\), \(\alpha=2/r\), in monic normalization. The [even critical proof](UNIFORM-CRITICAL-MIXED-PLANE-JET-KERNEL-2026-12-05.md) establishes that \(Q,D_iQ\in J\) for Euler \(D_i=z_i\partial_i\), and that all the circular Cherednik operators there preserve J. Average their relabelings with the marked index sent to i, subtract the averaged additive scalar, and obtain
\[
 A_i=\alpha D_i+\sum_{j\ne i}h_{ij}(1-s_{ij}),\qquad
 h_{ij}=\frac{z_i+z_j}{2(z_i-z_j)} .
\]
For each j the two numerators in the original ordered Cherednik terms occur equally often. Relabeling is unitary for the circular form, so all averages preserve J. The classical operator normalization is [Baker–Forrester, (1.2), (1.5)](https://arxiv.org/pdf/q-alg/9612003#page=2); the finite circular weight and Jack stability use the same normalizations as previously.

For a symmetric array \(C_{ij},\,i<j\), with all row sums zero, define the equivariant map
\[
 F_C=\tfrac12\sum_{i<j}C_{ij}(A_iD_j+A_jD_i)Q
    =\sum_{i<j} C_{ij}\,[\alpha D_iD_j+h_{ij}(D_j-D_i)]Q\in J .
\]
Only the i,j transposition can change \(D_jQ\) in \(A_i\), because Q is symmetric, and \(h_{ji}=-h_{ij}\). The corner isomorphism identifies J with the pair permutation module; its unresolved five-dimensional irreducible is the unique copy of the row-sum-zero representation. Hence any nonzero evaluation proving this equivariant map nonzero places \(F_C\) in precisely that component. The actual invisible residual must lie in this component by the prior node argument, and its anchored chart polynomials are translation invariant of even degree \(2m\).

## Evaluate two complementary indicators

Set \(A=\{1,2\}\), \(B=\{3,4,5\}\) and use \(C_{12}=3\), \(C_{ij}=1\) inside B, and \(C_{ij}=-1\) across. Row sums vanish. Write \(1_S\) for the indicator vector and \(Q_k=Q(1_S)\) when \(|S|=k\). For the symmetric exponent distribution weighted by the nonnegative monic Jack coefficients surviving specialization to S, put \(X=\mathbb E\gamma_i^2\), \(Y=\mathbb E\gamma_i\gamma_j\) for distinct active indices. For an active pair the summand divided by \(Q_k\) is \((\alpha+1)Y-X\). Indeed the paired monomials related by \(s_{ij}\) make the divided-difference contribution at \(z_i=z_j=1\) equal to \(-\mathbb E(\gamma_i-\gamma_j)^2/2=Y-X\). Across an active and inactive index it is \(-m/k\) because the only active Euler derivative has mean \(2m/k\). Terms with both indices inactive vanish, by positive degree in their two-variable specialization for all nonzero divided-difference terms. The pair coefficient totals inside either S and across it are 3 and \(-6\) respectively, hence
\[
 F_C(1_S)=3Q_k[(\alpha+1)Y-X+2m/k],\qquad S=A,B .
\]
When \(k=2\), dominance leaves just \((m,m)\), so \(Q_2=1\), \(X=Y=m^2\), and \(F_C(1_A)=3m(\alpha m+1)>0\).

In three variables use the specialized Jack, with operator
\[
 \mathcal H=\alpha\sum_iD_i^2+
   \sum_{i<j}\frac{z_i+z_j}{z_i-z_j}(D_i-D_j).
\]
This is twice [Stanley’s operator (11)](https://math.mit.edu/~rstan/pubs/pubfiles/73.pdf) plus \((\alpha-k+1)\sum_iD_i\); at \((m,m,0)\) its eigenvalue is \(2\alpha m^2+2m\). Evaluating the operator at the all-ones vector using the same divided difference, and using total exponent \(2m\), gives
\[
 3\alpha X+6(X-Y)=2\alpha m^2+2m,\qquad 3X+6Y=4m^2.
\]
Solve for the combination needed above to get \(F_C(1_B)=Q_3 m(\alpha m+1)\). [Stanley’s evaluation and hook normalization, Theorems 5.4 and 5.6](https://math.mit.edu/~rstan/pubs/pubfiles/73.pdf#page=19) give, after cancellation between the two equal rows,
\[
 Q_3=\prod_{a=0}^{m-1}\frac{3+\alpha a}{1+\alpha a}.
\]
The a=0 factor is 3 and every remaining factor is strictly greater than 1. Thus \(F_C(1_B)\ne F_C(1_A)\) for \(m\ge2\). By contrast every translation-invariant homogeneous polynomial of even degree satisfies equality: \(1_B=\mathbf1-1_A\), and a simultaneous shift by \(-1\) followed by global sign leaves its value unchanged. The translation-invariant subspace is \(S_5\)-stable, so its intersection with the single remaining irreducible is either zero or that whole irreducible. Our explicit \(F_C\) rules out the latter. This proves the claim for \(m=2L+1\ge3\).

For \(m=1\) the factor really is 3 and the tests agree. The result does not decide whether the smallest grade n=11 has an actual residual; that needs a different finite argument, not an extrapolation from \(L\ge1\). It also says nothing for other jet depths or for the actual mixed-cut span rank.

## Verification and priority

A separate internal reviewer checked the operator averaging, normalization, specializations and representation argument. The [fixture](verify-odd-critical-plane-jet-two-point.mjs) independently constructs the three-variable monic Jacks by triangular Laplace–Beltrami action: 96 exact modular checks in two finite fields, including eight smallest-case equalities. It corroborates the proof, not external review. The ingredient theory is classical; scientific priority of this connection remains unresolved, the frozen manuscript stays intact, readiness B, and no physical energy or mass-gap conclusion follows.
