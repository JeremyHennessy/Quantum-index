# Homogeneous Wilson rest source: parity pays the complete quadratic-frequency sector

December 13, 2026 UTC · Track A C/D1 · exact base ffe03242c66ea6ac469e1844991a6d0c5de426f6 · actual shared-edge compact SU(2) graph, ordered time-continuum, unchanged original Gibbs period.

**Result.** For the literal signed ordered rest source \(S=K-gV\), every true low-band thermal transition in a single-center-parity kinetic cluster has eighth-order, not merely fourth-order, weight, uniformly over those clusters and their original Gibbs inputs at fixed global small magnetic ratio. The actual homogeneous two-square graph has infinitely many qualifying hot clusters. Its whole shell at \(138\Delta\) supplies a genuinely coupled reflection-even positive line at \(\omega=(138758/1786785)g^2/\Delta+O(g^4/\Delta^3)\), whose complete source amplitude is \(31 g^4/(220540320\sqrt{210}\,\Delta^3)+O(g^6/\Delta^5)\). All original electric link weights and both magnetic couplings are equal. In sectors with a separated second-order eigenvalue there is also an explicit source-weighted inverse-frequency estimate. This pays a real softer family than the earlier order-\(g\) benchmark, but the parity-mixed clusters and native interacting limit remain open.

## 1. Exact center sign and all-hot normalized bound

Let \(K_0=K/\Delta\) have integer compact electric eigenvalues on the whole physical Gauss Hilbert space, \(V=v_0 I+U\) with finite \(\|U\|=M\), and write \(x=g/\Delta\). The scalar \(v_0\) changes neither offdiagonal source nor normalized thermal weights. Use \(L(x)=K_0+xU\) to describe the shifted Hamiltonian. Assume there is a unitary involution \(J\) with \([J,K_0]=0\) and \(JUJ=-U\). This is an actual center multiplication, not an electric occupation cutoff. For a chosen whole kinetic eigenspace \(P=P_\lambda\) assume \(JP=\pm P\), or impose the same assumption in a genuinely reducing symmetry sector. On other shells it need not hold. If \(M=0\) the claims are trivial.

For \(|x|M\) below a fixed small absolute constant every true sub-half-spacing positive transition stays within one original cluster. Define its exact Riesz projection \(P_x\) by the circle of radius \(1/2\) around \(\lambda\), and the canonical isometry for real \(x\)
\[
  \Omega(x)=P_xP(PP_xP)^{-1/2},\qquad
  A(x)=\Omega(x)^* L(x)\Omega(x),\qquad
  C(x)=\Omega(x)^*\Omega'(x).
\]
All estimates here are independent of \(\lambda\) and cluster dimension. To see this directly, at complex \(|x|M\le1/16\) the resolvent series on the circle gives \(\|P_x-P\|\le 2|x|M/(1-2|x|M)<1/2\). The analytic adjoint continuation is \((PP_xP)^{-1/2}PP_x\), not complex conjugation of \(x\). The bounded contour for \((L(x)-\lambda)P_x\) has integrand \((z-\lambda)(z-L(x))^{-1}\); it pays the norm of \(A(x)-\lambda P\) without putting an operator norm on the unbounded \(K_0\). The same contours construct the derivatives in graph norm of \(K_0\) for each shell; differentiations on the finite cluster are legitimate domain statements. On a smaller uniform disk the isometry, its analytic left inverse and the derivative divided by \(M\) have absolute bounds.

The exact symmetry gives \(A(-x)=A(x)\), \(C(-x)=-C(x)\). There is no linear connection term: write \(\Omega=P+x\Omega_1+x^2\Omega_2+\cdots\); \(P\Omega_1=0\), \(P\Omega_2\) is self-adjoint, and \(2P\Omega_2+\Omega_1^*\Omega_1=0\) by normalization and the positive polar factor. Thus \(C'(0)=0\). Cauchy bounds on the uniform disk give, with absolute constants, \(A-\lambda P=x^2 A_2+x^4 A_4+O((M|x|)^6)\) and \(\|C\|\le C_0 M^4|x|^3\). Write \(\Phi=\Omega^*U\Omega\). Exact differentiation using \(L\Omega=\Omega A\) gives
\[
                 A'=\Phi+[A,C].
\]
The commutator has size \(O(M^6 |x|^5)\) from these uniform estimates. Therefore
\[
 x\Phi-2(A-\lambda P)=2x^4 A_4+O((M|x|)^6).
 \tag{1}
\]
The remainder also follows by differentiating the convergent even power series on a smaller disk; it is not a derivative of an unspecified big-O. Since unequal-energy entries of the full physical \(S\) are exactly \(-2g U\), the diagonal subtraction \(2(A-\lambda P)\) in (1) is harmless. The complete sub-half-spacing squared source weight from these clusters is at most
\[
 C_1 \Delta^2(M|x|)^8 \frac{\sum_{n\ \text{in qualifying clusters}}e^{-B E_n}}{Z_B}.
\]
This is the positive oriented source with the unmodified physical partition \(Z_B\) over *all* states at period \(B>0\); each column bound is used before averaging. Mixed-shell contributions are not silently claimed or discarded from the partition. Equal-energy weights do not enter this bound and are not reclassified as very small positive lines. A balanced midpoint can only lower the positive band weight. If the source has a prescribed common density multiplier, square that multiplier throughout.

More explicitly, let the second-order block \(A_2\) be simple in the reducing sector used for a selected column, separated by \(\eta>0\) there. In the exact variable \(y=x^2\), \(D(y)=(A(x)-\lambda P)/x^2\) is analytic at zero. For \(\|D(y)-D(0)\|\le\eta/4\), the selected eigenvector \(v_n(y)\), in a parallel phase, satisfies
\[
 \|\partial_y v_n\|\le 2\|D'(y)\|/\eta,\qquad |\omega|\ge\Delta x^2\eta/2
\]
for other levels in that sector. The derivative bound follows by solving the exact differentiated eigenvalue equation on its perpendicular complement, and the frequency bound from self-adjoint eigenvalue variation. Differentiating the actual physical eigenvector \(\Omega(x)v_n(x^2)\) and the full eigenvalue equation gives
\[
 \sum_{m:\ \omega\ne0\ {\rm in\ sector}}
    \frac{|S_{mn}|^2}{|\omega|^2}
 \le 4 x^2\big(2|x|\|\partial_y v_n\|+\|C(x)\|\big)^2
 = O_{M,\eta}(x^4)
 \tag{2}
\]
for within-cluster outputs; signs of \(\omega\) do not affect it. For the oriented positive subset, the extra inverse half-power costs at most \((\Delta x^2\eta/2)^{-1/2}\). This yields \(O_{M,\eta}(\Delta^{-1/2}|x|^3)\) for the order-\(5/2\) weighted column. It controls a genuine interacting frequency, not a Casimir assigned to that frequency. No uniform \(\eta\) across all shells and no bound for a multiple \(A_2\) level is inferred.

## 2. Actual homogeneous two-square realization

As in the [full homogeneous rest-shell construction](2026-12-13-wilson-homogeneous-quartic-rest.md), collapse the two length-three exclusive chains by Gauss integration. The physical spin-network space has one vector per triangle/parity-admissible triple \((j,k,\ell)\), energy \(3c_j+3c_k+c_\ell\) in units of \(\Delta\), \(c_j=j(j+2)\). Both faces meet the common link. Multiplying that link by the nonidentity center element gives \(J=(-1)^\ell\) and changes the sign of both fundamental plaquette characters, so \(U=-\chi_1(A)/2-\chi_1(B)/2\) is odd as used above. Modulo four \(c_r\) is zero for even \(r\), three for odd \(r\); the triangle parity is \(\ell\equiv j+k\bmod2\). Consequently kinetic numerator \(2\bmod4\) forces \(j,k\) odd and \(\ell\) even. These entire shells, extending to arbitrarily high common energy (take \(j=k\) any odd number and \(\ell=0\)), satisfy (1). The known \(96\Delta\) mixed shell is not among them and keeps its order-\(g\), quartic-weight line. An odd-in-coupling spectral symmetry does not give the even-branch result in a mixed shell.

At \(\lambda=138\) the *entire* actual shell is
\[
 a=(1,5,4),\quad b=(3,3,6),\quad \bar a=(5,1,4).
\]
Enumerate \(3c_j+3c_k\le138\), \(|j-k|\le\ell\le j+k\) in parity steps. Swapping the two faces reduces the exact operator, so take \(a_+=(a+\bar a)/\sqrt2\), \(b\) in its true even sector. Define \(R=Q(K_0-\lambda)^{-1}Q\), \(Q=1-P\), and in dimensionless units
\[
 W=PURUP,\quad W_2=PUR^2UP,\quad
 T=PUR\,U_Q R\,U_Q RUP,\qquad U_Q=QUQ.
\]
Both W and \(W_2\) are diagonal in the original three label states: two moves cannot connect their exclusive colors. Reflection preserves the \(a,\bar a\) diagonals. The two even \(W\) values are \(w_a=1142/15015\), \(w_b=-4/2499\), with difference \(\gamma=138758/1786785>0\).

For clarity the fourth-order calculation can be done by the exact on-shell Schur equation. If \(L\psi=(\lambda+z)\psi\), its \(P\)-part \(u\) obeys
\[
 z u=-x^2 W u-x^2 z W_2u-x^4 T u+O(x^6)
\]
since \(z=O(x^2)\); odd products between fixed-parity states vanish exactly. The signs follow by expanding \((K_{0,Q}-\lambda+x U_Q-z)^{-1}\), keeping lower as well as upper virtual energies. The positive polar frame satisfies \(P\Omega=P-\tfrac12 x^2 W_2+O(x^4)\), since its first tail is \(-x RUP\) and \(P\Omega\) is positive. The diagonal correction cannot create a fourth-order offdiagonal when \(W,W_2\) are both diagonal; equivalently \(A_4=-T+\tfrac12(W_2W+WW_2)\). This identifies \((A_4)_{ba_+}=-T_{ba_+}\) in the exact shell scheme, not a cut-down two-state Hamiltonian. The pulled-back exact even eigenvectors tend to \(a_+,b\) with error \(O(x^2)\) in the polar shell (their actual exterior tails are \(O(x)\)) because their \(A_2=-W\) split is simple. Equation (1) hence gives the leading unequal-energy amplitude \(4\Delta x^4|T_{ba_+}|\) with \(O(\Delta x^6)\) error.

## 3. Nonzero four-step virtual coefficient, exact and independently checked

Use a basis with the **same real trivalent invariant tensor at both endpoints**, and orient the three collapsed edges together. The half trace on a face is the matrix coefficient of the normalized fundamental singlet on the two touched edges. Tensor the old network with it and decompose using the one-edge unitary Clebsch–Gordan maps. At each endpoint the same real overlap with the next unique invariant appears, hence the product is its square with positive dimension factors. Thus the fundamental half-trace entries in this specific graph are nonnegative in this basis (the entries of \(U\) nonpositive). No such phase assumption is used for a generic cubic multivertex magnetic network.

Let \(D(t)=(j+1)(k+1)(\ell+1)\). For a permitted move touching \(j,\ell\) and leaving \(k\) fixed, the exact matrix entry of \(U\) is \(-N(k+1)/(2\sqrt{D(t)D(t')})\). The nonnegative integer \(N\) is the appropriate one of the four normalized edge-fusion numerators of [the prior direct derivation](2026-12-13-wilson-homogeneous-quartic-rest.md#2-exact-signed-virtual-paths-through-the-full-complement). In a path these radicals telescope: intermediate \(D(t_i)\) are ordinary integer denominators, leaving one fixed radical \(\sqrt{D(a)D(b)}\). All four-hop paths from \(a\) to \(b\) change \(j\) twice upward, \(k\) twice downward and \(\ell\) net two upward. There are twenty admissible paths avoiding the whole original shell at the three intermediate stages. Nine terms are negative from signed resolvents. Before the endpoint radical their exact sum is \(31/220540320\), not zero. The reflected contributions agree. Consequently
\[
 |T_{ba_+}|=\frac{31}{882161280\sqrt{210}},\quad
 \omega=\gamma\,g^2/\Delta+O(g^4/\Delta^3),\quad
 |S_{ba_+}|=\frac{31}{220540320\sqrt{210}}\,g^4/\Delta^3+O(g^6/\Delta^5).
\]
These are true interacting eigenstates with both spatial faces present at the same strictly positive coupling. If an odd-reflection level coincides exactly with an even one, these even states still contribute to the positive basis-independent spectral sum. In the unchanged original Gibbs law the oriented selected weight is the square of this amplitude times \(e^{-138 B\Delta}/Z_{B,0}\,(1+o(1))\); the min–max bound and compact heat trace justify partition convergence. This proves sharpness in order of the all-qualifying eighth-order band upper on a line at frequencies genuinely below the previously resolved order-\(g\) line. For this line the order-\(5/2\) cost is \(O(g^3)\) at fixed \(\Delta,B\), not a divergence.

## 4. Verification, comparison and remaining physical barrier

The [portable verifier](verify-wilson-center-parity-quadratic-frequency.mjs) enumerates the whole shell, directly checks all touched normalized move strengths via finite Wigner magnetic-number sums independently of the numerator rule, and sums the exact signed rational virtual paths both explicitly and by a separate folded Schur recurrence. The computation checks 642 signed fusion entries against Wigner sums and 2480 hot-center congruences. It is the proof, not a finite trace truncation, that retains all common thermal states. Generic direct rotation and projection-based analytic perturbation are classical ([Bravyi–DiVincenzo–Loss §§2–3](https://arxiv.org/pdf/1105.0675), [Kato, Ch. II §6](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf)); the exact all-hot source cancellation, physical center criterion and genuine frequency-dependent witness are the limited Wilson additions here. Normalized Wigner conventions are consistent with [DLMF §34.2](https://dlmf.nist.gov/34.2). This is an internal derivation, not an external priority claim.

The actual mixed-parity thermal sectors can remain soft. The cutoff in global perturbation size does not survive the native logarithmic-coupling full lattice and gives no ambient fixed-distance or connected-volume estimate. A scalar center relation cannot replace physical calibration of the original moving-cone stress. Maxwell and log-soft spectra, hidden states, rare normalization and coherent neutral transport stay valid adverse controls; the tuned inhomogeneous crossing is not absorbed into the present symmetry. This advances C/D1 in a genuine softer labeled frequency family and for the all-qualifying sector, but not the full inverse-\(5/2\) stress moment, physical null exclusion or continuum mass gap. Next seek a bound for a parity-mixed second-order block or a local connected version of the cancellation in actual larger Wilson laws, rather than computing a fifth finite coefficient.
