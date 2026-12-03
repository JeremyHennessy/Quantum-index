# An embedded cube keeps both Wilson comparison responses independent of the destination volume

**2026-11-30. Exact finite Wilson identity. Response support reduced; no decay rate.**

The [unequal-period normalized comparison](2026-11-30-unequal-seam-projective-trace.md) separated geometrical changes from bare coupling changes. A direct embedded-complement construction controls the number of faces in **both** legs independently of the destination size. It avoids accumulated transverse seams from four successive joins.

## One marked cube, one unmarked complement

At common lattice step a, let n and n' be the starting and destination side lengths in cells, with n' > n ≥ 3. Embed the n⁴ vertex cube \(I=\{0,\ldots,n-1\}^4\) in the periodic n' box. Use all destination links, plus a separate old bank of wrap links internal to I that end at the opposite side of I. Inactive links are integrated against probability Haar. Define four sets of plaquettes:
- B: destination plaquettes with all vertices in I, common internal faces of the old cube and the destination;
- E: destination plaquettes with every vertex outside I;
- A: destination plaquettes with some but not all vertices in I;
- W: old small-period wrap plaquettes, using the separate wrap bank, including corner faces that use it in both directions.

The old n-period lattice faces are exactly B∪W. The destination faces are B∪E∪A. They are distinct as face labels, even when n'=n+1. The complement with its E faces is allowed to have a free boundary; it need not itself be a torus or a union of independent face regions.

At the outset put \(\beta_1\) on B and W, \(\beta_2\) on E, and zero on A. The marked n-cube law is exactly the old torus at its actual coupling: B∪W uses only links on the original vertex set (including the old bank), and E only links with both endpoints outside. Both are independent of inactive links that connect the regions. If the stencil of both reflected spatial-difference packets is embedded without a wrap, its expectation is unchanged by initializing this entire exterior at the destination coupling. Every face is a gauge-invariant closed loop, so one can continuously remove W and turn on A while holding B and E fixed. Then retune B from \(\beta_1\) to \(\beta_2\). The endpoint is exactly the new torus, with unused old wrap links integrating to one.

## Exact counts and a signed projective comparison

For any coordinate pair there are \((n-1)^2n^2\) internal faces and \((n+1)^2n^2\) destination faces touching I at all: each of the two directed unit intervals has n+1 start coordinates that intersect the old coordinate block, and the other two coordinates have n choices each. This works for n'=n+1, since \(n+1=n'\) along varying coordinates in that case. Subtract to find
\[
 |A|=24n^3,\quad |W|=6n^4-6n^2(n-1)^2=12n^3-6n^2,\quad
 |B|=6n^2(n-1)^2 .
\]
Thus the geometrical response is over O(n³) faces and the coupling response over O(n⁴), neither depending on n'. In particular A and W remain near the original cube boundary even at very large destination widths.

Use the same fixed raw signed packet product \(Y=X_S-R_1 X_0\) and raw separated destination calibration \(c_2>0\) as in the earlier comparison. For the seam path let A coefficients be \(\theta\beta_2\), W coefficients \((1-\theta)\beta_1\). For the retune path let B coefficients be \(\beta_1+t(\beta_2-\beta_1)\), with A,E at \(\beta_2\) and W removed. Write \(V_F\) for the sum of normalized plaquette traces on a face set F. Exact differentiation of the normalized Wilson expectations gives
\[
 c_2 (R_2-R_1)
   =\int_0^1 \mathrm{Cov}_{\theta}(Y,\beta_2 V_A-\beta_1 V_W)\,d\theta
     +(\beta_2-\beta_1)\int_0^1\mathrm{Cov}_{t}(Y,V_B)\,dt .
\]
There is no intermediate calibration division, gauge breaking, or additional normalization. No UV-uniform bound on the responses divided by c₂ is asserted. Localization is in the deformation, not a bound on correlations propagating out of the embedded region. The coupling response still includes the interior close to the marks and cannot be discarded using their separation from the seam.

## What the actual history estimates do pay

The pinned [History recurrence and selected endpoint](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L218-L239) give a common level-zero bar, and at every stage m the absolute departure from the common one-loop increment is bounded by drift_(m+1). Subtracting the two trajectories and telescoping yields
\[
 |\beta_{N,p'}-\beta_{N,p}|\le 2\sum_{m<N}\mathrm{drift}_{m+1}
 \le 2\sum_{m<N}\frac{\log L_m}{J(m+1)^2}
 =o\!\left(\log(1/a_N)\right).
\]
The second inequality and J→∞ follow from [Calendar.Fits](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/RG/History.lean#L97-L115); for the last step split off a fixed number of stages then use an arbitrarily small uniform bound on the remaining weight. The estimate is uniform over p,p' but carries no period modulus, and does not imply \(|\beta_{N,p'}-\beta_{N,p}|\to0\) at fixed distinct periods. Different admitted early residuals are enough to defeat that implication at the level of the inequalities alone. That is not an assertion about which residuals the actual unique tuning realizes.

Five independent face enumerations, including n'=n+1 and n'≥4n, reproduce the geometry counts. The next question can now be posed locally: bound the signed calibrated seam response uniformly in destination volume, and separately control the response to a coupling defect in the original cube (or show stronger period dependence of the actual tuned increments). This identity does neither, and is not a mass-gap estimate.
