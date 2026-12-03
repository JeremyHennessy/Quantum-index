# Signed replica transport for the finite-periodic stress trace

30 November 2026. Starting from the [periodic temporal-slab representation](TEMPORAL-SLAB-SOURCE-IDENTITY-20261130.md) and the [reflection-matched stress trace](2026-11-26-matched-wilson-trace-reflection.md), this is an exact finite-regulator identity. It respects UV removal at fixed periodic physical volume and does not substitute the infinite-time vacuum chain. It removes the pointwise parity denominator and has a source-local spectator cancellation that the [thermal diagonal bound](TRACE-BOUNDARY-THERMAL-DIAGONAL-TEST-20261130.md) lacks. It does not yet control a physical contraction coefficient.

## Conditional signs and marked arcs

Choose spatial cut slices bracketing two disjoint packets A,B and divide the remainder into any source-free corridors. Let K_i be the positive unsourced slab kernel, with spatial endpoint weights split between adjacent slabs. Each marked slab has kernel M_A (resp. M_B) obtained by inserting the actual source once under the conditional slab integral. Thus M_A/K_A is the conditional expectation, with all cutoff-dependent source coefficients retained. Constants may be added to A or B without effect in the formulas below.

In two independent copies fix the unordered pair of states at every cut, with any measurable ordering (a_i,b_i). The replica assignments are signs s_i=±1, with weight for bond b_i'=s_i s_(i+1) equal to u_i=K_i(a_i,a_(i+1))K_i(b_i,b_(i+1)) for +1 and v_i=K_i(a_i,b_(i+1))K_i(b_i,a_(i+1)) for −1. The product of these bond weights is conditioned on even parity (one free global sign). For r_i=(u_i−v_i)/(u_i+v_i), the sign correlation between two cuts is (R_left+R_right)/(1+R_left R_right), where R_left/right are products of signed r_i along the two arcs. This follows by writing the even-parity indicator as half of one plus the product of all bonds in the independent bond law. An individual mixed minor can have either sign even when K_i is positive definite; do not replace this with a noncrossing walk probability.

For a source in slab j, given its endpoint assignments the replica source difference equals s_j d_A(b_j'), with d_A computed from the two conditional means for left assignment +1. For the distinct source slab k use s_k d_B(b_k'). The conditional mean of the product gives the signed interpolation with both marks and both arcs. Pointwise division by 1+Π_i r_i is unnecessary: the law of the unordered pairs itself carries that same factor before normalization.

## Exact swap-sector trace: no small parity denominator

On the ordered doubled spatial Hilbert space use the swap S and projections P_±=(1±S)/2. For a source-free slab let D_i=K_i⊗K_i; for A set J_A=M_A⊗K_A−K_A⊗M_A, and define J_B similarly. The D_i commute with the swap; the marked J_A and J_B anticommute with it and exchange parity sectors. Let D_left and D_right now denote the products on the two unmarked arcs. The replica covariance identity and gluing of slab interiors give
```
2 Cov(A,B) = Tr[J_A D_left J_B D_right] / Z²
 = [Tr(P_+ J_A D_left J_B D_right)
    +Tr(P_− J_A D_left J_B D_right)] / Z².
```
Here Z=Tr(T^N) for the actual periodic Wilson transfer and N time steps. The two terms propagate through opposite parity on the two arcs: the P_+ term uses odd propagation between the two marks along D_left and even on the complementary arc, or vice versa for P_−. This follows directly from J_A P_+=P_− J_A. It does not require marked slab kernels to be self-adjoint; there is a trace in the stated cyclic ordering. In a fundamental unordered-pair domain with ties null, the kernels of D_i on symmetric and antisymmetric functions are u_i+v_i and u_i−v_i, respectively, by extending to both orderings with factor 1/sqrt(2). All statements may instead be made on the full tensor space, which handles ties even in a discrete fixture.

For the unmarked ring, D_i=(T^(n_i))⊗(T^(n_i)), so the sum over arcs is not an arbitrary product of unrelated operators. Writing Z_±=Tr[P_±(T^N⊗T^N)] gives
```
Z_± = (Z² ± Tr(T^(2N)))/2,       0 ≤ Z_− ≤ Z_+,   Z² = Z_+ + Z_−.
```
The equality uses Tr[S(A⊗A)]=Tr(A²); nonnegativity is that of the positive operator restricted to the two eigenspaces of the swap. Thus the global two-copy denominator is at least the symmetric reference partition Z_+, independently of possibly small *pointwise* parity factors. This does not make the marked integrals nonnegative, and discarding an arc can still change the answer.

## An exact local test and the remaining contraction problem

If the entire system factors into a subsystem carrying both sources and independent remote spectators, T=T_loc⊗T_rem and M_A=M_A,loc⊗K_A,rem (same for B). The two-copy marked trace and Z² have the identical factor (Tr T_rem^N)², which cancels exactly. The two separate swap-sector terms can mix subsystem parities, so one must keep the sum for this statement. The formula avoids the proven spurious spectator factor of the global thermal diagonal diagnostic. For interacting Wilson slices, there is no such factorization and this does not establish spatial localization.

Exact independent integer check: K=[[6,1,3],[1,6,1],[3,1,6]] on a ring of five slices, A=x_0+2x_1, B=x_2+3x_3 with labels 0,1,2. Direct single-copy enumeration gives Z=84,918 and covariance numerator 11,704,417,776 over Z². Matrix multiplication on the full nine-state doubled space gives marked trace contributions 16,539,807,456 and 6,869,028,096, whose sum is twice that covariance numerator. Unmarked sectors are 6,810,286,667 and 400,780,057, summing to 7,211,066,724=Z². The mixed minor on rows 0,1 and columns 1,2 equals −17, consistent with positive definiteness (positive leading minors 6,35,156). This is an algebraic check, not numerical Wilson data.

The elementary comparison across k changed spatial boundary links is |r_i|≤tanh(2βk): first-step temporal exponent changes by at most 2β per edge at each affected boundary evaluation, and factors at endpoints cancel in the quotient. Integrating a repeating slab preserves that crude bound. It degenerates even for k=1 as β increases, and does not control source-weighted replica response at a fixed physical width. Conversely just applying the largest antisymmetric eigenvalue of (T/λ_0)⊗(T/λ_0) gives the original one-particle ratio (the vacuum wedged with a first excitation), not an independent proof of a gap. A substantive next test must therefore bound *the signed marked corridor*, exploiting source locality or cancellation; neither absolute rowwise comparison nor unlocalized spectral norms suffice. No mass-gap claim.
