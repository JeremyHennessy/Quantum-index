# Why the spin-3 six-leg singlet has exactly five mixed zero-cut relations

December 10 UTC · Track B · additive analysis, base 041e1b05e4f27cc4ff38afde264ee63171cde964.

The [previous full-cut result](FULL-CUT-GROWING-LOW-COLOR-RANK-2026-12-10.md) certified by exact elimination that at integer highest weight \(n=6\) and cutoff \(K=0\), ten triple singlets add just five directions to the full pair span. This note gives a closed analytic proof of that exception, identifies the lost \(S_6\) type, and computes the exact part of an individual triple witness outside the **whole** pair span. It also proves the corresponding no-overlap assertion for all \(n\equiv2\pmod4,\ n\ge10\) without finite matrix enumeration. This is representation theory, not a statement about excitation energies.

## 1. The pair modes: an exact central-element Gram comparison

Let \(V=V_n\) over \(\mathbb C\), \(n\) even, with its \(d=n+1\)-dimensional real orthogonal form and invariant normalized metric cup. Work in \(H=(V^{\otimes6})^{SU(2)}\), with its positive inner product; the real results complexify. The zero pair range for slots \(e=\{i,j\}\) consists of that cup times the invariant four-slot space. The latter has dimension \(d\) by Clebsch–Gordan, and its three metric matchings are independent when \(d\ge2\) (two distinct indices suffice to isolate a pairing). Its orthogonal complement \(U\) has dimension \(d-3\) and is annihilated by **every** pair contraction: each such output is a two-carrier invariant, a multiple of the metric, whose coefficient was excluded by the corresponding four-slot matching. The three matching lines are understood only for \(d\ge3\) in this argument.

In six slots the fifteen pure metric matchings are independent for \(d\ge3\): for one matching give its three distinct pairs three distinct basis labels and evaluate that tensor entry. All other matchings have a cross-label pair. Every one-cup insertion of \(U\) is orthogonal to every pure matching, since contracting a matching on its inserted pair leaves a scalar multiple of a four-slot matching even if the two slots were not matched to each other.

Let \(F_e:U_e\to H\) insert the normalized cup, with \(U_e\) the transported four-slot harmonic invariants. The scalar product of two different insertions is zero for disjoint pairs, by harmonicity. For pairs sharing one slot the contraction equals \(d^{-1}\) times the unique transposition swapping the two nonshared slots, acting on the residual four-slot tensor. This follows by the one shared-index sum of two symmetric metric cups; the other three spectator indices are unchanged. Put \(C_6=\sum_{i<j}(ij)\), and \(C_4\) the transported sum of transpositions acting within the complement of the chosen pair on each summand. In the induced space \(\bigoplus_e U_e\) the Gram of the synthesis map \(\sum_eF_e\) is therefore exactly
\[
 \mathcal G=I+d^{-1}(C_6-I-C_4).
\]
In fact the transposition on the chosen pair gives \(I\), the six complementary ones give \(C_4\), and the eight remaining ones are exactly the shared-slot transitions.

For a copy of a four-slot type \(\mu\vdash4\) the central scalars are the contents \(c(\mu)=\sum_{(i,j)\in\mu}(j-i)\) and \(c(\lambda)\) on an induced type \(\lambda\vdash6\). The admissible \(\lambda/\mu\) are horizontal two-strips by [ordinary Pieri induction](https://public.websites.umich.edu/~asnowden/papers/expos-092412.pdf#page=10), displayed (2.10.1). The least two-content sums for \(\mu=(4),(31),(22),(211),(1111)\) are respectively \(-1,-2,-3,-3,-3\) (enumerated by adding two boxes in distinct columns; the last case can add a new first-column box in row five and a second-column box in row one). Hence the Gram is at least \((1-4/d)I\). For even \(n\ge4\) it is strictly positive, proving analytically that the pair span is the orthogonal sum of the 15-dimensional matching span and the direct one-cup harmonic sum of dimension \(15(d-3)\). Thus its dimension is \(15n-15\). Classical ingredients are the [orthogonal Brauer contraction calculus](https://arxiv.org/abs/1207.5889), Pieri and the [Jucys–Murphy content action](https://doi.org/10.1112/jlms.70710), not a new theorem about those objects.

## 2. What the triple module can lose

Assume \(n\equiv2\pmod4\), \(d\ge7\). The unique invariant unit real three-carrier tensor \(t\) is alternating. Indeed the intermediate channel of the first two factors must be \(V_n\), and the exchange sign there is \((-1)^{n/2}=-1\); uniqueness and permutation symmetry give alternation in every pair of slots. A fixed split vector is \(X=t\otimes t\) in the normalized exterior tensor convention. Consider the ten oriented signs of the unordered \(3|3\) split vectors. The orbit module before synthesis is induced from the character that is alternating on both inner \(S_3\)'s and positive on swapping the halves. It is the sign twist of the \((-1)\)-complement eigenspace of the ordinary permutation module on three-subsets. The ordinary module is the multiplicity-free sum \((6),(5,1),(4,2),(3,3)\) by Pieri; complement acts as \((-1)^j\) on \((6-j,j)\). For the latter sign fact, representatives in the inclusion image from \(j\)-subsets can be chosen as the product of \(j\) differences of membership indicators of disjoint ordered pairs. They are orthogonal to the \((j-1)\)-subset inclusion image by cancellation over at least one pair, and they are nonzero. Complement negates each difference. Thus the signed triple types are
\[
 \mathcal T\simeq [2,1,1,1,1]\oplus[2,2,2], \qquad \dim=5+5.
\]
Here the notation denotes Specht types, and the sign-twist conjugates partitions.

These two types really occur as independent vectors. In the abstract signed split basis the Gram has unit diagonal. For two different unordered splits there is a unique cross transposition of the representative partition sending it to the other. Its matrix element on the actual split state is \(1/d\), since exchanging one slot across two identical copies computes the trace of the square of the one-slot density matrix, which is \(I/d\). Relative signs are exactly those of the transposition action on the signed basis. The six transpositions inside one of the halves each act as \(-1\). Therefore the Gram equals \(I+(C_6+6I)/d\). The two content scalars are \(-9,-3\), and the two Gram scalars are \(1-3/d,1+3/d\). Both are positive. For a single unit split vector \(X\), the squared norms of its projections to these two types are
\[
 \tfrac12(1-3/d),\quad \tfrac12(1+3/d).
\]
Each diagonal entry of either abstract isotype projection is \(5/10\) by transitivity; synthesis scales it by its Gram eigenvalue.

## 3. Exact perpendicular weight by double exterior contraction

Write \(P\) for the full pair span, and \(\mathcal A\) for the product of the two alternating projections of the chosen split. The orthogonal projection onto \(P\) commutes with \(\mathcal A\), since \(P\) is an \(S_6\)-submodule. Internal metric cups are killed by \(\mathcal A\). Across the split every metric cup, followed by \(\mathcal A\), is up to a nonzero scalar and the slot signs
\[
 L Y=\sum_{i=1}^d(e_i\wedge\otimes e_i\wedge)Y,\qquad
 Y\in(\Lambda^2V\otimes\Lambda^2V)^{SU(2)} .
\]
Conversely every such \(Y\) is realized by a crossing cup on two fixed slots with the other four arranged in \(Y\). Hence \(\mathcal A P\) is exactly the invariant image of \(L\), not just a containing space. On double alternating tensors its adjoint is \(\Lambda=\sum_i(\iota_{e_i}\otimes\iota_{e_i})\). The adjoint and primitive decomposition are the established double-form formulas of [Labbi, Theorem 3.1 and Corollary 3.6](https://arxiv.org/pdf/math/0404081#page=7). In particular, actual pair removal for this chosen \(X\) equals the orthogonal primitive projection to \(\ker\Lambda\).

On bidegree \((p,q)\), the exterior anticommutation identities give \([\Lambda,L]=(d-p-q)I\). Applying them three times at bidegree \((3,3)\) gives the exact orthogonal projection
\[
 \Pi_{\rm prim}X = X-\frac{L\Lambda X}{d-4}
 +\frac{L^2\Lambda^2 X}{2(d-4)(d-3)}
 -\frac{L^3\Lambda^3 X}{6(d-4)(d-3)(d-2)} .
\]
For clarity, commuting \(\Lambda\) through \(L^j\) on \(\Lambda^jX\) gives the coefficient \(j(d-6+j+1)\), and consecutive terms cancel. The difference from \(X\) lies in \(\operatorname{im}L\), proving it is the orthogonal projection. Irreducibility gives \(\langle\iota_i t,\iota_j t\rangle=(3/d)\delta_{ij}\), because its trace is \(3\). Thus \(\|\Lambda X\|^2=9/d\). Likewise \(\Lambda^2X\) is the invariant two-carrier scalar with trace six, giving \(\|\Lambda^2X\|^2=36/d\), while \(\Lambda^3X=6\). Taking the inner product with \(X\) then yields the **exact** norm
\[
 \|\Pi_{P^\perp} X\|^2
 =1-\frac{9}{d(d-4)}+\frac{18}{d(d-4)(d-3)}
   -\frac{6}{(d-4)(d-3)(d-2)}
 =\frac{(d-5)(d-3)(d+2)}{d(d-4)(d-2)} .
\]

For \(d\ge11\) this exceeds even the larger of the two split-isotype weights. Upon multiplying the inequality against \((1+3/d)/2\) by positive denominators the difference is \(d^3-9d^2+8d+36>0\). If either entire irreducible triple type were in \(P\), the residual weight would be at most the other type's weight, a contradiction. Since the types are inequivalent and multiplicity-free in \(\mathcal T\), \(P\cap\mathcal T=0\), and all ten directions survive.

## 4. Why exactly the hook disappears at \(n=6\)

At \(d=7\), the invariant subspace of \(V\otimes\Lambda^5 V\) has dimension one. In fact \(\Lambda^5 V\simeq\Lambda^2 V^*\) from the oriented metric, and \(V_6\) occurs exactly once in \(\Lambda^2V_6\) by the same exchange sign used above. Also \((\Lambda^6 V)^{SU(2)}=0\), since \(\Lambda^6V\simeq V^*\). Alternating any five of six slots selects a nonzero line in exactly the full sign type or the sign-standard hook \([2,1,1,1,1]\), by induction from \(S_5\). Thus \(H\) contains exactly one copy of that hook.

The actual pair span contains it. Insert the metric cup on slots 1,2 and the nonzero invariant four-form \(*t\) on 3,4,5,6. Alternating slots 2–6 gives, up to a nonzero convention factor, \(\sum_i e_i\otimes(e_i\wedge *t)\ne0\); a nonzero four-form in dimension seven cannot be killed by wedge with every basis vector. This vector remains in the pair span because the span is globally permutation invariant. The full alternation vanishes due to the symmetric metric cup. Thus both \(P\) and \(\mathcal T\) contain the very same hook. The computed perpendicular norm is \(24/35>0\), so the other five-dimensional type cannot also lie in \(P\). This proves
\[
 P\cap\mathcal T=[2,1,1,1,1],\quad
 \dim(P+\mathcal T)=75+5=80,\quad
 \dim(P+\mathcal T)^\perp=175-80=95.
\]
Before projection the split witness has weight \(5/7\) on \([2,2,2]\); exactly \(24/25\) of that component's squared norm remains outside all pair tests. The fully alternating singlet at \(n=2\) is outside this proof's \(d\ge7\) domain; no extrapolation to that case, positive cutoffs or unequal labels is made.

## Priority and scope

- **Previously established:** adjoint contraction and double-form primitive decomposition (Labbi), orthogonal pair-contraction representation theory (Lehrer–Zhang), transposition contents and Pieri. The existence of the principal spin-3 seven-dimensional module and the invariant alternating geometry are familiar; compare [Katz, p. 4](https://web.math.princeton.edu/~nmk/laumon13.pdf#page=4). No exceptional-group identification is needed in the proof.
- **Direct counts:** pair/triple multiplicities individually, and the six-leg ambient dimension. The earlier internal exact bracket fixture already gives rank 80. The analytic formula is not advertised as discovery of that number.
- **Nontrivial extension against reviewed sources, priority unresolved:** identify the actual pair/triple overlap with the unique hook, and calculate the norm outside the whole pair span after identifying its chosen double-alternating slice. Neither a general primitive decomposition nor a list of local cut multiplicities gives that identification without the orbit and Hodge steps. This is additive manuscript research, not a change to the frozen paper or readiness B. The growing positive/linear cutoff, physical spectral weights and common mass gap remain open.

[Exact independent-input fixture](verify-zero-cut-hook-double-form.mjs) checks Pieri box additions, the signed split operator, finite weight multiplicities and the double-primitive projection in explicit seven-dimensional exterior coordinates. The fixture confirmed 17 Pieri extensions, 150 signed transposition actions, four finite weight multiplicities, 161 coefficient positions in the primitive fixture and 110 scope inequalities. The analytic proof does not derive the rank from a numerical threshold or a modular lower bound. Not an external or separate referee report.
