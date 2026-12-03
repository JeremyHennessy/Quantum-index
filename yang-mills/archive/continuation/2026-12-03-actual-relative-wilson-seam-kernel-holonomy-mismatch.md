# A relative full-Wilson seam penalty for mismatched plaquette characters

December 3, 2026. The [absolute loop-holonomy loss](2026-12-03-actual-wilson-seam-loop-holonomy-penalty.md) could be swallowed by common suppression of both endpoint self-kernels. Here the exact wire feature representation and a marked-loop birth law give loss **relative to the geometric mean of the two diagonal kernels**. Short-loop character differences of thermal size across actual adjacent slices trigger this comparison, with the exception paid by the original signed-source norms. This is a pointwise relative kernel affinity, not a physical trace-channel mass or a uniformly normalized transfer contraction.

## Positive diagonal wire tilts and exact conditional birth law

In the actual full compact normal Wilson step, factor the scalar normalizations and endpoint spatial halves as in the absolute comparison. For an untwisted wire record ω define f_U(ω)=Π_l Re H_U(l), the product of real fundamental normalized traces for the oriented strand loops (reversing a strand does not change its factor). The SO(4) left/right trace identity gives the exact Gram kernel K(U,V)/K(flat)=E_0 f_U f_V. The diagonal tilt ν_U has density f_U²/E_0 f_U² relative to the positive untwisted wire law. The true normalized seam affinity, with endpoint magnetic factors cancelling, obeys
```
0< K(U,V)/sqrt[K(U,U)K(V,V)] <= Aff(ν_U,ν_V),
```
where Aff is the Hellinger integral. This takes absolute values only after using the exact signed feature product; no assumption of nonnegative f_U is made.

Choose separated simple short transverse cycles with disjoint vertex sets and incident-edge halos. Strip every isolated strand traversing one specified cycle γ exactly once and compress other edge labels in order. This defines a common base-record map for all endpoints; it does not change the paths of any surviving strand. Given the base record, the conditional law of the number k of reinserted copies on γ under ν_U is proportional to
```
(d beta^ell t_U)^k / [ k! Π_(v∈γ) Π_(0<=j<k) (d+2 b_v+2j) ],
t_U=(Re H_U(γ))²,  d=4,
```
where ell is its length and b_v is half the total base incidence at v. To count insertion, if the base has n_e slots on edge e then choose its k new slots among n_e+k on each cycle edge, and choose matching permutations for the k new strands on every edge relative to one reference edge: (k!)^(ell−1) possibilities. Their once-around pairings are then uniquely set. Multiplying by the new edge-factorial ratios cancels the slot choices and all but one k!. The vertex moment denominators and loop trace squared give the rest. Conversely stripping recovers precisely the base, assignments and matchings. Cycles with disjoint vertex sets have independent conditional birth counts given the base; no assumed independence of the base records or global wire pairing is used. Endpoint magnetic normalization cancels in the diagonal ratios.

## Uniform conditional Hellinger loss despite large baseline entropy

If b_v<=C beta on the test cycle and t∈[t_*,1] for fixed t_*>0, this birth family has variance bounded below by a fixed c>0, independent of beta and of the base. To see it, let p_k be the normalized count probabilities. They have decreasing consecutive ratios
```
R_k = p_(k+1)/p_k
    = d beta^ell t / [(k+1) Π_v(d+2 b_v+2k)] .
```
At any mode m>=1 one has R_(m−1)>=1 and R_m/R_(m−1)>=(1/2)(d/(d+2))^ell. If the mode is zero, R_0>=c directly from the upper base count cap and t_*. Thus in either case the next atom is at least a fixed fraction of the mode. If the maximum atom is >=3/4 this gives a variance lower by the independent-copy difference formula. Otherwise that formula gives Var>= (1−Σ p_k²)/2>=1/8. This argument also covers b_v much smaller than beta; no lower count cap is required.

The log normalizing sum as a function of s=log t has second derivative Var(N). Its midpoint convexity bounds the conditional Hellinger affinity between t_U,t_V by exp[-c(s_U−s_V)²], hence by exp[-c(t_U−t_V)²] since t<=1. Condition on the common stripped base. Good base cycles cost one such factor each, and all other conditional affinities are at most one. Under either diagonal law ν_U or ν_V the probability that at least half of m separated cycles have overlarge b_v is at most exp(-c beta m) at large beta. Indeed their base incidences are bounded above by the full incidences. A high local incidence forces a high count on an incident edge; disjoint witness halos ensure distinct such edges. The joint positive count-tilt expectation in the actual **twisted diagonal** law is the ratio of two positive rotor partition integrals, with e^s beta on those edges; q_s·R_e q_t<=1 bounds it by exp[beta(e^s−1)·number of edges]. Choose C large and use the witness union. This avoids a false bounded-weight two-switch argument under ν_U, where the weights of long loops can vanish.

If m separated cycles all satisfy t_U,t_V∈[t_*,1] and |t_U−t_V|>=η, disintegrate the Hellinger integral over the common stripped base. On its good part the conditional count affinities multiply to at most exp(-c η² m); on its bad part Cauchy–Schwarz pays exp(-c beta m) from the two true diagonal base marginals. Therefore the **actual pointwise relative** normal-step comparison is
```
K(U,V)/sqrt[K(U,U)K(V,V)] <= exp(−c η² m) + exp(−c beta m).
```
This cancels the common flat reference, unlike the earlier absolute comparison.

## Actual adjacent endpoints and the exceptional signed insertion

On an original compatible periodic normal page choose m spatial plaquette pairs on U,V in separated patches of one adjacent step, as in the [true folded-class anti-concentration](2026-12-03-actual-adjacent-cut-gauge-distance-obstruction.md). With conditional failure exp(-c m), at least m/4 pairs differ in their centre-folded angles by more than δ/sqrt(beta), by pivoting only on one slice. On the event that fewer than m/8 pairs have any βh>K at either endpoint (K fixed and sufficiently large), at least m/8 pairs both have that mismatch and have ordinary thermal prices on both endpoints. For beta large these folded angles are <=pi/4 so t_U,t_V>=1/2, and
```
|cos² b_U−cos² b_V|
 = |sin(b_U+b_V) sin(b_U−b_V)| >= c/beta ,
```
since the sum is at least the absolute difference. Thus the relative kernel affinity is at most exp(-c m/beta²)+exp(-c beta m) on those actual endpoint pairs.

The two failure selectors can be paid at the **original** same-period S_N scale, rather than by an uncontrolled coincident source norm. Each bad selector is symmetric under exchanging the step endpoints and defines a positive-position kernel (not necessarily PSD). Repeat that kernel in the original even Schatten cycle (equivalently alternating its transpose); then keep the event only on every other step. For mismatch failure, active pivots on the selected target slices are jointly conflict-free, and all reference slices are frozen among the inactive variables. Conditional product Chernoff pays exp(-c m N/2). For hot-face failure, the retained step pairs have distinct endpoint slices; on every retained pair at least m/8 distinct marked faces have βh>K, so the total over the mN designated faces is at least c K mN. The [joint native moment](manuscript-partial-color/MIDPOINT-ACTION-PROOF-2026-12-03.md) for these distinct spacetime faces and fixed sufficiently large K pays exp(-c mN). The two selector norms and their union therefore have normalized cost exp(-c' m) up to constants. With the complete native signed windows and their original separated S_4 padding away from this genuine blank step, exact same-period Hölder gives the corresponding exception insertion bound times q_F q_G. This is not a probability under a signed source weight.

This concludes a **relative row-diagonal affinity** estimate for typical actual adjacent Wilson endpoints. It does not establish that integrating the diagonal majorant against the actual vacuum or thermal powers has controlled bulk normalization. Nor does suppression of microscopic adjacent-endpoint affinity itself imply slow neutral decay at physical separation. No stress-trace inverse moment, spectral threshold, or external priority established. Independent internal review checked the labelled-wire deletion count, variance bound and normalized conditional affinity; [408 finite checks](verify-relative-wilson-seam-holonomy-mismatch.mjs) support those algebraic estimates.
