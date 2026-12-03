# Arbitrarily repeated even Wilson links retain a Haar component on an area scale

**2026-11-30. Uniform conditional statement at the pinned SU(2) logarithmic coupling. No assertion that a useful surgery cut occurs in the full pairing sum.**

The [quadratic Haar surgery](2026-11-30-doubled-link-haar-surgery.md) uses the exact one-link covariance and applies to twice-traversed links. Arbitrarily high **even** occurrence has a weaker but positive all-strength device. Its scale is area, not a long one-dimensional path.

## The exact heatbath minorant in the even sector

Fix an independent set D of ordinary inner or exterior Wilson links, avoiding the mark, with no plaquette containing two selected links. Condition on everything other than D. Each conditional law has density \(e^{z_e t_e}/Z_1(z_e)\) relative to Haar on S³, \(t_e=\widehat v_e\cdot q_e,\ 0\le z_e\le6\beta\). Candidate word products in which *each* selected link is read an even number of times are invariant under the individual sign changes \(q_e\mapsto-q_e\), including inverse uses. Thus replace each density in the expectation by its even average
\[
 p_e^{\rm ev}(q)=\frac{\cosh(z_e t_e)}{Z_1(z_e)},\qquad
 Z_1(z)=\int_{S^3}e^{zt}\,dq .
\]
It has exact Haar mixture weight \(\epsilon_e=1/Z_1(z_e)\ge e^{-6\beta}\). Its remainder is a positive probability density after rescaling, except at z=0 where the law is exactly Haar. The mixture labels can be sampled independently once the other fields are fixed. This is an even-observable identity, not an actual heatbath coupling of all gauge observables. For unrestricted observables the uniform minorant can be only \(e^{-z}/Z_1(z)\), which carries a different exponent.

The even one-link floor is sharp without any degree restriction: the minimum of its density is achieved at the equator \(t_e=0\), and a neighborhood of that equator has positive Haar measure. Equivalently a comparison against arbitrary even bounded test functions can distinguish any larger claimed uniform Haar minorant. The earlier tilted sphere asymptotic gives \(Z_1(z)\sim\sqrt{2/\pi}\,e^z z^{-3/2}\), hence \(\epsilon(z)\sim\sqrt{\pi/2}\,z^{3/2}e^{-z}\). There is no universal polynomial-in-1/β one-link minorant for this all-degree problem by this method. Low fixed polynomial degree can behave better, as the quadratic identity already shows.

## Why the exponent leaves room at physical seam area

The pinned normalization is essential. The [matrix gauge price](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/MatrixGroup.lean#L110-L115) is \(1-\mathrm{Re\,Tr}/\mathrm{repDim}\), and [physical colors](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/Colors.lean#L45-L75) use the same normalized trace form. In the defining SU(2) representation, the imaginary quaternion generators \(i,j,k\) are orthonormal in this form and \([i,j]=2k\) cyclically. Thus each \(\mathrm{ad}_i^2\) has trace −8; the [pinned adjoint trace definition](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Gauge/Colors.lean#L179-L182) gives \(C_A=8\). [RawAxis](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Pert/Asymptotics/RawAxis.lean#L13-L24) therefore gives the actual bare slope \(2b_0=11/(3\pi^2)\) against \(\log(1/a)\) (the [schedule scale](https://github.com/yang-mills-group/OpenAI-YM-20261028/blob/3456e5e75cf8d4cd558955a5c7638fba2d68f464/YM/Lattice/Scale.lean#L99-L115)). In particular \(6\beta=(22/\pi^2+o(1))\log(1/a)\), uniformly in the admitted periods under that running bound. When comparing two bare couplings under the same leading slope, the same statement holds for their maximum.

A designated candidate set in a fixed physical three-dimensional boundary patch with at least \(c a^{-3}\) eligible even links contains at least \(c a^{-3}/19\) independent ones by the prior degree-18 conflict bound. Conditional on off-set fields, the number of Haar labels in such a selected set dominates a binomial with mean at least
\[
 \mu\ge(c/19)a^{-3}e^{-6\beta}
       =a^{-(3-22/\pi^2)+o(1)},\qquad 3-22/\pi^2\approx0.770934 .
\]
Thus the probability of no Haar label is at most \(e^{-\mu}\), and the probability of fewer than \(\mu/2\) labels at most \(e^{-\mu/8}\), uniformly before and after averaging the other fields. A chain of only order \(a^{-1}\) links does not receive this conclusion from this minorant. More generally the same adequate condition is a designated count exceeding \(a^{-22/\pi^2-\delta}\) for fixed δ>0.

What these labels can buy is governed by the algebraic surgery, not by the count alone. For example if a bounded even term is Haar-centered in every member of the designated independent set as a function of the other links, the first Haar label kills it, and its marked expectation is bounded by \(\mathbb E_I|Y|e^{-\mu}\). More generally, if every choice with a Haar label produces the **same** reference observable of the remaining fields, the earlier conditional surgery error bound applies with this probability. Many repeated Wilson words have nonzero singlets, so the equality or centering cannot be presumed. No qualifying area-size surgery condition has been shown for the actual unresolved overlapping-loop sum. The result verifies that the true running coupling leaves enough *possible* even resets on a wide interface, not that they control the normalized trace or the mass gap.
