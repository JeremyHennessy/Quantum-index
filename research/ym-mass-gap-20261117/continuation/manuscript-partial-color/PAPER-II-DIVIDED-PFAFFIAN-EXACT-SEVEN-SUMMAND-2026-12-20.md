# Exact order seven for the transported divided-Pfaffian family

Track B · additive Paper II · base `a6ad7b27e75feb721a7c666b9a34f706e347812c`. The [Frobenius transport certificate](PAPER-II-DIVIDED-PFAFFIAN-FROBENIUS-TRANSPORT-2026-12-20.md) proved five independent reductions for the literal cut quotient at every (m,n)=(7q,8q), q=7^k, but did not determine whether these lifts had order 7 or 49. **They have exact order 7. The entire fifteen-named matching family spans a direct (Z/7)^5 summand at every scale.** The proof upgrades a finite-modulus base membership check to a coefficientwise integral identity; it does not determine how many other order-seven or higher factors occur at larger scales.

## 1. Integral membership via the smaller Pfaffian

Work over A=Z_(7), with oriented brackets h_(ij) and C_(ij)=h_(ij)^m above the diagonal, skew-extended. Let Θ=Pf(C)/49 as in the transport certificate. For four distinct increasing labels i,j,k,l set a=h_(ij)h_(kl), b=h_(ik)h_(jl), c=h_(il)h_(jk). The Plücker relation is b=a+c. Consequently the four-label cofactor has the exact integral formula

    Pf(C_(ijkl))/7
        = (a^m−b^m+c^m)/7
        = −Σ_(0<s<m) [ binom(m,s)/7 ] a^s c^(m−s).

Each binomial is divisible by seven at m=7q. The right-hand side is an actual invariant in the exact four-label strand, not just a spinor polynomial quotient, an ambient ideal member, or a reduction modulo a higher power. This uses only classical Plücker and straightening, as credited in [the exact transport proof](PAPER-II-DIVIDED-PFAFFIAN-FROBENIUS-TRANSPORT-2026-12-20.md).

Group the matching expansion of the six-label Pfaffian by the partner j of the first label 0. For every equal-degree invariant U in R_q this yields

    7 Θ U = Σ_(j=1..5) ε_j [0j]^m (Pf(C_without_0j)/7) U,

with the standard expansion signs ε_j. Each multiplier on the right has degree q at 0 and j and m+q=n at the four other labels. It therefore lies in the **exact** literal invariant input strand. The full ideal membership already holds using only the five cuts incident to label 0. There is no mixed-characteristic Frobenius splitting here; the proof is integral throughout. This also explains the previously verified order-seven membership at q=1 without invoking the full finite Smith decomposition.

## 2. All fifteen lifts, not just some independent subset

Let N denote the full degree-n localized quotient. Multiplication by Θ now induces an F₇-linear map R_q/7R_q→N[7]. For the fifteen matching powers M_P^q, reduction modulo seven in the input ring is precisely the Frobenius power of the degree-one matching subspace. It spans a space of dimension five: the five independent straightened degree-one classes stay independent under Frobenius in the polynomial domain, and all degree-one matching relations transport over F₇. Any linear combination of the integral matching powers with reduction zero lies in 7R_q (characteristic-free saturated basis); its product by Θ lies in the literal image by Section 1, so no hidden extra directions are introduced by integral lifts.

On the other hand, the prior Frobenius contraction in the complete Plücker ring shows the fifteen output classes have a five-dimensional span in N/7N. Thus their actual span W⊂N[7] is exactly five-dimensional, and the restriction W→N/7N is injective. Given any linear retraction of that image in the vector space N/7N, composition with reduction defines an A-linear retraction N→W. This proves the existence of a direct W≅(A/7)^5 summand, without choosing a larger-scale Smith form. Each named matching is nonzero already at base and stays nonzero by transport, so every named lift has exact order seven. The finite census may have other unrelated order-7 or order-49 directions; nothing above locates or counts them.

## 3. Structural scope of the annihilation identity

For an even number 2s≥4 of carriers and any prime p, let m=p^ell and C=F+pB, where F_ij=x_i^m y_j^m−y_i^m x_j^m is decomposable and B integral. In the matching expansion all terms with at least two F factors vanish: the alternating form of rank two has zero second exterior power (the polynomial identity over integers follows by its proof over the fraction field). Thus the normalized Pfaffian Pf(C)/p^(s−1) has integral coefficients and belongs to the invariant lattice by its saturated straightened realization. Each cofactor Pf(C_without_ij) is divisible by p^(s−2) by the identical argument with 2s−2 carriers. Expanding at a fixed vertex proves the normalized Pfaffian multiplied by any true residual equal-degree invariant is killed by p in the literal quotient **provided** all the cuts incident to that vertex are present. This broader statement is annihilation, not nonvanishing. The five explicit survivors in Section 2 use the specific verified base case, full-cut Frobenius contraction and literal degrees of the six-carrier p=7 family; no survival is claimed at other primes or ranks.

## Verification and attribution

[Exact replay](../verify-paper-ii-divided-pfaffian-exact-seven-summand-2026-12-20.mjs) performs 13,561 integer assertions on 240 Pfaffian instances including 170 nonzero evaluations. It independently checks the four-label Plücker identity, coefficient divisibility, grades and the exact cofactor lift over five primes and multiple sizes. The larger-scale five-dimensional survival is analytic from the prior exact base and Frobenius proof, not a newly computed large Smith form. This is a substantive completion of the specific order-seven family, built from classical identities; scientific priority remains unresolved, readiness B unchanged, and the frozen manuscript untouched. No Track A mass-gap claim changes.
