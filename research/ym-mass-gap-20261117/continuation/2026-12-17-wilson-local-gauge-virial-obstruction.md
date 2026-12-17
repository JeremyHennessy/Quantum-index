# Local gauge-equivariant magnetic dilations miss coherent low modes

December 17 UTC · Track A C/D1 · finite periodic spatial SU(2) Wilson Hamiltonian. This is an obstruction to a **uniformly local smooth virial mechanism**, not evidence against a gap or against an estimate integrated in the true interacting law.

## Actual compact action and class tested

Write $W(U)=\sum_p(1-\frac12\mathrm{ReTr}\,U_p)$, with oriented positive links and one plaquette per face. Multiplying by the magnetic coupling does not change the relative inequality below. For the Hamiltonian setting see [Kogut–Susskind, Phys. Rev. D 11, 395](https://doi.org/10.1103/PhysRevD.11.395). This tests a class of magnetic directional derivatives, not differentiation of the continuum stress tensor or a finite-time transfer matching.

Let $X$ be a real smooth vector field equivariant for all site gauge transformations. Its left-trivialized velocity $F_e=X_eU_e^{-1}$ transforms by the adjoint at the initial vertex. Require its derivative at the identity to be a range-$R$ stencil, $2R+2<L_{\min}$; bound the relevant matrix-valued row by its weighted absolute second moment (a uniform ℓ1 bound times $R^2$ is sufficient). Take translation invariance; any putative uniform pointwise relative inequality with the same sign and constant can first be averaged over translations. No infinitesimal reflection symmetry is required.

Global gauge invariance forces $F(1)=0$, and its linearization $D$ is scalar in the color factor by global adjoint equivariance. More importantly, $F$ vanishes at every pure gauge because the identity belongs to that orbit. Consequently $D$d\alpha$=0$ for every periodic Lie-algebra site field, with $d\alpha$ the discrete link difference. For a fixed output link and input orientation $j$, choose a local site ramp equal to the $j$-th coordinate on the entire stencil and both endpoints of its links. A single-valued periodic site field extending the ramp exists because the stencil does not wind. This shows that the row sum over input links of orientation $j$ vanishes. This is a local consequence of exact equivariance, not an assumption that a constant periodic field is itself pure gauge.

## Coherent transverse test in the actual compact model

Fix distinct spatial directions $i,j$, a norm-one Cartan generator with eigenvalues $± i$, and put $U_j(x)=\exp(t\cos(\theta x_i)A)$, every other link identity, with $\theta=2\pi m/L_i$ and $2m\not\equiv0\pmod{L_i}$. This is not pure gauge. In the actual compact Wilson energy the only nontrivial plaquettes lie in the $i,j$ plane, with angles exactly $t\,d_i\cos(\theta x_i)$; no nonabelian perturbative truncation of the other faces is needed. For any fixed finite lattice and nonzero θ,
$
 W=\tfrac12 t^2\|d_i\cos(\theta x_i)\|^2+O(t^4),\qquad
 \lim_{t\to0}\frac{XW}{W}=2\operatorname{Re}\widehat D_{jj}(\theta e_i).
$
For the second identity, the Hessian at identity is $d^*d$ on link one-forms. Its pairing between the wave and the first-order velocity ignores all other link orientations: the $i$-component is differentiated in $j$, where this mode is constant. The two Fourier waves are orthogonal; their conjugate contributions pair to the real part even if the stencil is not reflection symmetric. Smoothness only supplies $F(t)=tD\cos+O(t^2)$ at fixed box; no uniform nonlinear error was used.

Write $D_{jj}(z)$ for the real translation coefficients of this row, with input/output links of the same orientation and a nonwinding lift of displacements. The exact zero row sum gives
$
 \left|\lim_{t\to0}XW/W\right|
 \le 2\sum_z|D_{jj}(z)|[1-\cos(\theta z_i)]
 \le \theta^2\sum_z z_i^2|D_{jj}(z)|.
$
The sharper discrete bound replaces $\theta^2$ by $2(1-\cos\theta)$, by the triangle inequality for a telescoping product of unit phases. In particular a coercive uncentered pointwise identity or inequality $\pm XW\ge cW$ on all sufficiently small fields, with $c>0$ uniform, requires this second moment to grow at least as $c/\theta^2$. A uniform ℓ1 row bound then forces a range of order $1/|\theta|$. At fixed physical wavelength $\theta\asymp a_s$, physically shrinking support $a_sR\to0$ instead yields a vanishing relative response. Gauge-fixed radial dilation has $XW/W\to 2$ but its linearization acts on local ramps, so it is not a counterexample. Nonlocal, singular, or growing-coefficient fields are not excluded.

**Sharpness on the actual compact action.** The product bi-invariant gradient $X=\nabla W$ is a smooth gauge-equivariant field. With the chosen metric $D=d^*d$ at identity. Its row symbol on the test is $2-2\cos\theta$; the ratio tends to $4(1-\cos\theta)$, showing that the quadratic scale cannot be improved in this class. The calculation also holds for a transverse Maxwell mode. That is a negative control: the obstruction is kinematical, not evidence of nonabelian mass generation. The test does not equate an auxiliary symbol to a physical transition energy.

## Consequence for the research programme

A compact link-local covariant replacement for the favorable frame-resolved dilation cannot retain order-one pointwise relative magnetic response on long coherent modes if its stencil coefficients stay bounded. This closes a candidate mechanism without assuming every field is small, since a uniform inequality would have to hold on this actual family. It does **not** rule out coercivity with an additive error, cancellation against the kinetic commutator, a bound on the truly measured source rather than on $W$, or a ground-law-weighted estimate. It controls neither exterior-mean covariance nor the unchanged normalized low-frequency spectral mass. Pivot to a genuinely connected interacting estimate or to a source-weighted correlated frame with an explicit physical-scale kinetic debit; no further optimization of fixed-range dilations.

The companion fixture checks the compact-action Hessian by real-space incidence, the periodic mixed phase coefficient separately, and the sharp discrete trigonometric bound by exact rational unit-circle powers. Internal analytical derivation plus arithmetic check only; no claim of external review or originality.
