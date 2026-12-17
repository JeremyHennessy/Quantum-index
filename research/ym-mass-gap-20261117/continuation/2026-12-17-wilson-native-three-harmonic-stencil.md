# Positive three-frequency estimator directly on native Wilson cells

December 17, 2026 UTC · Track A D1 · exact base `a7420dc02bfa6a807843d389862bc9676948ea9d`. The complete signed electric-minus-magnetic native mark, not a substituted site observable. This pays the temporal discretization and the coincident-cell debit; the interacting infrared estimate remains open.

## 1. Native positive filter, without an unmeasured coincident mark

Use the physical compact SU(2) Gauss transfer T and the genuine self-adjoint one-step signed mark P of the [native two-time theorem](2026-12-16-wilson-signed-two-time-soft-shell.md), including any common physical source normalization as given, never a new multiplicative fit. Positivity of the original transfer belongs to the [Wilson transfer construction](https://bib-pubdb1.desy.de/record/396349). Let a be the time spacing, N>=7 the number of steps, B=Na, h=2 pi/B. In the original transfer basis put T_i=exp(-a E_i), p_i=exp(-B E_i)/Z, A_ji=2P_ji/(T_i+T_j), and M_ji=cosh(aw/2)A_ji at w=E_j-E_i. The definition is entrywise only; a global inverse of T never enters. For a separation j=1,..,N−1 use the *literal* two marked cells, with j−1 intervening blank steps on one arc. The two-mark identity gives their canonical weights with M, and the connected subtraction is constant in j. Assume these separated traces are finite, as for the finite compact smooth native marks at admissible regulator. The argument also applies to finite energy truncations of the pair sums with the original p_i; pass by the finite sum of absolutely summable separated traces.

Define x_n=4 sin²(pi n/N)/a² for n=1,2,3, and b_n=1/product_(m≠n)(x_n−x_m). Take the measured transforms with the coincident point **omitted**:
```
L_n = a sum_{j=1}^{N-1} cos(2 pi n j/N) C^native(j a)
D^native = (1/2) sum_{n=1}^3 b_n L_n.
```
Then, exactly,
```
D^native = integral [Ω C / product_n(Ω²+x_n)] mu_M(dw),
Ω=2 sinh(aw/2)/a,   C=cosh(aw/2),
mu_M({w})=sum_{E_j-E_i=w} (p_i-p_j)|M_ji|² for w>0.
```
No j=0 product, contact evaluation, same-cell insertion approximation or Euclidean-time extrapolation is needed. Within each unordered strict-energy pair let r=exp(-aw). The full geometric series from j=0 to N−1 with the pair kernel r^j+r^(N−j) equals (1-r^N)(1-r²)/(1-2r cos(2 pi n/N)+r²). Its j=0 value is 1+r^N, independent of n, and cancels because sum b_n=0. This is **only algebra on each pair**; there is no need to sum its unmeasured coincident value over states. Multiplication by a gives 2ΩC(1-r^N)/(Ω²+x_n). The rational partial fractions give sum b_n/(y+x_n)=1/product_n(y+x_n). Exact zero-transition pairs, including off-diagonal degeneracies and the connected mean, contribute an n-independent omitted-grid term, so they also cancel. For fixed B as a→0, x_n→(nh)² and b_n→(5,-8,3)/(120h⁴), recovering the [ordered-time estimator](2026-12-17-three-nonzero-harmonic-precision.md) at the level of the scalar kernel.

For h<=w<=1/a one has x_n<=(nh)², Ω≥w, Ω<=1.05w, C>=1. The denominator is therefore less than 120 w⁶ and
```
integral_[h,R] w^-5 mu_M(dw) <= 120 D^native,  h<=R<=1/a .
```
This is a genuine positive upper certificate on the native spectrum at finite mesh and original period. It is not a uniform estimate on D^native itself.

## 2. Control of the native midpoint enhancement on high differences

Using |M|²=C²|A|² changes the integrand to Ω C³/product(Ω²+x_n) against mu_A. It is at most C³/Ω⁵, which is <=200 w^-5 uniformly in a and B. In fact the dimensionless ratio is u⁵ cosh³(u)/sinh⁵(u), u=aw/2. For u<=1 use sinh u>=u and cosh u<=cosh 1; for u>=1 use sinh u>=exp(u)/3, cosh u<=exp(u), and max u⁵ exp(-2u)=(5/2)^5 exp(-5). Hence the contribution w>=Λ costs at most 200 Λ^-5 times the total original commutator weight of the actual arithmetic-normalized A (bounded also by its forward norm squared if available). This avoids paying the exponentially growing midpoint multiplier independently. The input is the actual complete source norm with its own physical normalization; no new volume/refinement-uniform bound on that norm is implied, and high **common** energies at small w are still included and not priced by this tail estimate.

## 3. Exactly what the exterior decomposition must pay

When the native marks are represented by a real insertion S_j on the stationary periodic Wilson path, put Y_n=sum_j exp(2 pi i n j/N) S_j. The full discrete Fourier covariance is (a/N) E|Y_n-EY_n|². Replacing it by L_n drops the same coincident value at every n, hence leaves the weighted sum unchanged. For any actual exterior conditioning field E, with finite variances at the regulator, the contribution at each n decomposes exactly into (a/N) E|Y_n-E(Y_n|E)|² and (a/N) Var(E(Y_n|E)). Use the real plus imaginary variance. There is no extra residual cross term. The statement requires no time invariance of the conditioning rule because it is written for the entire Fourier mark. For two genuinely disjoint spatial interiors conditioned on both complete separating seams through all pages, path locality gives conditional independence of the marks at each pair of times with support inside the respective interiors; the corresponding off-diagonal Fourier covariance is then entirely that of the exterior means. Positivity of the displayed estimator is for the **full self-correlator**, not arbitrary separated cross entries. Nor does it make either term in the general conditional decomposition positive after the signed stencil: b_2<0, so positivity of each individual harmonic variance is insufficient. Deriving an interacting bound on the original combined retained term, rather than subtracting it, is the next target.

## 4. Checks and scope

The independent fixture verifies 1,971 noncoincident geometric transforms; 657 nonnegative stencil/contact tests and high-tail checks; and 15,180 exact BigInt partial-fraction identities on rational spectral nodes. The analytic proof carries the result. The same positive retrieval works in Maxwell and in a log-soft neutral model; it cannot by itself imply a gap. The unchanged path weighting does not suppress surviving neutral transmission or prove uniform control of coherent/rare fields. The [precision counterexample](2026-12-17-three-nonzero-harmonic-precision.md) remains in force. This result pays the finite-time implementation and high-*difference* placement debit, not the physical measure comparison, absolute inverse moment, or hidden-state and common-threshold obligations. Do not spend the next Track A batch on a higher stencil order; seek an interacting estimate for the complete retained frequency term.
