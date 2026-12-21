# A divided matching map descends at proportional residual, but loses the target at depth seven

December 21 UTC · Track B · additive Paper II. The [previous proportional residual tests](PAPER-II-PROPORTIONAL-RESIDUAL-CARTIER-OBSTRUCTION-2026-12-21.md) excluded the uncorrected coarse descendant, leaving open a genuinely divided transvectant on the mixed-degree invariant lattice. This note constructs that divided map and proves its precision at the literal cut. It also rules out the simplest use of this map as an order-nine detector at arbitrarily large ternary depth. It does **not** decide the actual torsion order or revise manuscript readiness.

## 1. Integral map on the full and mixed invariant lattices

Use an odd prime p, A=Z_(p), q=p^e with e≥1, and m=p^a q with a≥1. Let R(d) be the A-integral invariant lattice in the tensor of binary homogeneous polynomials of site degrees d=(d_i), using the usual simultaneous SL₂ operation. In this argument invariance over Q plus coefficientwise integrality suffices. Denote a perfect matching by P and Ω_ij=∂_(x_i)∂_(y_j)−∂_(y_i)∂_(x_j). Write V=v_p(q!) and define

    D_(ij) = Ω_ij^q / (q! p^(V−e)),       D_P = Π_(ij∈P) D_(ij).

These are ordinary characteristic-zero intertwiners. In the four-variable Hasse-derivative expansion the term indexed by k∈[0,q] has signed coefficient k!(q−k)!/p^(V−e), because it uses powers (k,q−k) of the two variables at one site and (q−k,k) at the other. Its valuation is v_p(k) for 0<k<q, and e at the endpoints, by the exact valuation v_p binom(q,k)=e−v_p(k). In particular D_P is integral on ambient polynomials.

Suppose now that every d_i is divisible by p. In residue characteristic p, only masks k prime to p survive. At each site the two derivative orders have nonzero residues summing to p. For a Hasse term to be nonzero the input exponents must dominate these digits (the binomial expansion modulo p suffices). The residues of the two input exponents sum to either zero or p because their total is d_i. They must therefore equal the derivative residues, and the output at each site has both exponents divisible by p. The entire mod-p image of D_P lies in ker E for diagonal E=Σ x_i∂_(y_i).

For each site the monomials with y-exponent p j through p j+p−1 make a full length-p chain for E_i; the final singleton y_i^(d_i) is a trivial module. D_P is zero on any tensor with a singleton at one site, since a surviving mask there requires a positive x derivative. Every tensor block without singleton factors is free as a module over F_p[E]/E^p: at one site choose the chain generator a, and for any basis v on the remaining sites the p vectors E^j(a⊗v) have triangular change of basis with diagonal one from E_i^j a⊗v. This uses E^p=0, and proves ker E=im E^(p−1) on those blocks. An invariant U reduces into ker E. On singleton blocks D_P U vanishes; on all other blocks it vanishes because D_P commutes with E and has image killed by E. Thus

    T_P(U)=D_P(U)/p

is coefficientwise integral and equivariant, including when the sites of a literal cut have input degrees q and the other sites have degrees m+q. This argument is on the integral invariant lattice and does not divide an arbitrary ambient residue.

## 2. The mixed cut descends modulo p^a

Consider a literal input B^m U, B=[ij]; U has degrees q at the cut sites and m+q elsewhere. Under a formal shift of the four variables at a cut, B becomes B+L+J, with L and J linear and quadratic in the shift variables. In the Hasse expansion of B^m, the hit terms are drawn from binom(m,r) B^(m−r)(L+J)^r with 1≤r≤2q, the total shift order being at least r and the two site budgets at most q each.

For 1≤r≤2q<m, v_p binom(m,r)=a+e−v_p(r), since binom(m−1,r−1) is a unit. Unless q divides r, this valuation is at least a+1. In the two remaining cases r=q,2q it is a, but (L+J)^r modulo p has shift exponents all divisible by q. Every nonconstant monomial which can be used within the derivative budget has a q-power in at least one shifted variable. At that site the corresponding full derivative mask must be pure, k=0 or q, contributing an additional coefficient divisible by p^e. The other hit terms from those two r already have a factor p beyond binom(m,r). The no-hit term is exactly B^m D_P U. Consequently

    D_P(B^m U) ≡ B^m D_P U  mod p^(a+1),
    T_P(B^m U) ≡ B^m T_P(U)  mod p^a.

The target no-hit term is an equal-degree literal cut, not a saturated image. If N_(m,d) is the invariant lattice at uniform d modulo all fifteen literal cut images, T_P induces N_(m,m+q) → N_(m,m)/p^a N_(m,m). At the required ternary m=9q this proves precision modulo nine, **not** descent modulo 81. The latter is what the unmodified previously used equal-degree mod-81 pairing would need.

## 3. Even hypothetical mod-81 descent cannot rescue this pairing at high depth

Return to p=3, m=9q and the existing target 3Θ_m M_Q^q = (Σ_R sign(R) (M_R^9 M_Q)^q)/9. The integral Pfaffian divisibility is the one already proved in the equal-degree result; no torsion statement is being used here. Consider monomials in the twelve homogeneous coordinates. Let h∈[0,e] be the largest truncation at e such that all the monomial exponents are divisible by 3^h. For h<e, the standard iterated congruence

    F(x)^(3^e) ≡ F(x^(3^(h+1)))^(3^(e−h−1))  mod 3^(e−h)

holds by successively cubing the Frobenius congruence (x here denotes all twelve variables). Therefore in the numerator of the threefold target the coefficients on the exact h-stratum are divisible by 3^(e−h). After dividing by nine their valuations are at least e−h−2; when this lower bound is negative it is harmless and integrality gives zero as a stronger bound. The fully coarse stratum h=e needs only ordinary integrality.

On a monomial whose input exponents are all multiples of 3^h the four binomial factors in a pair’s Hasse term have valuations at least (h−v_3(k))_+ each for 0<k<q. Indeed binom(N,k)=(N/k) binom(N−1,k−1) and v_3(q−k)=v_3(k). A vanishing binomial factor only helps. Adding the mask’s own v_3(k) gives at least h for the pair, since v+4(h−v)_+≥h. Pure masks also pay at least h from their weight of valuation e. The three disjoint pairs consequently give 3h, independently of the resulting exponents. Thus D_P on the exact h-stratum of the actual threefold target has valuation at least e−h−2+3h≥e−2; for h=e it has valuation at least 3e. Summing strata preserves the lower bound, so

    T_P(3 Θ_m M_Q^q) ∈ 3^(e−3) R(m)       (e≥3).

Here the coefficient-divisible output remains an invariant after division, so the assertion holds in the actual integral lattice, not just in ambient residues or a coarse projection. For e≥7 (q≥2187) it is zero modulo 81 **before** pairing with any integral dual. This holds for every P,Q and integral linear combination of these T_P. It rules out using this minimally normalized family as a uniform large-depth detector, even if stronger cut descent at modulus 81 were subsequently obtained. It does not exclude new exact division on the literal quotient, a detector of another kind or modulus, or a nonzero target in the original proportional quotient.

## Decision and verification

The fixed +2 modular raising argument extends in a limited but definite way: the right Legendre normalization gives honest maps on all mixed degrees and actual quotient descent modulo nine. The same mechanism cannot close proportional order nine through the old mod-81 certificate family; the loss follows from the exact coarse/noncoarse valuation balance rather than from a finite failed search. Next investigate a different operation on the full mixed quotient or a noncoarse modular dual; do not simply scale or repeat these matching derivatives. Main, frozen manuscript, readiness B, and all physical obligations are unchanged. The underlying transvectants are classical ([Olver, Chapter 5](https://www.cambridge.org/core/books/abs/classical-invariant-theory/transvectants/F2AEF478F284CE3C389DF7AC2BC4BB14)); the prior literature comparison and external priority remain open. [Replay](../verify-paper-ii-proportional-divided-detector-depth-2026-12-21.mjs) checks 5,900 exact binomial, mask, and depth assertions. The infinite claims follow from the analytic arguments, not the fixture.
