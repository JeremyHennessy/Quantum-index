# Thermal weight at the fixed-momentum light cone: recoil is not vacuum mass

2026-12-11 UTC · Track A D1 · exact base 8e8374318d41c8aca62517ab0761ee640e4b217f · a strictly vacuum-gapped massive Gaussian comparator with the literal Wick-quartic mark, not a Wilson or stress-tensor theorem.

**Result.** The angular and invariant-mass window from the native readout has a nonzero finite-period signal all the way down to the positive side of the light cone, even in a vacuum-gapped theory. On a fixed nonzero momentum annulus that signal has a bounded **joint density**, so it pays the actual inverse-half-power dyadic budget without any cooling tied to the dyadic scale. The surviving one-to-three and two-to-two pieces have different activation laws. The one-particle initial state can dominate despite the usual equal-mass one-to-one cone exclusion. This distinguishes a genuine concentration problem from merely finding a nonzero thermal contribution.

## 1. Fixed positive momentum, exact same-period source

Use the same real free massive scalar field (mass \(m>0\)), infinite spatial volume at the original period \(B>0\), with fixed \(W=:\!\phi^4\!:_0/4!\), as in the [low-frequency cone comparator](2026-12-10-massive-quartic-cone-thermal.md). Unlike that calculation, keep \(q=|\mathbf q|\) in a compact annulus \([q_0,q_1]\subset(0,4m)\) independent of both \(B\) and the squared invariant mass \(s\). Put \(\omega=\sqrt{q^2+s}\), \(K=(\omega,\mathbf q)\). Choose \(s_0>0\) small enough that \(8m^2-s>2m\omega\) throughout and \(s_0<4m^2\). The forward convention is unchanged from the comparator: the plateau is removed and density is with respect to \(d\omega\,d^3q/(2\pi)^3\). A fixed squared Fourier smearing or separated anchor multiplies the densities; lower comparisons use a positive lower envelope of that multiplier, upper comparisons only its bound.

The full connected source is a sum of quadratic and quartic thermal Wick chaoses; the change of normal ordering has no cross term. The quadratic term has no strict positive-mass cone signal here: a vacuum two-particle state has \(s\ge4m^2\), and the difference of same-mass future four-vectors is spacelike (or zero). In the quartic term, \(0\to4\) requires \(s\ge16m^2\), and \(3\to1\) and \(4\to0\) are impossible because adding a nonzero future \(K\) to the initial future momentum cannot reduce its invariant mass. Therefore the original **full** fixed mark has just \(2\to2\) and \(1\to3\) contributions in this window. Both are nonnegative and neither is a partition estimate. The thermal cutting interpretation is classical ([Weldon, 1983](https://doi.org/10.1103/PhysRevD.28.2007)); the fixed-annulus comparison below is derived from the explicit Gaussian spectral law, not asserted by that reference.

Use \(d\Pi=d^3p/[(2\pi)^3\,2E]\), and let \(\Phi_k(S)\) be the labeled invariant final-state integral with delta \((2\pi)^3\delta^4\), none divided by a factorial. In the low-temperature regime, uniformly over all four momenta, replace every incoming Bose factor by \(e^{-BE}(1+O(e^{-Bm}))\) and every outgoing factor by \(1+O(e^{-Bm})\). These are **relative**, positive estimates for each complete channel, including high individual energies, not new shortened periods.

## 2. Complete two-to-two and recoiling one-to-three terms

For \(2\to2\), the exact Wick coefficient is \(6/4!=1/4\). In the Boltzmann integral use \(p_i=\sqrt{m/B}\,v_i\) for both incoming particles. On their rest pair \(\Phi_2\) sees \(S=4m^2+4m\omega+s\), uniformly strictly above \(4m^2\) in the present annulus. Thus as \(B\to\infty\)
\[
 h_{22}(\omega,\mathbf q)=a_{22}(q,s)B^{-3}e^{-2mB}(1+o(1)),\qquad
 a_{22}=\frac{m}{16(2\pi)^3}\Phi_2(4m^2+4m\omega+s).
\]
Indeed each incoming integral contributes \(\sqrt m/[2(2\pi)^{3/2}]\); \(\Phi_2\) is bounded, and the same rationalized exponential domination and compact-subsequence argument as in the low-frequency comparator is uniform. In particular the \(B^{-7/2}\) prefactor of the earlier \(q,\omega=O(B^{-1})\) calculation is **not** appropriate at fixed positive \(q\).

For \(1\to3\), set \(A=(p+K)^2-m^2-s=2(\omega E-qp_z)\) and \(A_0=8m^2-s\). At fixed \(A\ge A_0\), \(p_z=(\omega E-A/2)/q\); imposing \(E^2-m^2-p_z^2\ge0\) reduces the full incoming measure to \(dE\,dA/(16\pi^2q)\). For \(s>0\) its limits are
\[
 E_\pm(A)=\frac{\omega A\pm q\sqrt{A^2-4m^2s}}{2s},
 \quad
 E_-(A)=\frac{A^2+4m^2q^2}{2(\omega A+q\sqrt{A^2-4m^2s})},
 \quad
 E_+(A)-E_-(A)=q\sqrt{A^2-4m^2s}/s .
\]
At \(s=0\) the upper limit is infinity and \(E_-(A)=A/(4q)+qm^2/A\). The lower limit automatically lies above \(m\) in the declared window: the threshold requires \(A>2m\omega\), attained at least energy only by an antiparallel incoming momentum. Direct differentiation shows \(E'_-(A)>0\) iff \(A>2m\omega\), and \(E''_-(A)=2qm^2/(A^2-4m^2s)^{3/2}>0\), including \(s=0\). The derivative at the threshold has a uniform positive minimum on the compact window. This verifies the endpoint minimum without replacing it by an unconstrained rest energy.

The coefficient \(4/4!=1/6\) gives the Boltzmann \(1\to3\) term exactly as
\[
 \frac{1}{96\pi^2 qB}\int_{A_0}^\infty \Phi_3(9m^2+A-A_0)
       \big(e^{-B E_-(A)}-e^{-B E_+(A)}\big)\,dA .
\]
Compute the threshold coefficient through the invariant two-body factorization ([Byckling and Kajantie, 1969](https://doi.org/10.1103/PhysRev.187.2008)):
\[
 \Phi_3(S)=\int_{4m^2}^{(\sqrt{S}-m)^2}
          \Phi_2(S;m,\sqrt u)\Phi_2(u;m,m)\,du,\qquad
 \Phi_2(S;a,b)=\frac{\sqrt{[S-(a+b)^2][S-(a-b)^2]}}{16\pi^2 S}.
\]
There is no extra factor of \(2\pi\) with the indicated modified convention on **both** \(\Phi_2\)'s. Setting \(v=S-9m^2\), \(w=u-4m^2\), the endpoint is \(w=(2/3)v+O(v^2)\); the leading integrand is \(\sqrt{8}\sqrt{w(v-3w/2)}/(144\cdot32\pi^4 m^2)\). The beta integral yields
\[
 \Phi_3(9m^2+v)\sim c_3(m)v^2,\qquad
 c_3(m)=1/(13824\sqrt3\,\pi^3m^2).
\]
This asymptotic follows by rescaling by the **actual** pair endpoint and dominated convergence there; the bound \(\Phi_3(9m^2+v)\le C_m v^2\) globally follows from the threshold and the \(O_m(1+v)\) bound at large \(v\) by bounded two-body factors.

Let \(E_*(q,s)=E_-(A_0)\), \(d_*(q,s)=E'_-(A_0)\). Substitute \(y=B(A-A_0)\). Convexity gives domination by \(y^2e^{-c y}\) uniformly after the scaling. The upper root is at least a fixed positive distance from the lower root (or absent on the null boundary) and contributes exponentially less, uniformly over the compact window. The uniform Laplace limit and the exact positive relative Bose comparison now give
\[
 h_{13}(\omega,\mathbf q)
 =\frac{c_3(m)}{48\pi^2 q\,d_*(q,s)^3}
       B^{-4}e^{-B E_*(q,s)}(1+o(1)).
\]
Thus the full normalized weight has been split into *all* surviving channels of the declared comparator. At \(s=0\), \(E_* = 2m^2/q+q/8\). It crosses \(2m\) exactly at \(q_c=m(8-4\sqrt3)\) on \(0<q<4m\), decreasing there. At fixed \(q<q_c\) the two-to-two term leads; for \(q_c<q<4m\) the recoiling one-to-three term leads, provided \(s\) is sufficiently small. At equality two-to-two leads by one inverse power of the inverse-temperature parameter \(B\); the competition at \(s=0\) shifts above \(q_c\) by \([\log(mB)+O(1)]/[B|\partial_q E_*(q_c,0)|]\). This last statement is about when the positive **point densities** are comparable, not the integrated weight over a tapered annulus.

## 3. The actual shell budget and the needed Wilson estimate

At every fixed \(B>0\) both channel densities are bounded on the compact collar and continuous down to \(s=0\) from above. The upper bound follows by bounding all outgoing Bose factors by \(1/(1-e^{-Bm})\) and the incoming factors by the same constant times Boltzmann; the invariant constraints above give polynomially controlled phase spaces against that exponential. To take the right limit even with the outgoing Bose factors kept, disintegrate labeled two-/three-particle phase space using the center-of-momentum angular variables and the rescaled pair-mass interval. The boosts and final energies depend continuously on the timelike incoming-plus-\(K\) (its mass at least the positive final threshold); threshold contributions have vanishing phase volume, and dominated convergence uses the same incoming bound. Strict positivity of two-to-two gives a lower bound on any compact subannulus with nonzero source envelope. Since \(d\omega=ds/(2\omega)\), the spectral weight of \(\delta/2\le s\le\delta\) is therefore \(\asymp_B\delta\), not a null atom. This suffices for \(\sum_j\delta_j^{-1/2}\mu(I_{\delta_j})<\infty\), even though the thermal spectrum has no positive threshold as \(s\downarrow0\). It would not suffice for powers at least one of \(s^{-1}\). In particular do not import the earlier \(\omega\downarrow0\) inverse-seven cooling law, or apply Lorentz-vacuum stress projectors to \(W\) or to a finite-temperature stress tensor.

This gives a concrete way to falsify the claim that nonzero original-period timelike weight is itself the quantitative barrier. It is **concentration** (or insufficient control of the original normalization and reconstructed source), not presence, that matters to the [actual inverse-half-power positive-source diagnostic](2026-12-10-native-positive-energy-density-shell.md). A sufficient target for a regulator comparison is a source-relative \(C(B)|I|^{1/2+\epsilon}+o_{a,L}(1)\) bound for the positive thermal remainder at every **fixed** annular \(s\)-interval, in the prescribed regulator order, with coefficient bounded in the subsequent limit of interest. Such a bound neither uses the global heat trace nor assumes the finite-box discrete pair measure already has a density. The comparator calculation proves the stronger Lipschitz bound only in this Gaussian thermodynamic law; it does not establish the existence or sign of a separately normalized Wilson thermal-minus-vacuum remainder. Any Wilson version must compare within the actual original positive measure or bound the difference with an independently controlled vacuum normalization. In particular the [actual compact Wilson timelike line](2026-12-11-wilson-timelike-thermal-color-line.md) precludes imposing absolute continuity on a single finite regulator, and has a different bare source and coupling regime. Maxwell also passes a linear shell bound; a Ward-positive log-soft density or a hidden soft atom can still evade this calculation. None of this proves null exclusion, the original trace moment, dense state coverage, or a mass gap.

[Independent-calculation fixture](verify-massive-quartic-fixed-annulus.mjs): 84 on-shell threshold/derivative checks via independent rapidity-free bisection, 12 factored three-body threshold quadratures, 36 endpoint Laplace quadratures, 21 activation comparisons and 88 shell-Jacobian checks. Largest relative three-body and Laplace errors about 0.084% and 0.472%; these support, and do not replace, the preceding analytical proof. Internal only. The next target is the actual normalized Wilson annular concentration estimate for both hot and soft physical contributions, rather than another generic heat or cone-exclusion argument.
