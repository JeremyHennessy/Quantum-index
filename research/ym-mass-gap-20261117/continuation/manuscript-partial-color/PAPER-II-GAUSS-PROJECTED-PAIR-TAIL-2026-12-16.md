# Paper II companion: exact Gauss projection of the two-cluster pair tail

December 16 UTC · six equal SU(2) carriers only. This is a constructive transfer test between the raw coherent pair estimate and the actual invariant space. It is not an estimate in the Wilson Hamiltonian.

Let \(V_n=\operatorname{Sym}^{n}\mathbb C^2\). Use three copies of a unit spinor \(u\) as coherent \(V_n\) states and three copies of a unit spinor \(v\); put \(a=|\langle u,v\rangle|<1\). Let \(\Pi_0\) be the exact Haar projector on \(\operatorname{Inv}(V_n^{\otimes6})\). The raw state \(\Psi=(u^{\otimes n})^{\otimes3}\otimes(v^{\otimes n})^{\otimes3}\) has projected weight
\[
 \|\Pi_0\Psi\|^2=(1-a^2)^{3n}/(3n+1).
\]
After normalization, the projected rank-one state is **independent of \(a\)**, and is the singlet between the two maximally coupled triples. For any crossed pair, let \(J\) be its ordinary spin (the highest-weight label is \(2J\)). In this state, for \(0\le m\le n\),
\[
 \Pr[J\ge m]=A_m :=
 \frac{(n!)^2((2n)!)^2}
 {(n-m)!(n+m)!(2n-m)!(2n+m)!}.
\]
Set \(A_{n+1}=0\); for \(m>n\) the probability is zero. For a soft integer highest-weight cutoff \(h\ge0\), the hard event takes \(m=\lfloor h/2\rfloor+1\), not \(m=h+1\). Within either triple each pair is at \(J=n\) exactly.

## Proof

Each triple lies entirely in its unique maximal spin \(c=3n/2\). The orthogonal projection of these two copies of spin \(c\) onto their joint invariant space is one-dimensional. The singlet amplitude on the two coherent vectors has modulus \(|u\wedge v|^{3n}/\sqrt{3n+1}\): realize the unique invariant contraction by the spinor determinant power, normalizing against the all-up/all-down coefficient in the usual spin-\(c\) singlet. This proves the stated success weight and the collapse of all orientation dependence in the normalized vector, including for complex spinors.

Regroup each triple as a selected spin \(b_1=n/2\) and its symmetric complement \(b_2=n\). The coupling within each triple is exactly \(c=b_1+b_2\). In the crossed scheme the two selected spins couple to \(J\), and the two complements also couple to \(J\) because the total state is a singlet. The squared recoupling overlap is
\[
 (2c+1)(2J+1)
 \left\{\begin{matrix} b_1 & b_2 & c\\ b_2 & b_1 & J\end{matrix}\right\}^{2}.
\]
This is the standard unitary \(9j\) overlap followed by its zero-total-spin reduction, with phases irrelevant after squaring; see [DLMF 34.7.1](https://dlmf.nist.gov/34.7.E1). In [Racah's formula, DLMF 34.4.2](https://dlmf.nist.gov/34.4.E2), only summation index \(s=3n\) contributes: the saturated triples force \(s\ge3n\) and the first double-pair perimeter forces \(s\le3n\). The four triangle factors are two equal stretched factors \(\Delta(b_1,b_2,c)\) and \(\Delta(b_1,b_1,J),\Delta(b_2,b_2,J)\). Cancelling factorials gives
\[
 \Pr[J=j]=
 \frac{(3n+1)(2j+1)(n!)^2((2n)!)^2}
 {(n-j)!(n+j+1)!(2n-j)!(2n+j+1)!}
 = A_j-A_{j+1}.
\]
The final equality follows by the ratio \((n-j)(2n-j)/[(n+j+1)(2n+j+1)]\); it also holds at \(j=n\). Telescoping verifies the exact finite-\(n\) tail and normalization.

## What the comparison actually rules out

At \(m/n\to x\in(0,1)\), \(\log A_m/n\to-[I_1(x)+I_2(x)]\), where \(I_b(x)=(b-x)\log(1-x/b)+(b+x)\log(1+x/b)\). For \(m/\sqrt n\to r\), summing the exact ratio gives \(A_m\to e^{-3r^2/2}\). The raw antipodal pair has tail equal to the first factorial factor alone (one may also obtain it from the prior exact angular companion by setting \(a=0\)). Thus the invariant projection adds the \(I_2\) debit even at the balanced coherent point. For \(a=t/n\), the nonconstant raw Bessel tilt does not survive in this projected family; for fixed \(0<a<1\) the suppression of the unnormalized state can be exponentially large without changing its normalized distribution at all. An unweighted estimate on the raw pair cannot simply be carried over as a normalized joint invariant estimate.

In particular for a fixed fractional admissible cut \(m<n\), let \(S_1,\ldots,S_9\) be the nine crossed-pair soft projectors \(J<m\) on the invariant space. Every ordered product \(S_{i_9}\cdots S_{i_1}\) differs from the identity on this particular normalized singlet vector by at most \(9\sqrt{A_m}\) in norm, by telescoping contractive factors; no commutativity is used. Conversely the norm of its orthogonal projection into the *simultaneous hard* subspace for these pairs is at most \(\sqrt{A_m}\), since that subspace is contained in each hard subspace individually. Neither implication identifies the intersection of the soft ranges. Already two same-triple pairs have hard weight one, so this is a partial-color geometry test, not a statement that all cuts have the same behavior.

This pins down one nontrivial family for falsifying normalized invariant Gram estimates. Next test coherent states with genuinely distinct directions in each triple, retaining the full Haar denominator and noncommuting cut order. Do not extrapolate a manifold of packet directions that collapses to rank one to general Gram rank, the main manuscript theorem, spectral weight, or the stress-trace moment. The exact special case is derived from standard recoupling, not claimed as new scientific priority. Frozen manuscript unchanged; readiness B.

[Independent fixture](verify-paper-ii-gauss-projected-pair-tail-2026-12-16.mjs) checks the factorial recursion and constructs the actual coupled singlet by independent Dicke coefficients, then evaluates crossed Casimir moments and all finite spectral weights in the small cases without using \(6j\) or \(9j\) symbols in that verification.
