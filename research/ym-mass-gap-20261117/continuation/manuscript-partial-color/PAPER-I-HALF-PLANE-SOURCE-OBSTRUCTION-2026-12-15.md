# A face-disjoint original-period Wilson pattern excludes arbitrary source norms below \(L^6\)

December 15, 2026 UTC · Track B1 · base b30bea758901435091182b39b2b8364406b8240a. Additive to the [Paper I original-period packet](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md). Frozen manuscript unchanged; internal result, no external priority claim.

**Result.** On the actual isotropic periodic Wilson lattice, an admitted dense repeated list with a singly exposed cube per edit rules out the arbitrary-original-mark class \(1\le p<6\) in fundamental SU(2) and standard SO(3). For every fixed \(p\) in that interval one fixed bounded gauge-invariant indicator makes the trivial-mask pairing divided by the original Wilson \(L^p\) norm grow exponentially in \(\beta\), at fixed lattice and native period. This enlarges the proven obstruction \(1\le p\le1250/477\) of the [single-column example](PAPER-I-ADJACENT-L2-OBSTRUCTION-2026-12-14.md). The isolated one-hit endpoint, the \(p=6\) endpoint for the full class, and the optimal high-\(p\) upper remain open.

## 1. Admitted cube arrangement

All sides equal \(L\) with \(8\mid L\), and \(N=L\) remains the original time period. At each time strip, for every \(x_1,x_2\) and even \(x_3\), edit the outgoing stored 1-link at that spatial vertex with a single proper-subset rotation. It edits its one \(01\) temporal face. Use as its witness the time lift of the spatial \(13\) square from that link into the positive 3-direction when \(x_1\) is even and into the negative 3-direction when \(x_1\) is odd. Only the chosen \(01\) face is exposed: its opposite \(01\) face has odd \(x_3\), and no 3-link is edited. Each vertex in a strip uses at most one rotation and only on that outgoing link; a rotation at a neighboring vertex changes its own selected link, not the other end of this one.

Within a strip, two such cubes at fixed \(x_1,x_2\) and different even 3-coordinates have different, disjoint 3-intervals. Adjacent values of \(x_1\) can only share a temporal \(03\) face if their 3-intervals agree; the lower endpoints have opposite parity so they cannot agree. Distinct \(x_2\) are on separate slices. The \(01\) and spatial \(13\) faces have a unique 1-interval and no within-strip overlap either. Across successive time strips only spatial \(13\) end faces can be shared, at most twice in total. These facts persist at the periodic boundaries, since \(L\) is even. This is the same literal cube guard as Paper I, not a denser class with the guard relaxed.

## 2. Exact compact field, not a Gaussian law

Let \(s(x)=(-1)^{x_0+x_1}\), \(u(x)=(-1)^{x_3}\), and choose a real periodic edge cochain
\[
 a_0=s(1/8+u/12),\quad a_1=-s(1/8+u/12),\quad a_2=a_3=0 .
\]
The forward curl has only
\[
 (da)_{01}=s(1/2+u/3),\qquad (da)_{03}=su/6,\qquad (da)_{13}=-su/6.
\]
Exponentiate \(t a\) in one actual circle subgroup. Commutativity makes the plaquette angle exactly \(t\,da\), not an approximation. Write \(J\) for the edited faces, \(|J|=L^4/2\), and \(x=t/6\). Every edited angle has magnitude \(5x\). Unedited nonzero angles have magnitude \(x\): half of the \(01\) faces, and all \(03\) and \(13\) faces, for exactly \(5|J|\) observations. A twist at each edit cancels its own plaquette with the correct orientation. For \(\psi(x)=1-\cos x\), with \(c_\rho=1\) in fundamental SU(2) and \(2/3\) in standard SO(3), the exact original and edited actions are
\[
 S_0=c_\rho|J|[\psi(5x)+5\psi(x)],\qquad
 S_h=c_\rho|J|\,5\psi(x).
\]
The ratio \(\psi(5x)/\psi(x)\to25\) as \(x\to0\). Hence \(S_0/p-S_h>0\) at some small, fixed nonzero \(x\) for every \(1\le p<6\).

By continuity choose open product neighborhoods of the fields and twists with \(m_0/p-M_h>\epsilon>0\), where \(m_0\) is the infimum of the unedited action in the field neighborhood and \(M_h\) the supremum of the edited action on the product. Gauge-saturate the field neighborhood to \(E\), carrying each twist neighborhood by the appropriate root conjugations, which preserve its Haar mass. Then the original source \(1_E\) is fixed, bounded, nonzero and gauge invariant. For \(R_J=\int W_h/W_0\,dh\), \(d\mu_\beta=W_0\,dU/Z_\beta\), the same literal ratio argument as the [two-seam proof](PAPER-I-ADJACENT-L2-OBSTRUCTION-2026-12-14.md#2-projection-criterion-and-a-fixed-indicator) gives
\[
 \frac{|\int 1_E R_J\,d\mu_\beta|}{\|1_E\|_p}
 \ \ge c_{E,h} Z_\beta^{-(1-1/p)}e^{\beta(m_0/p-M_h)}
 \ \ge c_{E,h} e^{\epsilon\beta}.
\]
Here all measures have probability Haar and \(S_0\ge0\); \(Z_\beta\le1\). Strictness is fixed before letting \(\beta\to\infty\), and the field neighborhood lies in the full compact configuration space, not only its measure-zero circle subgroup. The trivial character has constant kernel \(1\). Thus failure occurs before any analytic high-character tail issues.

## 3. Sharp for this linear compression; not a nonlinear endpoint theorem

For the support \(J\) the restricted quadratic curl projection is diagonalized by Fourier transform on the index-2 sublattice in direction 3. If \(a_i=|e^{ik_i}-1|^2\), the \(01\) multiplier for the unrestricted curl projection is \((a_0+a_1)/\sum_i a_i\), with zero at the flat mode. This follows by projecting two-forms onto the image of exterior multiplication by \(d=(e^{ik_i}-1)_i\). For \(J\), pair the two aliases \(k_3,k_3+\pi\), because extension by zero on odd 3-sites gives equal amplitudes to both. Writing \(b=a_0+a_1\), the compressed eigenvalues for \(b>0\) are
\[
 \tfrac12\{b/(b+a_2+a_3)+b/(b+a_2+4-a_3)\}.
\]
For \(b=0\) the values are zero, including the specified flat convention. This is increasing in \(b\), decreasing in \(a_2\), and convex in \(a_3\) on \([0,4]\). Its maximum is at \(b=8,a_2=0,a_3=0\) or \(4\), exactly \((1+2/3)/2=5/6\). The explicit coherent field is the corresponding curl of the maximizing alternating compressed mode. Thus enlarging a finite torus while using this same quadratic geometry cannot improve the threshold. The **particular compact family** here cannot prove failure at \(6\) either: \(\psi(5x)\le25\psi(x)\) for all real \(x\), by \(|\sin(5y)|\le5|\sin y|\). Other compact configurations and other allowed placements are not controlled by that inequality. Neither a global high-\(p\) upper nor endpoint validity follows from the exact witness-family ceiling.

## 4. Literature and classification

[Osterwalder–Seiler (1978)](https://doi.org/10.1016/0003-4916(78)90039-8) establish Wilson reflection positivity and a positive self-adjoint transfer; their strong-coupling confinement result concerns ordinary loop expectations. Neither it nor positivity alone bounds this relative weak-coupling original-path pairing. [Draper–Gupta, §§3.2–3.3, (47)–(54)](https://arxiv.org/html/2610.23681v1#S3.SS3) provide the prior character insertion and site-singlet measurement identities. Their normalized insertion ratios and SU(3) numerical regime do not give a uniform bound for arbitrary *unchanged original-field* marks when many kinetic half-link rotations alter the action. The present construction uses the established path/character machinery and elementary Fourier projection, then supplies a different, explicit counterexample in the admitted repeated geometry. It does not generalize their measured probabilities or assert priority for those ingredients. Classify this as a nontrivial extension of Paper I's internal obstruction with wider priority unresolved. Readiness remains B.

The [fixture](verify-paper-i-half-plane-source-obstruction-2026-12-15.mjs) verifies the actual periodic cube placements and face overlaps, the explicit compact-circle primitive, folded Fourier upper and strict and endpoint controls (662,286 arithmetic assertions on two complete periodic tori and additional Fourier cases). The analytical proof, not the finite fixture, holds for every allowed \(L\). No mass-gap implication, physical source norm bound, publication or external contact.
