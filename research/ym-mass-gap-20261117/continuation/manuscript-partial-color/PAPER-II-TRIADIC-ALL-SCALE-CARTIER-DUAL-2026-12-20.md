# All-scale order nine in the literal triadic equal-degree quotient

Track B · additive Paper II · base `444693dc0eea6d3ea3852488df11d33d06964fbf`. For every `m=3^ℓ, ℓ≥2`, the class `Θ_m=Pf(([ij]^m))/27` in the six-label all-fifteen-cut literal quotient at **equal carrier degree n=m** has exact order nine over `Z_(3)`. The very same 431 coefficient weights from m=81 certify every m≥81, after scaling indices only. This is an exact finite-certificate proof of an infinite assertion; it does not claim the positive-residual-degree case, full Smith form, a direct summand, or a physical result.

The [previous proof at finite scales](PAPER-II-TRIADIC-SCALED-DUAL-TRANSPORT-2026-12-20.md) defines the coefficient functional, establishes 9Θ_m in the literal image by the cofactor identity, and gives direct base certificates at 9, 27 and 81. The missing part was **annihilation at all higher m**, not finding more numerical examples. The two executable certificates below use the unchanged [three base duals](PAPER-II-TRIADIC-SCALED-DUALS-2026-12-20.json); no new m-scale full matrix is generated.

## 1. Congruence and Cartier identities

Let `Λ(Σ c_a x^a)=Σ c_(3a) x^a` on polynomials in four variables, and use the identical definition when extracting other multi-indices. Thus `Λ(F(x³) G(x))=F(x) Λ(G(x))` over any coefficient ring. For any integer polynomial F and integer j≥1,

    F(x)^(3^j) ≡ F(x³)^(3^(j−1))  mod 3^j.

The case j=1 is the ordinary Frobenius congruence; cubing a congruence mod 3^k, k≥1, raises the modulus to 3^(k+1) by the binomial expansion. In particular, modulo 81 one may replace `F^(3^j)` by `F(x^(3^(j−3)))^27` for j≥3, using only congruences with modulus at least 81 (equality when j=3). This is a mixed-characteristic Laurent-free digit reduction, not applying Frobenius to Θ_m or dividing a reduced morphism.

For a literal cut on two removed labels, the residual four-label degree-m invariant lattice is spanned by `A^u B^v, u+v=m`, with `A=(x_a−x_b)(x_c−x_d)`, `B=(x_a−x_c)(x_b−x_d)` after setting the four y-variables to 1. The literal lift and integral Plücker basis are the ones already proved. Homogeneity in each original pair makes dehomogenized x-exponents determine the original coefficient with no ambiguity. Modulo 81 and for every m≥243, the two removed-label coefficient `[x_i^(q k) x_j^(q(9−k))][ij]^m` at q=m/9 is identical to its value at q=27. Apply the congruence successively to each pair polynomial ((x_i−x_j)^9), at exponents inflated by q; equivalently remove the homogeneous y factors first. This stabilizes the weights of the **terminal** functionals for all fifteen cuts.

## 2. All residual generators reduce to a fixed transition module

Write `m=9·3^e`, q=3^e, and e≥3; m=81 uses the direct base. Write `u=u₀+27U`, `v=v₀+27V`, with u₀,v₀ in [0,26]. Their sum is 0 or 27. Let the initial state be `P=A^u₀ B^v₀` and carry c=(u₀+v₀)/27. Thus for carry 0 the only initial state is 1, and for carry 1 the roots are `A^(27−j)B^j`, 1≤j≤26.

Read the paired ternary digits a,b of u,v at positions 3 through e−1, from the least significant end. Since u+v has zero digits there, `a+b+c=3c′`. The two digit factors become `A(x^(3^(j−3)))^(27a) B(x^(3^(j−3)))^(27b)` at position j, by the congruence. Successively pull out factors on higher powers of 3 using the Cartier identity. This replaces one low digit by the explicit transition

    (c,P) → (c′, Λ(P A^(27a) B^(27b)))  modulo 81.           (1)

The digit constraints are exact: 0→0 has (0,0), 0→1 has (1,2),(2,1), 1→1 has (0,2),(1,1),(2,0), and 1→0 is impossible. The carry-0 state remains 1. The carry-1 states lie in the bounded polynomial space of total degree 54 and individual degrees at most 27. Indeed the prior degree bound is 27c per variable and 54c total; multiplication in (1) raises these to 81c′ and 162c′ before Λ divides by three. This bound, and the finite computations below, are independent of e.

For the last block write `a=⌊u/q⌋, b=⌊v/q⌋`; these are ordinary integers with a+b=9−c, not restricted to one ternary digit. After all e−3 low transitions, the residual four-label coefficient at target exponents `q t` equals the coefficient of

    P A^(27a) B^(27b)  at exponent vector 27 t    mod 81.

This follows by pulling out the final higher factors already dilated by q/27; the preceding e−3 coefficient extractions converted q t to 27 t. For e=3 the transition word is empty, which the same formula covers. Thus **every literal input generator** at every higher scale is included by checking a finite module closure and finitely many terminal functionals.

## 3. Reproducible finite closure, terminal vanishing, and target

[Closure replay](../verify-paper-ii-triadic-cartier-closure-2026-12-20.mjs) constructs a forward-invariant submodule M in the carry-1 space over `Z/81`. It includes the 26 roots and both 0→1 images of 1. Exact arithmetic gives **124 retained echelon generators**, with pivot-valuation counts (53,18,33,20) at exponents 0,1,2,3. No field division at a nonunit is used: normalize a pivot by its unit part and subtract only exact multiples of its power of 3. A nonunit pivot contributes its torsion multiple on the smaller-coordinate tail. The replay independently checks containment of every root, every generator image under each of the three carry-1 transitions, and each torsion check by exact reduction to zero. Containment and closure, not minimality of the generating set or a Smith normal form of the ambient cokernel, are what the proof needs.

The fast transition uses a transparent second calculation. If `F=A^a B^b` and `G=(F³−F(x³))/3` integrally, then

    F^27 ≡ F(x³)^9 + 27 F(x³)^8 G  mod 81.

All other binomial terms in `(F(x³)+3G)^9` are divisible by 81. This identity is exact modulo 81, including its correction; the optional direct test builds the literal factors before applying Λ, without the split. The direct replay checked 26 transition vectors and 3,582,294 exact coefficient products. Two syntheses produced the identical scratch-basis SHA-256 `17d3cfb346cead442c8152652f081087889a71a47ab2963a422fa9e4f7e11a47`.

[Independent terminals](../verify-paper-ii-triadic-cartier-terminals-2026-12-20.mjs) uses signed binomial coefficient sums, not the closure generator’s polynomial products. It evaluates all 15 cut functionals on every terminal factor: for carry 0, the ten high choices (a,b) with a+b=9 on state 1, and for carry 1, the nine choices with a+b=8 on all 124 generators. All **16,890** residues vanish modulo 81. The removed-label binomial factors are exactly the ones at m=243, justified above. The checks are linear over `Z/81`, so apply to every state in M and hence to all possible ternary histories. For terminal speed the same Frobenius identity permits omitting its multiple-of-27 correction only when multiplied by a coefficient divisible by 3; remaining outputs are calculated with the complete independent four-edge binomial formula and their difference checked to be a multiple of 27.

The target is checked separately in modulus 729 **before** division by 9. For each of the 15 matchings, its polynomial product of three degree-nine brackets has kth inflation `F_match^(3^e)`. Selected coefficients stabilize modulo 729 once e≥5 (the next dilation step has modulus at least 729). The same 431-entry functional evaluated on `Pf(([ij]^m))/9 = 3Θ_m` therefore has residue 54 at every higher scale, by its verified m=2187 value; the finite transition scales 81, 243 and 729 give the same residue independently. The lower 9 and 27 bases use their earlier exact duals. Hence 3Θ_m is never zero in the literal quotient, while 9Θ_m is zero by the actual integral star relation. This gives exact order nine for all claimed m.

## 4. Scope and literature

The common modular Cartier method has a primary precedent in [Rowland–Yassawi, Theorem 2.1 and §2](https://jtnb.centre-mersenne.org/articles/10.5802/jtnb.901/) for rational diagonals modulo prime powers, building on Denef–Lipshitz. That result provides such finite-state methods, not this specific closed submodule, all literal cut vanishing, or the checked nonzero torsion class at an uninverted prime. [HMSV §2](https://arxiv.org/pdf/0909.3230#page=5) supplies bracket straightening; their [integrality Theorem 1.1](https://arxiv.org/pdf/0909.3242#page=1) treats degree-one defining relations for at least eight labels after inverting 3. This certificate does not improve either presentation theorem or assert priority. Classify as a supported all-scale theorem for the specified literal quotient, with independent external review and worldwide originality unresolved. No change to any physical proof obligation. The next manuscript target is the n=m+q positive-residual case; its extra cut-label degrees change the digit constraints, so no automatic extension is claimed.

Run, with Node and the previously pinned dual file:
```
node verify-paper-ii-triadic-cartier-closure-2026-12-20.mjs /tmp/triadic-basis.json --crosscheck
node verify-paper-ii-triadic-cartier-terminals-2026-12-20.mjs /tmp/triadic-basis.json manuscript-partial-color/PAPER-II-TRIADIC-SCALED-DUALS-2026-12-20.json
```
Run from the continuation folder. Synthesized basis bytes are scratch only; the published scripts regenerate and verify them, so evidence size does not grow with carrier degree.
