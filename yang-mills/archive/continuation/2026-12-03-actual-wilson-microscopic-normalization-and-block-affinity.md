# The native Wilson seam penalty is a microscopic normalization estimate, not blocked mixing

December 3, 2026. The [relative typical adjacent-slice seam loss](2026-12-03-actual-relative-wilson-seam-kernel-holonomy-mismatch.md) gives a quantitative, actual **microscopic spectral entropy floor** after integrating the endpoint diagonal weights in the original period. The exact block affinity has a different conditional law, and a positive comparison shows why one-step loss cannot imply a mass threshold by repetition. This identifies the normalization that a next physical-scale estimate must address.

## Relative loss gives a genuine microscopic normalization bound

Let T be the original unnormalized positive Wilson normal transfer, with strictly positive symmetric position kernel and finite trace. Write Λ=||T|| and M for the number of separated marked plaquette pairs in the adjacent-slice comparison, of order transverse cut size. Split its actual kernel into T_good and T_bad, with nonnegative kernels, according to the symmetric good/bad endpoint event of that comparison. These two operators need not be positive semidefinite. On the good set the relative bound says
```
0 <= T_good(U,V) <= kappa sqrt[T(U,U) T(V,V)],
kappa <= C exp(-c M/beta²)
```
after adjusting constants to absorb the faster error term. The endpoint spatial factors cancel in the ratio. The true bad-selecting kernel has same-period normalized S_N cost q<=C exp(-c' M) on compatible even pages (large enough for the stated mark constants). At fixed beta and transverse geometry this bound holds through arbitrarily large compatible N. These are separate comparisons: the pointwise good cost uses its own diagonal factors, and the exceptional cost already uses the actual original partition.

The right-hand side is a positive rank-one kernel with Schatten norm kappa Tr T for every p>=1. For the good kernel the even Schatten cycle therefore gives ||T_good||_S_N<=kappa Tr T, requiring no PSD ordering. Since T=T_good+T_bad, the triangle inequality yields the exact-period bounds
```
||T||_S_N / Tr T <= kappa/(1−q),
Tr[(T/Tr T)^N] <= [kappa/(1−q)]^N
```
when q<1. Letting N tend to infinity through compatible even periods at fixed finite regulator also gives
```
Λ/Tr T <= kappa/(1−q).
```
In particular the trace-to-top ratio is at least c exp(c M/beta²); equivalently the normalized one-step density T/Tr T has largest eigenvalue exponentially small in this microscopic size parameter. This is a real entropy estimate for the original Wilson transfer. It does **not** bound the gap relative to Λ or a vacuum-relative heat-trace ratio at two positive physical periods. In particular a diagonal-rank-one comparison normalized by Λ must pay Tr T/Λ, and that factor cannot be assumed of order one. It may cancel the microscopic affinity penalty. The estimate is not a direct bound on the numerator of the pinned physical stress trace.

## What a blocked affinity actually measures

At a fixed finite regulator for any integer l>=1 the original positive position kernel T^l defines, relative to slice Haar,
```
p_l^U(X)= T^l(U,X)^2 / T^(2l)(U,U).
```
This is the exact middle-slice density of the 2l-step Wilson bridge starting and ending at U. By kernel composition,
```
T^(2l)(U,V)/sqrt[T^(2l)(U,U) T^(2l)(V,V)]
 = Aff(p_l^U,p_l^V).
```
Unlike the single-step wire feature inequality, this is an equality of Hellinger affinity, using positivity of real whole-step powers. Equivalently if T=R*R via the single normal-step signed wire features, T^k=R*(RR*)^(k−1)R. In wire coordinates the intervening Gram factor integrates **both** endpoint feature functions and their magnetic weights. The isolated-wire deletion law for a single step neither factorizes this Gram kernel nor represents p_l^U by independent one-step diagonal wire tilts. Thus the microscopic penalties cannot be multiplied to bound the blocked affinity. In a fixed finite regulator with simple positive vacuum, the normalized long-block affinity in fact approaches one (where endpoint ground weights are positive), rather than becoming smaller.

## Exact positive-transfer control of the failed inference

For any u in (0,1) take A=(1+u)^(-1)[[1,u],[u,1]], and r=(1−u)/(1+u). On the periodic N-step trace its adjacent mismatch probability is
```
p_N = u/(1+u) · (1−r^(N−1))/(1+r^N),
```
bounded below by a fixed positive number for N>=2. On a tensor of M such factors the relative pointwise affinity is u to the power of the number of differing coordinates, and under the actual normalized periodic path a positive fraction differ except with exp(-c M) probability. The microscopic entropy conclusion is correspondingly extensive. Yet attach one more strictly positive two-state transfer with eigenvalues 1 and exp(-δ), δ as small as desired, and all these mismatch estimates remain unchanged. Its normalized long-block affinity and the correlation of the odd observable on that last factor relax on the arbitrarily long 1/δ time scale. This is an exact strictly positive transfer comparator, not a claim that the homogeneous Wilson measure factorizes. It shows the logical failure of inferring a common decay rate from the extensive adjacent mismatch/entropy estimate alone, even with legitimate periodic normalization.

## Decision

The actual one-step Wilson comparison controls a significant ultraviolet entropy factor, but that factor is not the unknown neutral physical behavior. The required next ingredient is an estimate on the **blocked bridge** at fixed physical l a (in the ordered regulator limits), or direct control of the complete normalized signed source in that bridge. Repeating a microscopic small-affinity argument without controlling the block law would not address D1. This calculation pays neither the first stress-trace moment nor a physical spectral threshold. Independent internal review checked the even Schatten normalization, transfer composition and comparator. [930 finite checks](verify-wilson-microscopic-normalization.mjs) exercise the algebraic identities, not the actual physical gap.
