# Paper II B.2: full-eleven-cut homology at prime-power onset

December 17, 2026 UTC · Track B · exact base 8a3772546b75384db2728f3ae6d30b23630a1a7d. This is an adverse arithmetic check for the analytic/finite onset boundary of [assembled B.2](PAPER-II-ELEVEN-CUT-ASSEMBLED-B2-2026-12-16.md), not a characteristic-zero counterexample. It uses the **recomputed literal quarter cutoff**, not the previous fixed-power twist.

## 1. Statement

For every prime p and each m=p^r≥7, put q=floor(m/7), n=m+q. Then q=floor(n/8), so these are actual B.2 degree parameters. Work over a field of characteristic p, using the algebraic SL(2) invariants in the spinor polynomial ring, not compact group averaging. Define each literal powered cut space U_e as the corresponding bracket-divisible invariant subspace; these are the coefficient maps to which the characteristic-zero rank certificates are reduced. Do not interpret the characteristic-p spaces as orthogonal spin projectors.

For 0≤δ,ε≤q and ε<q, the augmented **full** eleven-cut complex has a positive first homology subspace of dimension at least

    h = min(q−|δ−ε|+1, q−ε).

In particular every prime p fails along infinitely many balanced literal-quarter tuples, with defect at least q when δ=ε=0. At ε=q this certificate gives no defect bound; it does not classify those tuples. This is stronger than observing a triangle-only relation that might be killed by boundaries contributed by other cuts.

## 2. Exact cycles and the one coordinate that detects them

Write [u v]=u₀v₁−u₁v₀. The ordinary identity is

    [XY][bc] − [Xb][Yc] + [Xc][Yb] = 0.

It is classical four-point straightening [HMSV, §1.2, equation (1.1)](https://arxiv.org/pdf/0909.3230#page=2). Since m is a power of the characteristic, its m-th power is the corresponding **three-term** relation between products of powered brackets. This is the ring Frobenius law ([Stacks Project, §33.36](https://stacks.math.columbia.edu/tag/0CC6)); it does not apply in characteristic zero, or at arbitrary m. The cuts XY, Xb and Yb all have the literal power m even for unequal raises, so the three terms give an actual relation among their three ranges as soon as we supply the correct multiplier. The compensating brackets [bc], [Yc], [Xc] are literal polynomial coefficients; [bc] does not need to be a selected cut.

Put P=m+δ, u=q+δ−ε, t=m−q+δ+ε. Let j range from j₀=max(0,u−q) to j₁=min(q,u), and choose the invariant

    R_j = [Xa]^j [Xd]^(q−j) [Ya]^(u−j) [Yd]^(q−u+j)
          [ba]^q [cd]^q [ad]^t.

It has degrees q at X,Y,b,c and degrees n+2δ at a and n+2ε at d. Multiplying the Frobenius relation by R_j gives a cycle with full degree (n,n,n+2δ,n,n,n+2ε) in the original slot order; each signed term is an actual vector in its stated powered range.

A boundary in the full complex has, in its XY entry, a sum of terms from U_XY∩U_ab and U_XY∩U_ac. There are **no other disjoint partners** of XY. Since distinct edge brackets are relatively prime in the unlocalized spinor polynomial ring, dividing that entry by [XY]^m places it in I=([ab]^P,[ac]^P), even before restricting to invariant coefficients. Consequently any linear dependence of the displayed cycles modulo all full-complex boundaries implies

    [bc]^m Σ_j v_j R_j ∈ I.

Take b=(1,0), c=(0,1), d=(d₀,1), X=(1,x), Y=(1,y), with a=(a₀,a₁) free. This substitution is made *after* dividing the common XY bracket. Now [bc]=1, [cd]=−d₀ and I specializes to (a₀^P,a₁^P), independent of d₀. All R_j contain the common factor d₀^q up to sign. Multiplication by this factor is injective in the polynomial extension of the truncated normal ring, even though the latter has nilpotents. Cancel it **before** setting d₀=0; setting c=d at the outset would erase the entire witness. Substitution now gives

    Σ_j v_j a₀^t a₁^q (a₁−x a₀)^j (a₁−y a₀)^(u−j)
        = 0 in k[x,y,a₀,a₁]/(a₀^P,a₁^P).

The factor-and-specialize sequence is essential; simply setting c=d would erase this witness.

For k=0,…,h−1, the coefficient of `y^0 x^k a₀^(t+k) a₁^(q+u−k)` in its j-th summand before the scalar is ((-1)^k binom(j,k)). The exponents are both nonnegative and strictly below P: t+k<P because k<q−ε; q+u−k≤3q<P. Take the first h consecutive j values. The resulting h-by-h Pascal minor has determinant ±1: forward differences on consecutive rows use Δ binom(j,k)=binom(j,k−1), leaving a unit triangular matrix. This proof uses integral binomial identities with no division by k!, so it remains valid in every characteristic. Therefore the h cycles are independent modulo every full boundary. No exactness of the invariants functor in characteristic p has been used.

## 3. Why this matters for the finite onset audit

- The 40 small literal-chain certificates and 37 weighted charts verified over selected large odd primes prove characteristic-zero lower ranks by surviving integer minors. The result here shows why those verifier primes cannot be treated as automatically interchangeable at arbitrary n. For example p=2, m=8 gives (n,q)=(9,1), p=3, m=9 gives (10,1), and p=7, m=7 gives (8,1); all yield a balanced nonzero defect in characteristic p at the true cutoff. Individual failed prime reductions at other parameters do not alone refute the characteristic-zero result.
- The earlier [triangle channel result](PAPER-II-B2-TRIANGLE-EXACT-CHANNELS-2026-12-17.md) used characteristic-zero Lefschetz at a fixed-power higher twist. This new obstruction uses **the original literal family** at bad primes and detects classes surviving the other eight cuts. The ambient rank-one support obstruction is different: the cycles here live in the exact targeted multidegree and have an explicitly detected nonboundary coordinate.
- Ordinary Frobenius and Pascal identities are established mathematics; no scientific priority claim. This is an additive adversarial check of proof scope, not a new physical theorem. The characteristic-zero proofs, retained finite certificates, frozen manuscripts and readiness B are unchanged.

[Exact fixture](verify-paper-ii-b2-frobenius-literal-onset-2026-12-17.mjs): 569,634 checks across 22 prime powers, testing intermediate Frobenius coefficient vanishing, actual literal degree ranges, the exponents surviving the truncated ideal and modular rank of the detecting minor. The analytic bracket and coefficient argument establishes the uniform result.
