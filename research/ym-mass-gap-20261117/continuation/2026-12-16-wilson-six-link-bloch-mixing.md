# The six-link rectangle–cube coefficient loses rank away from the zero-momentum rest block

December 16 UTC · Track A C/D1 · homogeneous compact SU(2) ordered Wilson Hamiltonian in fixed spatial units, even periodic \(L\ge8\). This is an exact all-input-momentum result for the quadratic coefficient in the bare zero-first-slope group. The measured signed source is still spatially uniform (no external momentum transfer).

The [zero-momentum coefficient](2026-12-16-wilson-six-link-rest-block.md) cannot be extended to a full Brillouin-zone quadratic separation. At cubic corners \(k=(\pi,\pi,\pi)\) the rectangle–cube mixing is exactly zero and all six rectangle slots have the same quadratic coefficient. At **every** \(k\), there are at least three unmixed rectangle combinations at this order. These properties follow from the signs of the actual retained Bloch paths, not a degeneracy of an arbitrarily assigned model. They do not prove a nonzero signed line inside the higher-order corner cluster.

## 1. The same four Wilson witnesses now carry phases

Use the exact \(C_2=PWRWP\) and normalized loop basis of the previous note (one coefficient \(c=1/96\) per surviving 4/10 channel, the remaining rectangle/cube paths cancel). Center the rectangle of long direction \(i\) and short direction \(j\) at its geometric center; let \(h\) be the third axis. The surviving targets are exactly the four chair slots belonging to the cube edges of short direction \(j\), indexed by the signs \(s_i,s_h\in\{\pm1\}\) of the **omitted edge's** other two coordinates inside its own cube. Crucially the displaced cube centers are offset by \(s_i/2,s_h/2\), with the **same** signs. For example in the canonical \(xy\) rectangle the target anchors and omitted vertices are
\[
 (1,0,-1):(1,3),\quad(1,0,0):(5,7),\quad
 (0,0,-1):(0,2),\quad(0,0,0):(4,6),
\]
where vertex bits are \(x,y,z\) from the least significant bit. The rectangle center is \((1,1/2,0)\), and the cube-center offsets verify the same-sign rule. Axes can be permuted by exact cubic symmetry. Exchanging the long and normal directions \(i,h\) therefore leaves the column in this short-axis chair basis **identical**, not complex conjugate. A change of Bloch coefficient convention conjugates the whole answer, with no effect on ranks or singular values.

Consequently the antisymmetric rectangle vector in the two orientations with common \(j\) has zero cube coupling. Its rectangle-to-rectangle off-diagonal quadratic coefficient was already proved to be zero at the level of individual translated loops: the 4/8 cancellation is independent of \(k\). All six rectangle diagonals are the same \(D_L\) by homogeneous cubic and translation symmetry. This gives \(D_L\) as an eigenvalue of quadratic multiplicity at least three in every input-momentum fiber.

## 2. Projection to the cube's actual zero-slope kernel

For fixed short axis \(j\), denote by \(u_j\) the constant vector in its four chair slots, and by \(v_j=u_j-\sum_a u_a/3\) its projection onto the even two-dimensional zero-slope cube space. The odd four-slot parity functions \(s_i,s_h\) belong to the odd kernel. The local even parity function \(s_i s_h\) is orthogonal to every \(v_a\), so is removed by the exact incidence projection. These are statements about the *local coefficient basis*, not a claim that inversion acts within each generic momentum fiber.

Define \(C_i=\cos(k_i/2),\,S_i=\sin(k_i/2)\). Expanding the four phases \(\exp(i(s_i k_i+s_h k_h)/2)\), their projected vector is
\[
  A_j v_j+ i\,o_j,\qquad
  A_j=C_iC_h,\qquad o_j=S_i C_h s_i+C_i S_h s_h .
\]
Here \(\|o_j\|^2=4 d_j\), \(d_j=S_i^2 C_h^2+C_i^2 S_h^2\). The odd \(o_j\)'s for different \(j\)'s are orthogonal because the slot groups are disjoint. The three normalized symmetric rectangle vectors (two orientations per short axis) carry the factor \(\sqrt2 c\) in their coupling columns. Since \(\langle v_i,v_j\rangle=4(\delta_{ij}-1/3)\), the Gram matrix of these three columns is exactly
\[
  8c^2\big[\operatorname{diag}(A)P\operatorname{diag}(A)+\operatorname{diag}(d)\big],
  \qquad P=I-\tfrac13\mathbf1\mathbf1^{\mathsf T}. \tag{1}
\]
The lower crossed block at this order is its adjoint. This computation is independent of the uncomputed general-momentum cube-to-cube quadratic matrix.

At \(\Gamma\), (1) gives rank two with the earlier two equal nonzero singular values. In the interior \(|k_i|<\pi\) it has rank three outside \(\Gamma\): the even term has a one-dimensional kernel whose components are all nonzero, while at least one \(d_j>0\) whenever \(k\ne0\). At \((\pi,0,0),(\pi,\pi,0),(\pi,\pi,\pi)\) the ranks are respectively three, two, and zero. In particular the coupling supplies no uniform positive least singular value. At small \(k\), the smallest eigenvalue inside the bracket in (1) is \(|k|^2/6+O(|k|^4)\): the zero eigenvector at \(k=0\) is \(\mathbf1/\sqrt3\), \(\sum_j d_j=|k|^2/2+O(|k|^4)\), the even term contributes only \(O(|k|^4)\) in this vector, and the other two Gram eigenvalues are one separated at \(k=0\). The new singular value is \((2c/\sqrt3)|k|+O(|k|^3)\).

## 3. Implication for the true band, and what still needs proof

As in [the previous true-band justification](2026-12-16-wilson-six-link-rest-block.md#3-transport-to-the-actual-spectrum), the actual zero-slope band matrix agrees with its quadratic coefficient with \(O(g^3V^3)\) energy error under the controlled \(g\le c_0V^{-3}\) path. In particular at each corner with all coordinates \(\pi\), at least six real physical eigenvalues in the fiber lie within that error of the same \(9+g^2D_L\); at any momentum there are at least three eigenvalues near it. For example these spreads are \(o(g^2)\) if \(gV^3\to0\). This only upper bounds spacings: exact degeneracies, diagonal source behavior, or different selection rules still may remove the positive-frequency lines. It cannot invalidate or prove a \(c g^2\) **source** exclusion beyond the established \(\Gamma\) block. Higher-order signed source terms and little-group multiplicities in the unmixed sectors are the next decisive test, not another lower bound on a singular value that is exactly zero at corners.

This is an exact finite-regulator mechanism test, consistent with Maxwell-like/gapless spectra, hidden states and surviving neutral transmission. It does not assess physical source normalization, the inverse-5/2 moment, or a common spectral threshold. [Münster’s effective transfer work](https://www-library.desy.de/preparch/desy/postpr/1985/desy85-007.pdf) provides prior strong-coupling context; no general priority claim is made.

[Independent fixture](verify-wilson-six-link-bloch-mixing-2026-12-16.mjs) reconstructs the actual coordinates of all four contributing targets from the edge-set geometry, compares their phases to (1), and tests the six rank control cases.
