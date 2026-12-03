# Entire antipodal radial profile at four discrete couplings

Use the interacting shared-edge two-square Wilson graph with fixed raw spectators and retained product -I, under the unit-quaternion dimensionless conventions of the companion profile note. The derivative-residual method from LOCAL-RATIONAL-SHARED-EDGE-PROFILE-MONOTONICITY.md certifies the shape at four discrete couplings. The mean-one ground isolation argument remains valid for all these fixed cases because (t\le9/4) implies (m^2\ge1-2t/9\ge1/2). No values or asymptotics between these cases are inferred.

| t | Trial degree | floor of 10^12 × trial derivative lower bound | ceil of 10^12 × curvature error upper bound | Actual sign certified |
|---:|---:|---:|---:|:---|
| 1/4 | 6 | 75100579 | 10132 | yes |
| 1/2 | 6 | 300167171 | 3447935 | yes |
| 1 | 8 | 1196919137 | 5585405 | yes |
| 2 | 8 | 4728489911 | 16586329048 | no |
| 2 | 10 | 4728490162 | 231385584 | yes |

For each pass the actual positive vacuum amplitude increases strictly from either pole to the equator. Because its log derivative is well-defined (the actual ground state is positive), the Haar-relative density shares this radial monotonicity and the equatorial radial maximum is nondegenerate. The outcome does not imply that the normalized radial Lebesgue law has the same curvature, and does not provide a spectral-gap or continuum result. In particular at t=2 the degree-eight check remains inconclusive; the degree-ten full residual is needed for this bound.

Run `python3 verify_extended_rational_trace_monotonicity.py` with SymPy next to the two pinned companion scripts. Exact rational certificate arithmetic, bounds on complete residual (not Ritz agreement) and an explicit second-derivative norm bound are unchanged. A comparison or similarity of numerically computed profiles cannot replace these gates.
