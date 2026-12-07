# Paying the hybrid bridge moment: source-local return bound and a gapped obstruction

December 7 UTC · Track A C/D1. For the [two-budget balanced-bridge estimate](2026-12-07-wilson-balanced-bridge-finite-moment-gain.md), the actual original-loop fourth moment cannot replace the hybrid fourth moment from positivity, balance, a vacuum gap or a small heat trace alone. A return bound on the **source-carrying factor** does suffice, and can be paid uniformly for a precisely specified compact Wilson kinetic benchmark, with arbitrary decoupled spectators.

## Exact change of law and sufficient condition

Write \(p_j(x,y)\) for the symmetric density of the vacuum Doob kernel \(P^j\) relative to its stationary measure \(\pi\). Set \(L=N-m\). Relative to \(\nu(dx,dy)=\pi(dx)P^m(x,dy)\), the original-loop and hybrid densities are \(p_L(y,x)/Z_N\) and \(p_N(x,x)/Z_N\), respectively. This follows by concatenating the open block with its closing arc, or by taking the diagonal of the full loop and attaching the vacuum block. If \(0<c\le p_L\le C\) pointwise, the same bounds hold at \(N\ge L\) by the Markov property. Hence
\[
 \mathbb E_{\widetilde\mu}|R|^p\le (C/c)\mathbb E_\mu |R|^p.
\]
For a product transfer \(A=A_0\otimes A_{\rm sp}\) and an endpoint residual depending only on \(A_0\)'s endpoints, both normalized edge laws factor exactly, and only the \(A_0\) condition is needed. This includes balance: for a factor mark, vacuum row averaging, endpoint balancing, and the residual can all be computed in the factor. No spectator heat trace enters the ratio. The residual may have any declared scalar normalization, but its original-loop moment still needs an estimate.

## Compact Wilson kinetic benchmark

Take \(k\) independent compact SU(2) rotors with one-step central kernel proportional to \(\exp(\beta\,\mathrm{ReTr}(xy^{-1})/2)\), \(\beta\ge1\). This is the exact temporal Wilson kinetic factor with Haar stationary measure; no coupled spatial magnetic potential is asserted. The normalized Peter–Weyl eigenvalue in irrep \(n\) is \(\lambda_n=I_{n+1}(\beta)/I_1(\beta)\); the identity follows by integrating the SU(2) character against \(e^{\beta\cos\theta}\sin^2\theta\,d\theta\) and applying the Bessel three-term recurrence. The density at step \(L\) is the character series with coefficient \((n+1)\lambda_n^L\). The bound \(|\chi_n|\le n+1\) is uniform.

Here are elementary uniform constants. For \(R_\nu=I_{\nu+1}/I_\nu\), the Bessel recurrences give \(R_\nu'=1-R_\nu^2-(2\nu+1)R_\nu/\beta\); near zero \(R_\nu=\beta/(2\nu+2)+O(\beta^3)\). A first contact with \(R_1\) from below for any integer \(\nu>1\) would have strictly negative derivative difference. Thus \(\lambda_n\le\lambda_1^n\). Also \(\lambda_1=\mathbb E\cos\theta\) under the kinetic kernel. With \(u=\beta(1-\cos\theta)\), the unnormalized density is \(e^{-u}\sqrt{u(2-u/\beta)}\) on \([0,2\beta]\). Bounding its numerator for \(\mathbb E u\) from below on \([1/2,1]\) by \(1/(4e\sqrt2)\), and its denominator above by \(\sqrt2\,\Gamma(3/2)\), gives \(\mathbb E u>1/64\). Hence \(\lambda_n^L\le e^{-Ln/(64\beta)}\).

For \(L\ge64\beta\log(64k)\), put \(q=e^{-L/(64\beta)}\). The nonconstant character tail is bounded by \(\sum_{n\ge1}(n+1)^2q^n=(1+q)/(1-q)^3-1\le8q\le 1/(8k)\). The product kernel then has \(C/c\le[(1+1/(8k))/(1-1/(8k))]^k<2\), giving
\[
 \mathcal M_p\le 3\,\mathbb E_\mu|R|^p
\]
at the **unchanged period**, for any residual supported on this kinetic factor. The same conclusion applies in a conjugacy-class quotient of each rotor by averaging the kernel bounds; it does not make arbitrary interacting gauge projections factor. The condition is in lattice return steps. It is not a continuum mixing-time or physical-volume estimate. Arbitrarily many gapped spectators can have an exponentially growing whole-system heat trace and cost nothing here.

## Even exact endpoint balance does not pay the missing moment

Use a positive reversible five-state chain \(P=\lambda I+(1-\lambda){\bf1}\pi^\top\) with \(\lambda=1/2\). Give two rare states stationary weight \(\epsilon/2\) each, and each of three common states weight \((1-\epsilon)/3\). Its symmetric transfer is strictly positive and has eigenvalues \(1,\lambda,\lambda,\lambda,\lambda\); take \(m=2,N=8\), so \(Z_N=1+4\lambda^N\) independent of \(\epsilon\). For \(d=\epsilon^{-1/4}\), let the mark have rare-to-common values \(d(1,1,-2)\) for the first rare state and their negatives for the second; extend symmetrically and set all other entries to zero. Exact vacuum balance holds at each rare row by summing the three common weights, and at each common row by pairing the two rare weights.

Across such an edge, the actual loop mass per orientation is \((1-\lambda^m)(1-\lambda^{N-m})\pi_i\pi_j/Z_N\). Thus \(\mathbb E_\mu R^4=O(\epsilon d^4)=O(1)\). But at either rare state the thermal marginal is \((\lambda^N+(1-\lambda^N)\epsilon/2)/Z_N\), bounded below independent of rarity. The hybrid mark's fourth moment grows at least as \(c d^4\). With the clipping threshold \(H=d\), the tail has just the signed entries of size \(2d\); its vacuum conditional mean in either rare row has magnitude \(2d(1-\lambda^m)(1-\epsilon)/3\). In particular even the actual multiplication charge \(\operatorname{Tr}(A^N M_{q_T}^2)/Z_N\) grows at least as \(c' d^2\). This is not merely looseness in conditional Jensen or a failure to enforce exact balance. The bounds are about that decomposition and these moments, not a lower bound on the full spectral residual, where terms may compensate. The construction is a finite reversible comparator, not an interacting Wilson counterexample. A fixed nonzero vacuum gap and an arbitrarily small excited contribution to the heat trace (use larger fixed \(N\)) do not remove it.

## Decision and next test

The kinetic benchmark pays the hybrid law by a source-local, same-period mechanism and the comparator rules out purely spectral or algebraic bootstrapping of this mechanism to the full Wilson source. For the actual coupled magnetic transfer at a fixed physical buffer, replace pointwise mixing by a bound on the return-density ratio *weighted by the complete signed normalized source*, or abandon this split in favor of a completely original-loop comparison. The genuine interacting exterior, the native moment itself, the endpoint contribution, and small detuning at high common energy all remain open. Maxwell and logarithmically improved gapless laws are not excluded by local return control; neither it nor the finite gap of the comparator closes the trace inverse moment. Frozen manuscript unchanged.

[Exact arithmetic fixture](verify-wilson-bridge-local-return-and-rare-state.mjs): 3,712 assertions on original and hybrid probability weights, exact balance, clipping charge and character/product bounds. The analytical proof, not the fixture, provides the uniform statements.
