# A self-dual obstruction to uniform smooth Wilson descent

Base: 028d8206bf1bf882cead303e772f2396e8ecd7e0. Track A, C/D1. This is a counterexample to a proposed *action descent* mechanism, not a low-energy state, a probabilistic lower bound, or a continuum-limit result. The preceding single-plane toron admits a fixed smooth charged direction with uniformly negative action change. Having nonzero coherent curvature is not enough for this method. The [alternating rough-descent control](2026-12-04-wilson-alternating-rough-descent.md) blocks extrapolation by adding thermal-scale roughness to a magnetic witness; this different obstruction uses an exactly smooth self-dual comparator and a same-bundle lower bound.

## Exact Wilson background and stationarity

On the unit flat oriented four-torus take the line bundle with first Chern class \([dx_1\wedge dx_2+dx_3\wedge dx_4]\) and its constant-curvature connection. In \(E=L\oplus L^{-1}\) this gives an \(SU(2)\) connection \(A_0\) of curvature \(2\pi I(dx_1\wedge dx_2+dx_3\wedge dx_4)\) for a diagonal generator \(I\) with eigenvalues \(i,-i\). It is self-dual and \(c_2(E)=-2\) in the stated orientation convention. The frame can be chosen separately at each lattice site; bundle transitions are included in the links. The resulting toron is a configuration of the original periodic Wilson action, not a modification of its boundary measure.

On an \(L_0^4\) grid with \(a=1/L_0\), link phases in integer units of \(2\pi/L_0^2\) can be taken as \(u_2=x_1,\ u_4=x_3,\ u_1=-L_0x_2\,1_{x_1=L_0-1},\ u_3=-L_0x_4\,1_{x_3=L_0-1}\), with integer coordinates reduced modulo \(L_0\). The two oriented plane holonomies have angle \(2\pi a^2\); all mixed plaquettes are identity. For every link, the variation by left multiplication \(e^{tX}\) pairs opposite faces in each perpendicular direction; at the base link the two relevant loops are inverse Cartan holonomies. Their sum is scalar, and \(\operatorname{tr}X=0\). This gives **exact stationarity against every lattice link direction**, including charged ones. Stationarity by itself says nothing about arbitrary lattice Hessian signs.

## Smooth nonabelian bound

Use \(S_a=\sum_p(1-\frac12\Re\operatorname{tr}U_p)\), \(\langle X,Y\rangle=-\frac12\operatorname{tr}XY\), and the form norm given by summing over \(\mu<\nu\). For a uniformly chartwise \(C^3\) bounded family of smooth connections \(A\) on this **same** bundle, sample parallel transport on each edge. In local radial gauge around a plaquette center, the connection is \(O(a)\) on the square. The logarithm of its holonomy based in the center frame differs from the line integral by \(O(a^4)\) by the iterated exponential expansion (each integrated edge connection is \(O(a^2)\)). Stokes for the matrix-valued line integral replaces it by the integral of \(F\) with an \(O(a^4)\) commutator error. The linear Taylor term of \(F\) about the center integrates to zero. Thus the log is \(\pm a^2F_{\mu\nu}(c)+O(a^4)\), with sign set by the transport convention. The remainder is uniform over the bounded family; compactness allows finitely many local charts with sufficiently small squares. The scalar deficit is half the squared log norm plus \(O(\|\log U_p\|^4)\). There are \(a^{-4}\) plaquettes per orientation, and the exact midpoint grids (using centered cells about each orientation’s shifted grid) integrate the smooth scalar norms with \(O(a^2)\) total quadrature error. Therefore
\[
S_a(A)=\tfrac12\int |F_A|^2+O(a^2).
\]
The fixed-bundle Chern–Weil integral \(\int\langle F_A,*F_A\rangle\) is independent of the connection. Since \(F_{A_0}^-=0\), the continuum action difference equals \(\int |F_A^-|^2\). Consequently
\[
S_a(A)-S_a(A_0)\ \ge\ \int |F_A^-|^2-Ca^2.
\]
In particular \(\exp[-\beta(S_a(A)-S_a(A_0))]\le e^{C\beta a^2}\to1\) as an upper bound at logarithmic running. This excludes a fixed positive decrease along any such uniformly smooth sampled comparison, including supported smooth changes inside a slab. It does **not** assert that multiplying a sampled field by arbitrary lattice link rotations stays in this uniformly smooth class. It also does not exclude mesh-dependent rough dislocations or transitions that leave the class.

## Exact rough diagonal comparison at conserved flux

For diagonal links, choose principal lifts \(\theta_p\in[-\pi,\pi]\); assume the sums of these lifts for each plaquette orientation agree with the toron's. This is an explicit hypothesis, not a property of all lattice moves. For \(t=\theta^0_{\mu\nu}\), \(u=\theta_p-t\), and \(|t|\le1/20\), write exactly
\[
(1-\cos(t+u))-(1-\cos t)-u\sin t
=\cos t(1-\cos u)+\sin t(\sin u-u).
\]
Here \(|u|\le\pi+1/20<4\). Concavity of sine on \([0,2]\), \(\sin 2\ge2/3\), give \(1-\cos u\ge u^2/18\). Integrating \(1-\cos v\le |v|\) gives \(|\sin u-u|\le u^2/2\). The net coefficient is at least \(799/14400-1/40>1/50\). Summing and canceling the linear terms by the imposed orientation sums yields the lattice estimate
\[
S_a(U)-S_a(A_0)\ge \tfrac1{50}\sum_p(\theta_p-\theta^0_{\mu\nu})^2 .
\]
It gives a unique minimizing *curvature array* in this diagonal class, not a unique link configuration (flat holonomies remain). This class has Haar measure zero inside the full \(SU(2)\) configuration space. The estimate does not provide a conditional Wilson probability, a metastability estimate, or any sign on the unrestricted charged lattice Hessian.

## Scientific interpretation and validation

This closes the proposed extension “a nonzero smooth coherent curvature always admits the preceding \(O(1)\) Wilson action drop via uniformly smooth same-bundle perturbations.” The exact lattice diagonal calculation is a complementary stability check, not an inference to typical fields. The continuum comparison uses classical constant-curvature/self-duality theory, not claimed as original: [van Baal, CMP 94 (1984), pp. 397–419](https://www.ilorentz.org/research/vanbaal/DECEASED/HOME/JOUR/CMP94_397.pdf). For Wilson cutoff effects and the separate dislocation issue, see [García Pérez et al., arXiv:hep-lat/9309009, §§1–2](https://arxiv.org/abs/hep-lat/9309009). No priority claim.

An independent internal referee checked the seam convention, midpoint expansion, topology, fixed-flux hypothesis, and the scope of the obstruction. [Fixture](verify-wilson-self-dual-coherent-descent-obstruction.mjs): 4279083 exact integer checks; 12341 numerical scalar probes. The numerical scalar probes are supplementary; the inequality above is analytic.

No estimate for the probability of this background class, the covariance of retained neutral means, or the full normalized stress-trace weight follows. In particular, neither the Maxwell/gapless controls nor the low neutral energy obstruction have been overcome. Leave toron descent as a restricted exceptional-field tool. Next Track A test: investigate a source-weighted interacting estimate for neutral propagation without requiring coherent fields to admit an action descent. Track B's frozen manuscript and readiness B are unchanged.
