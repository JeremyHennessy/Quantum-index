# Finite Wilson observation sweeps retain low-band norm, and true mask rarity survives low-band weighting

**2026-12-02 | Research only | Parent 9be6b79eec5362f22110d0bac6c77b5a22594169.** This uses the existing [distant-endpoint conditional forms](2026-12-02-actual-distant-endpoint-innovation.md) on the original stationary Wilson path. It supplies a noncommuting finite-sweep estimate and a low-band price for failed tubes, not convergence to the common retained intersection.

## Exact ordered product estimate

Let \(P_j=E[\cdot|H_j]\) be actual conditional projections, any fixed finite sequence, and \(S=P_m\cdots P_1\). For a path vector \(v\) let \(v_j=P_jv_{j-1}\), \(v_0=v\), \(r_j=v_{j-1}-v_j\). Orthogonality gives \(\|v_m\|^2=\|v\|^2-\sum_j\|r_j\|^2\), and \(r_j\) is orthogonal to \(\operatorname{Ran}P_j\). Therefore
\[
 \|v-v_m\|^2
 =\sum_j\bigl[2\operatorname{Re}\langle(1-P_j)v,r_j\rangle-\|r_j\|^2\bigr]
 \le \sum_j\|(1-P_j)v\|^2.
\]
This elementary vector version is related to the established [sequential projective union bounds](https://doi.org/10.1103/PhysRevA.92.052331). No commutation or common range is assumed. The norm on the right always tests the original vector, not the evolving one.

In the actual stationary Wilson transfer let \(I\psi=(\psi/\Omega)(U_0)\), \(K=T/\Lambda\). For admissible distant-endpoint packed observations \(\|(1-P_j)I\psi\|^2\le C_j\langle\psi,(1-K)\psi\rangle\), so
\[
 \|(1-S)I\psi\|^2\le \Big(\sum_j C_j\Big)\langle\psi,(1-K)\psi\rangle.
\]
There is no product or count of the active links. Repeated passes are allowed, with the sum counting the number of passes and chosen classes. For a physical low band this costs \(a E_{\rm phys}\sum_j C_j\). By duality \(I^*(1-S^*)J\), for any paid path vector \(J\), has inverse physical-energy weight at most \(a\sum_j C_j\|J\|^2\): regularize \(1-K\), use the form, and then \(1-e^{-aE}\le aE\). No vacuum component is generated. On an original finite period the same argument holds for real single-slice multiplication probes with the genuine transition-difference form \(D_P\). Neither version replaces the full signed native insertion.

This estimate does not make \(S\) the common observation. In the [Maxwell comparator](2026-12-02-maxwell-packed-innovation-combination-obstruction.md), the neutral \(Y\) of norm one has squared innovations \(O(a^2)\) per full packed pass. The same inequality shows that even arbitrary ordered repetitions with \(o(a^{-2})\) such projection steps cannot change \(Y\) by an order-one norm. For tiled blocks of width \(b\), each complete pass pays \(O((ab)^2)\) by the [whole-block test](2026-12-02-maxwell-whole-block-combination-scale.md). So the finite-sweep control of actual low-band states is compatible with a persistent shared neutral mode; no scale-free limit to the intersection is licensed. The massive Gaussian comparator has the same local-sweep obstruction.

## Price of the genuine failed-tube mask in low states

Let \(W\in[0,1]\) depend on a genuine Wilson slab about \(U_0\), with endpoints \(U_{-d_-},U_{d_+}\), and let the positive marked kernel normalized by the original transfer top have norm at most \(\epsilon\). Write \(f_i=(\psi/\Omega)(U_i)\). Pointwise,
\[
 |f_0|^2 \le 2 |f_- f_+| +3(|f_--f_0|^2+|f_+-f_0|^2).
\]
For instance, expand \(\operatorname{Re}\bar f_- f_+\) about \(f_0\) and use the scalar quadratic bound. The genuine marked endpoint weight on \(|f_-f_+|\) is at most \(\epsilon\|\psi\|^2\) by the kernel norm tested on \(|\psi|\). The remaining actual stationary squared displacements cost at most \(2d_\pm\langle\psi,(1-K)\psi\rangle\). Thus for all \(\psi\)
\[
    E\bigl[W|f_0|^2\bigr]\le
     2\epsilon\|\psi\|^2+
     6(d_-+d_+)\langle\psi,(1-K)\psi\rangle.
\]
This is not bare probability transferred by an unproved \(L^4\) norm.

Apply to the bad-tube mask in the distant-endpoint proof. The local certificates are within a slab of thickness \(O(\log\beta)\) steps, much shorter than their overall tube length; choose both weight endpoints outside all witness faces. If at least \(C_0 N\log\beta/\beta\) among \(N\) packed tubes fail, their bounded-incidence actual witnesses force scaled energy at least \(c C_0 N\log\beta\) on the full deterministic set of \(O(N\log\beta)\) possible faces in the slab. Apply the [actual rare-slab operator bound](2026-12-02-actual-spacetime-slab-rare-field-operator-bound.md) to that entire marked set, choosing \(C_0\) large enough to pay its cardinality. It gives \(\epsilon\le e^{-c'N\log\beta}\) without counting individual witness choices. The bad-mask weight in any unit physical band state of cutoff \(E\) is therefore at most \(C e^{-c'N\log\beta}+C a\log\beta\,E\). The low-band comparison is now made with the actual state, in addition to its previously established bare or trace-tilted versions. It does not replace a finite-period state with the vacuum.

## Remaining obstacle

The fixed sweep has a useful true spectral bound and the rare mask does not dominate unit low states. Neither provides the angle between retained conditional subspaces at a fixed physical scale, and neither estimates the retained conditional mean of the full normalized trace. Further iterations without a scale-aware bound hit the Maxwell obstruction. No upper on fixed-distance signed trace decay or its inverse moment follows.

The two finite-sweep and weighted-mask routes were suggested by a separate internal check; the elementary form, actual slab placement, and comparator consequences were independently reviewed. [12,100 arithmetic checks](2026-12-02-verify-finite-sweeps-and-mask-weight.mjs) exercise noncommuting projections and the central-weight inequality.
