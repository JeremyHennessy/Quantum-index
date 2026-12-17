# Paper II B.2: a linear moving-degree annihilator by seven evaluation directions

December 17, 2026 UTC · Track B. For the [same central correction](PAPER-II-B2-EFFECTIVE-CENTRAL-ANNIHILATOR-2026-12-17.md) in the balanced family 2≤m≤n, improve the effective global irrelevance-ideal annihilator from J^[2n(10n+1)] to **J^(14n−1)**. This bounds scheme thickness of that module element, not rank or D-torsion globally.

Let J=∏_{i=1}^6 (x_i,y_i), k=2n, and F an invariant of balanced degree n in the literal central image. From the established denominator clearance and simultaneous determinant-one shear, every `(∏_i (x_i+t y_i))^k` annihilates [F] in R/I_10 for t∈K. Choose exactly seven distinct t_j. For column i put l_ij=x_i+t_j y_i. The annihilator contains
    I=( ∏_i l_ij^k : j=1,…,7).
In each separate binary polynomial ring take A_i=( f_ij : j=1,…,7 ), f_ij=∏_{s≠j} l_is^k. Then ∏_i A_i⊂I: in any product of six generators, a generator from each column omits just one index, so one of the seven indices is omitted nowhere. Its associated ∏_i l_ij^k divides that product.

The pairwise coprime binary linear forms give a direct exact resolution. If Σ_j g_j f_ij=0, reduction modulo l_ij^k for any fixed j forces l_ij^k | g_j, since f_ij is coprime to l_ij. Write g_j=l_ij^k b_j. Then the relation is precisely Σ b_j=0, so the syzygies are six free differences of degree 7k. The graded resolution of the binary quotient is
    0→K[x_i,y_i](−7k)^6→K[x_i,y_i](−6k)^7→K[x_i,y_i]→K[x_i,y_i]/A_i→0.
Thus its Hilbert series is (1−7z^(6k)+6z^(7k))/(1−z)^2 and the quotient vanishes from degree 7k−1 onward (and has dimension 6 at degree 7k−2). In particular (x_i,y_i)^(7k−1)⊂A_i. Multiply over i to prove J^(7k−1)⊂∏_i A_i⊂I, giving the claimed bound with k=2n. No optimality claim for J itself follows from the sharp one-column binary cutoff. The argument is unchanged for the previous allowed asymmetric spoke powers bounded by m because it starts from their already valid denominator clearance.

The products-omitting-one and their adjacent relations are standard codimension-two star-style algebra (see [Geramita–Harbourne–Migliore, Star configurations in projective space, §2](https://arxiv.org/abs/1203.5685) for the geometric star setting). Here the one-column homogeneous ring is binary, with powers and an irrelevant-supported quotient, so the resolution used above is proved directly instead of importing geometric hypotheses. The graph-specific inference is the simultaneous evaluation cover and its linear bound for the original six-slot central-image module. This neither establishes novelty for classical ingredients nor evaluates the moving invariant rank. Frozen text, research-only status and readiness B are unchanged.

[Fixture](../verify-wilson-matched-neutral-star-2026-12-17.mjs) checks binary Hilbert coefficients and the seven-choice avoidance combinatorics.
