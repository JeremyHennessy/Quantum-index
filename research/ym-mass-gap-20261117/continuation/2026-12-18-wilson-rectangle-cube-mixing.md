# Actual rectangle–cube mixing forces a quadratic split in the neutral Wilson band at Γ

December 18, 2026 UTC · Track A/C–D1. In the actual periodic compact SU(2) Wilson Hamiltonian on the even \(L\ge8\) cubic torus, the zero-slope \(E_g\) multiplicity matrix has a nonzero rectangle–cube entry of norm \(\sqrt2/48\) at state momentum \(\Gamma\). Thus **at least two** quadratic energies in that multiplicity block are genuinely distinct: their coefficient diameter is at least \(\sqrt2/24\). With the already-proved quartic source residual, transitions between its separated quadratic groups have bounded original dissipative inverse fifth at fixed regulator and period-uniform cooling. A possible remaining repeated quadratic level is not excluded, and this is not physical weak-coupling control.

## 1. Exhaustive local lookup and exact Haar coefficients

Use the actual \(K=-\frac12\sum_e\Delta_e\), \(W=\sum_p\operatorname{Tr}U_p/2\), \(H=K-uW+3Vu\) and \(A=PWRWP\), with \(R=(9-K)^{-1}\) restricted to the complement of the bare \(K=9\) cluster (zero on that cluster). [Kato's perturbation method](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf) and the [Wilson diagonal derivation](2026-12-18-wilson-six-loop-quadratic-diagonal.md) give this coefficient in the genuine analytic transport. On the zero-slope space the next compression does not change the quadratic matrix. Any vacuum subtraction is scalar and cannot affect this coupling.

Fix a chair in one unit cube. Link-center parity requires that the rectangle and chair share at least two edges, and that two plaquette boundaries have symmetric difference exactly \(C\triangle R_{\rm rect}\). All such rectangles lie within two coordinate steps of the reference cube: each has a shared vertex and side lengths two and one. At period \(L\ge8\) this local configuration lifts uniquely with the chosen shared coordinates; in each coordinate the possible relevant support lies within \([-2,3]\) around the unit cube. Any witness face exposes at least three of its edges in the symmetric difference, placing it within the same local bounds. Thus the finite enumeration has no missing periodic or distant witnesses.

The exact algorithm lists the twelve chair edge sets, every ordered long/short rectangle in the bounding region, and all possible plaquette pairs. To reproduce the lookup, take one edge of the difference: one of the faces has to contain that edge, then its partner is uniquely determined by symmetric difference of edge sets. Reject duplicate witnesses. The complete table per reference cube is:
\[
\begin{array}{c|c|c|l}
\text{omitted chair edge parallel to rectangle}&
\text{two intermediate parity lengths}&\text{pairs}&\text{coefficient}\\ \hline
\text{long}&4,8&48&0\\
\text{short}&4,8&24&0\\
\text{short}&4,10&24&1/96\\
\text{normal}&-&0&-
\end{array}
\]
Each qualifying pair has exactly one unordered witness. In the short (four-edge) order both products have distinct shared three-edge paths, hence the doubled paths must be singlets, and both reduce to one quarter of the same square character. In the reverse eight-edge order each product has just one doubled link, distinct from the other, and the resulting eight-link contour is a single cycle. Both give a quarter-character in that representation. The two overlaps are \(1/16\); \(K=6\) and \(12\) give reciprocal denominators \(1/3\) and \(-1/3\), yielding exact cancellation.

In the reverse ten-edge order no paths are doubled. A representative with long axis \(x\) and short axis \(y\) has the chair on the two faces \(x=0,z=0\), the rectangle composed of the \(z=0\) face and its \(x<0\) coplanar neighbor. The flip shared edge and the complementary three-edge routes of the three faces give the same four-route trace contraction as the [cube hopping calculation](2026-12-18-wilson-neutral-cube-hopping.md), of value \(1/16\); integration of two independent routes supplies \(1/2\) each and leaves a normalized fundamental trace square. All 24 nonzero configurations are signed axis images of this representative: cube symmetries are transitive on an omitted edge and a different chosen axis, and the lookup finds exactly one rectangle for each such choice. The two denominators are now \(1/3,-1/6\), giving the claimed \(1/96\). No common doubled link is present in any of the matched products, so this off-diagonal computation does not drop an available adjoint common channel.

## 2. Reduce the actual Γ block

Use normalized translation-constant vectors: rectangles have six ordered types \(a_{ij}\) for long axis \(i\), short axis \(j\); the cube even kernel has coefficients \(b_j/2\) on each of four omitted-edge slots of direction \(j\), with \(\sum_j b_j=0\). The latter normalization is exact. For each fixed ordered rectangle type \(i,j\) the 24 surviving edges count supplies four entries per cube, exactly one for each chair slot of direction \(j\), across the translated rectangles. Summing the normalized states cancels their common volume factor. The matrix from the rectangle space to the surviving even cube copy is precisely
\[
 a\longmapsto \frac1{48}P_E \left(\sum_{i\ne j}a_{ij}\right)_{j=1}^3,
 \qquad E=\{b:\sum_j b_j=0\}.
\]
On the rectangle copy \(a_{ij}=b_j/\sqrt2\) this is \((\sqrt2/48)b\), while the orthogonal complement of that copy is killed by this mixed block. Odd cube components cancel because the four sign slots per direction have identical weights. The two rectangle copies may still mix among themselves from other entries.

Choose normalized \(b\) and the corresponding normalized short-axis rectangle vector and cube vector. Their two-dimensional principal matrix has off-diagonal entry \(\sqrt2/48\); its spectral diameter is at least \(2\sqrt2/48\), independent of both unknown diagonals. The min–max principle bounds the full \(E_g\) multiplicity matrix's diameter from below by that of this restriction. Thus after removing the repeated representation degeneracy, its coefficient has at least two groups. For sufficiently small \(u\) in a fixed box, the overall extreme-group Bohr separation at \(\Gamma\) is at least \((\sqrt2/48)u^2\) by convergence of the quadratic matrix. This does not give a lower bound on **every** gap or on any source matrix element. Between distinct quadratic groups the exact [center-even source theorem](2026-12-18-wilson-six-loop-center-even.md) bounds the original dissipative inverse fifth uniformly as \(u\to0\) and in the original thermal period, at this fixed regulator. No forward bound follows from this.

## 3. Limits and next test

The result closes the possibility that all three copies have the same quadratic energy at \(\Gamma\). An arbitrary remaining diagonal and rectangle mixing cannot undo the exhibited spectral diameter, but may leave a double eigenvalue. Moreover a single momentum fiber does not measure the spatially integrated low-frequency response. Necessary next checks are the remaining actual \(\Gamma\) entries (or a decisive nondegeneracy test) and the genuinely physical-scale uniform source estimate. Maxwell and hidden-state controls, weak-coupling calibration and the full stress inverse moment remain unpaid. This is not a physical mass gap.

[Exact bounded geometry and multiplicity replay](verify-wilson-rectangle-cube-mixing-2026-12-18.mjs) checks 534 assertions, including all qualifying witness classes, omitted-edge directions and the nonzero squared singular value \(1/1152\). The overlap and spectral assertions rely on the analytic Haar contraction and min–max, not a numerical eigengap.
