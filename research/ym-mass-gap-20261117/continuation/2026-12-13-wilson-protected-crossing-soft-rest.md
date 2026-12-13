# An exact protected-sector crossing creates arbitrarily soft weight in the complete compact Wilson rest cell

December 13, 2026 UTC · Track A C/D1 · exact base 7dce422d8e0373cf727d850f6e02b988ab71ae64 · fixed spatial graph, ordered time-continuum, inhomogeneous control.

**Result.** A genuine compact shared-edge SU(2) Hamiltonian with both magnetic faces strictly positive has, along a tuned family, an original Gibbs rest-density line whose frequency tends to zero while its weight does not. At the limiting coupling a split between actual Gauss blocks allows an exact crossing, and a positive second-face coupling turns it into a maximal mixing doublet. The complete signed rest cell, not a local or mirror-odd mark, has nonzero amplitude there. Thus no uniform unweighted soft-band vanishing or positive inverse-moment bound follows merely from local containment, Gauss invariance, a fixed microscopic graph and the complete rest sign. The electric weights are anisotropic and tuned and one magnetic weight tends to zero. This does not refute an estimate requiring native isotropic parameters, uniform positive comparable magnetic weights, or the weak integer-grade ratio of the [preceding band theorem](2026-12-13-wilson-collective-rest-neutral-virtual.md).

## 1. Exact compact reduction and a protected crossing

Take two actual spatial square faces \(A,B\) sharing one edge with time refinement taken first, and keep the whole Gauss space, not just separate class functions. Normalize the link Casimir to \(c_j=j(j+2)\). The two exclusive length-three return paths have bivalent joins and hence equal labels on each path. Write \((j,k,\ell)\) for the exclusive A, exclusive B and common labels. Give the A path total electric weight 3, B path \(3+t\) (each B-only link can carry \(1+t/3\)), and the common link weight 3. All weights are positive for the small \(t\) used below. The true restricted kinetic spectrum is
\[
 K_t\vert_{j,k,\ell}=3(c_j+c_k+c_\ell)+t c_k,
\]
on the triangle/parity-admissible triples, each with one Gauss intertwiner product. This is the original rotor operator from the [compact Hamiltonian formulation](https://doi.org/10.1103/PhysRevD.11.395). The action is
\[
 H_{t,a,\epsilon}=K_t+aV_A+\epsilon V_B,\quad
 V_A=1-\tfrac12\chi_1(A),\quad V_B=1-\tfrac12\chi_1(B),
\]
with \(a>0\) and eventually \(\epsilon>0\). The original signed density on these two actual faces is \(S_{t,a,\epsilon}/2=(K_t-aV_A-\epsilon V_B)/2\). No imaginary source couplings, different Gibbs clock or independently selected source sign is used.

At \(t=a=\epsilon=0\), the full \(42\) kinetic eigenspace consists of \(e_0=(1,1,2)\), \(e_A=(2,1,1)\), \(e_B=(1,2,1)\). The remaining energies are separated by at least three. In the order \((e_0,e_A,e_B)\), the first compression of \(V_A-I\) has only the \(0,A\) entries \(-1/12\), and that of \(V_B-I\) only the \(0,B\) entries \(-1/12\), in the phases below. A direct Haar check uses \(f=\chi_1(A),h=\chi_1(AB^{-1}),b=\chi_1(B)\),
\[
 e_0=(2fb-h)/\sqrt3,\qquad e_A=(2fh-b)/\sqrt3,\qquad e_B=(2bh-f)/\sqrt3 .
\]
For example \(\mathbb E(bh\mid A)=f/2,\ \mathbb E(h^2\mid A)=1,\ \mathbb E f^2=1,\mathbb E f^4=2\) implies \(\langle e_A,f e_0\rangle=1/6\), and exchange gives the other. Nonlisted entries vanish by the unchanged opposite path labels and fundamental parity. The channel identification is the normalized fusion check in the [one-face charge analysis](2026-12-13-wilson-local-charge-low-band.md); here the *complete* source is measured along a different exact energy construction.

When \(\epsilon=0\), the exclusive B label \(k\) is conserved **on the whole space**. Neither multiplication by an A loop nor a link Casimir changes it. Equivalently \(c_k\) is a scalar on each reducing B-color space. Let \(E_-(a),E_b(a)\) be the exact eigenvalues of \(H_{0,a,0}\) corresponding to the lower \(k=1\) branch and the \(k=2\) branch near 42. The isolated block estimates (bounded analytic perturbation of the [full compact cluster](2026-12-13-wilson-rest-kinetic-cluster-selection.md)) give
\[
 E_-(a)=42+(1-1/12)a+O(a^2),\quad
 E_b(a)=42+a+O(a^2),
\]
and choose real normalized eigenvectors \(u_a=(e_0+e_A)/\sqrt2+O(a),\ v_a=e_B+O(a)\). The lower \(k=1\) line is simple for sufficiently small positive \(a\) and the upper \(k=1\) line is separated from it by \(a/6+O(a^2)\). Changing \(t\) changes the first eigenvalue by exactly \(3t\), the second by exactly \(8t\), and does not change their eigenvectors. In particular the choice
\[
       t_*(a)=(E_-(a)-E_b(a))/5=-a/60+O(a^2)
\]
is an **exact** crossing, not a cancellation of only the first Taylor coefficient. No solution of a high-energy inverse problem is required. Other levels stay separated: \(c_k\le K_0/3\) controls the unbounded coefficient change in form sense, while the original separated low modes and bounded \(aV_A\) give the required rank-three nearby band. In detail for \(\lambda\ge45\) the kinetic energy is at least \((1-|t|/3)\lambda\), and for \(\lambda\le39\) it is at most \((1+|t|/3)\lambda\). The common quantized block at the crossing has precisely the two stated vectors, with a positive \(a\)-dependent distance to all other levels. We now **hold \(a,t_*,B\) fixed** and tend \(\epsilon\) to zero from above.

## 2. The soft positive weight in the full signed source

For any fixed \(k\), the diagonal expectation of \(\chi_1(B)\) is zero: multiplication changes the parity of the B-exclusive label, or use the central sign flip on any one of those links. Thus on the exact crossing space \(V_B\) has diagonal \(1,1\), and off-diagonal
\[
 \beta_a=\langle u_a,V_B v_a\rangle=-1/(12\sqrt2)+O(a)\ne0.
\]
Bounded analytic perturbation in \(\epsilon\) of this actual compact doublet therefore gives
\[
 E_{\rm hi}-E_{\rm lo}=2|\beta_a|\epsilon+O_a(\epsilon^2)>0,\qquad
 \psi_{\rm hi,lo}\longrightarrow (u_a\pm {\rm sign}(\beta_a)v_a)/\sqrt2 .
\]
The high and low signs are fixed by ordering, not by assuming any kinetic threshold. All other states remain in the Hamiltonian and in the Gibbs partition. The compact elliptic operator plus bounded magnetic perturbation has a finite original heat trace at every \(B>0\); Weyl/min–max with the bounded \(\epsilon V_B\) gives continuity of that trace, including all common energies.

On unequal levels the **entire** original signed density is \(-aV_A-\epsilon V_B\) in its matrix elements, by subtracting \(H/2\). The \(V_A\) cross element between \(u_a,v_a\) vanishes by exact B-color conservation. The diagonal expectations are \(1-1/12+O(a)\) and \(1+O(a)\), respectively. Hence
\[
 \lim_{\epsilon\downarrow0}
  \big|\langle\psi_{\rm hi},(S_{t_*,a,\epsilon}/2)\psi_{\rm lo}\rangle\big|
      =a/24+O(a^2)>0 .
\]
This uses a difference of the actual two original diagonal expectations, followed by maximal mixing; dropping the local source sign or measuring only the weak face would not establish it. Its positive oriented Gibbs weight at the unchanged period tends to
\[
 \frac{e^{-B E_*(a)}}{\operatorname{Tr}_{\mathrm G}e^{-BH_{t_*,a,0}}}
               (a^2/576+O(a^3)),
\]
strictly positive at each fixed sufficiently small \(a>0\) and \(B>0\). The balanced midpoint has the same limit. Thus for every \(p>0\) the inverse-\(p\) moment has a lower bound \(c(a,B,p)\epsilon^{-p}\) along this family. Exactly at \(\epsilon=0\) the line is static and excluded from a strict-positive inverse moment. The conclusion is nonuniformity across actual positive-coupling Hamiltonians, not divergence of the full inverse moment at one fixed \(\epsilon>0\).

## 3. Checks and limits

[Fixture](verify-wilson-protected-crossing-soft-rest.mjs) independently checks both signed three-state Haar matrices by product-quaternion quadrature and rehearses the exact detuning and maximal mixing limits on their compressed matrices. Compressed arithmetic is not a substitute for the exact block-label conservation, isolated spectral group, and original heat trace in §§1–2. Compare standard isolated spectral group perturbation [Kato, Ch. VII §3](https://webhomes.maths.ed.ac.uk/~v1ranick/papers/kato1.pdf); no novelty claim for the perturbation method.

The mechanism differs from the earlier single local-source line, from prethermal integer-charge exclusion, and from the clock-matched virtual \(O(\omega^2)\) line: this is an exact crossing at a fixed positive A coupling and a strictly positive, varying B coupling, with zero power of the small Bohr frequency in the leading *full* rest-density weight. One B face tends to the boundary and the independent kinetic detuning is essential. A network estimate with quantitative transversality to such crossings, or a source inequality priced directly in the native isotropic couplings, is not excluded. This is not a native isotropic or fixed physically normalized continuum stress result. It does not invalidate Maxwell, log-soft, hidden-state, coherent-field, or relative-normalization controls. No scalar inverse-\(5/2\) result, continuum null exclusion, gap or scientific priority conclusion follows. Next test a native symmetry/parameter restriction that could actually exclude the crossing or quantitatively suppress its entire connected thermal weight.
