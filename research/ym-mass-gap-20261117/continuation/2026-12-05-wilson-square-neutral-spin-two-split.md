# Squaring the temporal Wilson color pair: exact neutral covariance and a distinct spin-two term

December 5, 2026 UTC. Track A / D1. Base 55eb8b48208c49a680c42d2f0141d9a2f319610f. The [actual time-linked color pair](2026-12-05-wilson-two-time-electric-adjoint-insertion.md) itself propagates in spin one, not the physical neutral sector. This note tests whether its square contains usable neutral information. Use the same finite Wilson regulator and the same nonwinding interval \(1\le r\le N-2\).

## A positive comparison on the unchanged period

Put \(v_j=\operatorname{Im}G_j\), \(A_j=\beta|v_j|^2\), and \(Q_j=\beta(v_jv_j^{\mathsf T}-|v_j|^2I/3)\). For \(O\) the adjoint action of the original temporal transporter, the exact classical symmetric-tensor split is
\[
F_r^2=\tfrac13 A_0 A_r + \operatorname{tr}(Q_0\,O Q_r O^{\mathsf T}).
\]
The scalar \(A\) is central in the temporal face. \(Q\) is the real symmetric traceless tensor, spin two rather than spin one, and is transported all the way across the interval. There is no antisymmetric branch for a repeated vector. Use the Frobenius product (sum over all ordered index pairs). These are the ordinary SU(2) local charge sectors: compare [Philipsen–Wagner §3.4](https://arxiv.org/pdf/1305.5957) for the transfer and charge projectors. No novelty claim for that formalism or for the elementary tensor decomposition.

Use \(K=MCM\), \(T=K|_{\rm phys}\) as in the previous note. A symmetrized double left-output derivative of the real part of a unit quaternion gives \(-\delta_{ab}\operatorname{Re}G\). This term drops out of the traceless projection, giving the exact marked spin-two step
\[
 B_{ab}=\beta^{-1}M\left(X_{(a}X_{b)}-\frac{\delta_{ab}}{3}\sum_c X_c^2\right) C M.
\]
The derivatives are symmetrized before removing the trace and act only on the genuine kinetic kernel. Equivalently the unprojected kernel of \(B_{ab}\) is the unmarked kernel multiplied by \(Q_{ab}\). The exchange \(U,V\mapsto V,U\) yields \(G\mapsto G^{-1}\), so this even mark is self-adjoint, unlike the single color insertion. Let \(K_2\) be \(K\) on the spin-two isotypic subspace at \(x\), singlet elsewhere. The sequential Gauss pullback of the previous note then gives the term
\[
 S_2(r)= Z_N^{-1}\sum_{a,b}\|K_2^{(r-1)/2}B_{ab}\Pi_0 T^{(N-r-1)/2}\|_{\rm HS}^2>0.
\]
For strictness use \(M^{-1}\chi_2(U_{\partial p})\) on a simple spatial plaquette through \(e\) once. Here \(\chi_2\) is the highest-weight-two character, i.e. the **spin-one carrier on the link**, not the spin-two charge at the slice. The traceless symmetrized generators act nontrivially on that carrier: in a basis of \(X_3\) eigenvectors \(X_3^2\) is not proportional to the Casimir. Thus some \(B_{ab}\Pi_0\ne0\); positivity and injectivity of both relevant powers prove strictness. This gives an explicit term that is lost if the intermediate slice is projected only onto singlets.

On the other hand the central step \(B_A\) with kernel multiplied by \(A\) is self-adjoint on the singlet space. In the exact spectral basis of \(T\), the normalized neutral pair trace is a sum of nonnegative terms \(|(B_A)_{ij}|^2\lambda_i^{r-1}\lambda_j^{N-r-1}/Z_N\). Its diagonal alone is the second moment of \((B_A)_{ii}/\lambda_i\) under weights \(\lambda_i^N/Z_N\); the first moment is \(\langle A\rangle_N\). Jensen's inequality proves \(\operatorname{Cov}_N(A_0,A_r)\ge0\), without any assumption that \(B_A\) is positive semidefinite. Hence on the **same period**,
\[
\begin{aligned}
\langle F_r^2\rangle_N-\tfrac13\langle A\rangle_N^2
 &=\tfrac13\operatorname{Cov}_N(A_0,A_r)+S_2(r),\\
0\le \operatorname{Cov}_N(A_0,A_r)
 &\le 3\langle F_r^2\rangle_N-\langle A\rangle_N^2.
\end{aligned}
\]
This is baseline subtraction for the *square*, not the variance of \(F_r\), and not the subtraction of \(\langle F_r\rangle_N^2\).

## Scope, falsifiers, and decision

The inequality controls the connected covariance of one genuine **neutral** scalar temporal face if the centered square can be bounded. The spin-one first-moment estimate alone cannot do that. Independent isotropic centered directions of fixed nonzero length already have \(E F_r=0\) but \(E F_r^2=E[A_0]E[A_r]/3\); bounding the raw square has not paid even the disconnected part. As an obstruction to inferring an upper bound from a small first moment, two fixed-length independent fair signs multiplying a **common** isotropic unit vector also give \(E F_r=0\) but positive centered square entirely in the spin-two term. These are algebraic negative controls, not compact Wilson counterexamples. The actual Wilson spin-two contribution is strictly nonzero, but no fixed-physical-time upper estimate follows. A gapless comparator can satisfy these positivity statements. The full native signed stress source, which need not be this scalar face or a sum with nonnegative coefficients, cannot be inferred from this identity. No gain in the inverse-five-halves moment or claim of a physical spectral gap.

Separate internal referee review checked the signed-to-even change, derivative formula, link versus site representation, strict charged term and diagonal Jensen argument. The [fixture](verify-wilson-square-neutral-spin-two.mjs) ran 89,626 exact tensor/gauge/spectral checks and 1,024 numerical checks of the traceless derivative. Unsymmetrized mixed derivatives were not used: quaternion generators do not commute.
