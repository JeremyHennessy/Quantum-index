# A separated Wilson electric–magnetic cancellation test with a sharp residual

2026-12-12 UTC · Track A C/D1 · exact base 8eea467f3d1fc48db73e934626c8c6b814c1043e. Fixed spatial Wilson regulator and small positive isotropic \(\beta\); bare signed one-step sources, not the reconstructed normalized stress.

**Result.** An arbitrary signed sum of ordinary spatial plaquette scores can be chosen to cancel the leading plaquette-visible electric source exactly in a ground-conjugated projection. It **cannot** cancel the complete separated electric source. The true residual has sharp \(L^2\) norm of order \(\beta^8\|w\|_2\) after the best such magnetic compensation, uniform over the signed direction \(w\) on a fixed even spatial torus. Bent as well as flat two-plaquette loops force the residual. This tests the exact mixed time-edge/site Wilson transfer, rather than adding the two separate positive variances or treating their cross term as zero.

## 1. Work in the genuine transfer and remove the vacuum component, not a local proxy

Use the identical isotropic transfer convention and fixed nonaliasing three-dimensional spatial torus as the [signed electric frame](2026-12-12-wilson-signed-electric-rectangle-frame.md), with even side lengths at least six. Let \(T=MCM\), \(T\Omega=\Lambda\Omega\), \(K=T/\Lambda\), \(Q=I-|\Omega\rangle\langle\Omega|\), and \(\phi=M\Omega\). \(C\) is the actual positive temporal convolution with trivial eigenvalue normalized to one; \(M\) is the actual Wilson spatial half factor. Sources can have either sign. Use the physical, gauge-invariant space of the [Wilson transfer](https://bib-pubdb1.desy.de/record/396349). The marks are:
\[
 J_e\Omega=-M C D_w\phi/\Lambda,\qquad
 J_m=(VK+KV)/2,\qquad
 V=-\tfrac12\beta\sum_{p\ {\rm spatial}} v_p\chi_p .
\]
Here \(D_w(\vec n)=\sum_e w_e d_{n_e}\) is the exact temporal kinetic derivative multiplier from the predecessor, and \(\chi_p\) is the fundamental Wilson trace of the plaquette. \(J_e\) has had its constant multiple of \(K\) removed, and \(V\) differs from the usual signed magnetic plaquette score by its constant. Both removals disappear under the final \(Q\), not from a guessed field renormalization. The \(J_m\) expression is the literal symmetric endpoint insertion from differentiation of both magnetic half-weights. A normalized finite-period trace can use these same insertions; the following estimates are on the **vacuum** contribution.

Define \(q=Q(J_e+J_m)\Omega\), \(b=\langle\Omega,(J_e+J_m)\Omega\rangle\), and \(\Psi=\Lambda M^{-1}q\). Multiplication by \(\Lambda M^{-1}\) has uniformly bounded inverse and norm at small \(\beta\) for this fixed mesh. The exact ground equation gives
\[
 \boxed{\quad\Psi=- C D_w\phi+\tfrac12 V(C\phi)+
                          \tfrac12 C(\phi V)-b C\phi,\qquad
                    \langle\phi,\Psi\rangle=0 .\quad}             \tag{1}
\]
This is a ground conjugation of the **joined** source, not just of its larger electric or magnetic summand. In particular the \(V(C\phi)\) term must not be estimated before the vacuum subtraction and separation are put in place. This proof uses no coincident raw Wilson variance.

For later bookkeeping, the previous positive-kernel expansion gives \(\phi=e^{-\beta S_{\mathrm{sp}}}/\|M1\|+O_{L^2}(\beta^4)\), so \(\|\phi\|=O(1)\), \(c_0=\langle1,\phi\rangle\asymp1\), and \(\|\phi-c_0\|=O(\beta)\). On invariant total degrees \(g\ge4\), \(C\) has norm at most \(\beta^4\), and \(\|CD_w P_{\ge4}\|\le C_1\beta^4\|w\|_2\), by \(k_n\le\beta^n\), \(|d_n|\le n+2\), and \(\#\{e:n_e\ne0\}\le g\). Thus
\[
 \|C\phi-c_0\|\le C_1\beta^5,\quad
 \|CD_w\phi\|\le C_1\beta^5\|w\|_2,\quad
 |b|\le C_1(\beta^5\|w\|_2+\beta\|v\|_2).
 \tag{2}
\]
All \(C_i\) may depend on the fixed lattice but not on the directions \(w,v\); the \(L^\infty\) bound on \(V\) is \(C_1\beta\|v\|_2\). No heat trace is compared between different volumes.

## 2. A six-edge-only frame, including bent loops

For each spatial edge \(e\), any two distinct ordinary faces \(p,p'\) incident to it bound a simple six-edge circuit \(p\oplus p'\). The four incident faces include coplanar and perpendicular choices. Put \(S_p=\sum_{f\in p}w_f\) and \(B_{pp'}=\sum_{f\in p\oplus p'}w_f=S_p+S_{p'}-2w_e\), with no oriented signs in these representation-weight sums. Fix \(p\) and choose two further distinct faces \(p',p''\) at \(e\); then
\[
 2(S_p-w_e)=B_{pp'}+B_{pp''}-B_{p'p''}.
\]
As \(\sum_{e\in p}(S_p-w_e)=3S_p\), first reconstruct \(S_p\) from these expressions and then \(w_e=S_p-(S_p-w_e)\). Each use is local and each circuit enters only boundedly often. Therefore
\[
          \|w\|_2^2\le C_2\sum_{\ell\in\mathcal L_6}|S_\ell(w)|^2 .
 \tag{3}
\]
This cannot be inferred merely from a plaquette-plus-rectangle frame: it uses the entire six-edge family with no degree-four row at all. Distinct circuits have unique shared-edge subdivisions. In the nonaliasing ordinary grid, the outer vertices are those of the shared edge and its two adjacent side pairs; the original shared edge is the only nearest-neighbor chord of that boundary. This holds both in the flat and the bent case. The fundamental traces are mutually Haar orthogonal, and their strong-coupling ground amplitudes are
\[
          \langle\chi_\ell,\phi\rangle=\beta^2/8+O(\beta^3)
                              \quad(\ell\in\mathcal L_6).
\]
As in the predecessor, center signs force any term at order two to have mod-two boundary \(\ell\), and the unique pair contributes precisely \(1/2\) after internal Haar integration; no planar-area shortcut was used. Thus for the orthogonal projector \(P_L\) onto these loops, the actual kinetic propagation gives
\[
           \|P_L CD_w\phi\|\ge c_2\beta^8\|w\|_2
 \tag{4}
\]
by (3), \(d_1\sim1\), and \(k_1^6\asymp\beta^6\). These are eigenfunctions of \(C\), not an identification of their labels with physical energy.

## 3. Exactly cancel the plaquette projection and isolate the residual

The invariant degree-four sector \(P_4\) consists exactly of the fundamental elementary plaquette loops. At this even torus degree five is absent: a positive-label graph has minimum nonzero degree two at every touched vertex, and on a simple bipartite lattice it needs at least a four-cycle; a four-edge cycle has equal labels by the two-valent invariants, giving degree a multiple of four, and a fifth support edge cannot attach as a chord or dangling edge. There are no length-four winding aliases. This is the only even-torus condition used for the upper rate below.

Project (1) onto \(P_4\). The map of \(v\) into this projection is \(c_0 V/2\) plus a term of norm \(O(\beta^5\|v\|_2)\): use (2) for \(V(C\phi-c_0)\) and the centered magnetic \(b C\phi\) projection, and \(C\le\beta^4\) on the \(P_4\) projection of \(C(\phi V)\). The coordinate functions \(\chi_p\) are orthonormal. Thus this map is invertible onto \(P_4\) for small \(\beta\); its smallest singular value is bounded below by \(c_3\beta\). The electric contribution is \(O(\beta^5\|w\|_2)\). In particular there is a unique linear choice \(v_*(w)\) making \(P_4\Psi=0\), with
\[
  \|v_*(w)\|_2\le C_3\beta^4\|w\|_2,\qquad
  \|v-v_*(w)\|_2\le C_3\beta^{-1}\|\Psi\| .
 \tag{5}
\]
This magnetic tuning is used to test the strongest possible cancellation, not to fit the actual physical coefficients.

For the six-edge projection the \(c_0 V/2\) term vanishes identically. The remaining terms of (1) other than \(CD_w\phi\) have norm at most
\[
 C_4\big(\beta^6\|v\|_2+\beta^{10}\|w\|_2\big)
\]
there: the undressed product \(V(C\phi-c_0)\) uses (2), the Markov-conditioned magnetic term gains \(\beta^6\) in \(P_L\), and the vacuum term uses \(P_L C\phi=P_L(C\phi-c_0)\) in (2). At \(v=v_*(w)\) this whole cost is \(O(\beta^{10}\|w\|_2)\), smaller than (4). For arbitrary \(v\), substitute (5) and absorb the fixed small powers of \(\beta\) to obtain \(\|\Psi\|\ge c_4\beta^8\|w\|_2\). Combining with the projection bound in (5) proves the lower side of the following two-sided estimate:
\[
 \boxed{\quad \|Q(J_e+J_m)\Omega\|
         \asymp \beta^8\|w\|_2 + \beta\|v-v_*(w)\|_2. \quad}      \tag{6}
\]
For the upper at \(v_*(w)\), \(P_4\Psi=0\) exactly. The nonconstant complement has total degree \(\ge6\); the linear term of \(\phi\) is strictly in \(P_4\). Thus \(\|CD_wP_{\ge6}\phi\|\le C_5\beta^6\|w\|_2\,O(\beta^2)\). The remaining terms in (1) satisfy the same upper bounds as above for the entire \(P_{\ge6}\), since \(P_{\ge6}C\le\beta^6\) and \(P_{\ge6}V=0\). Finally \(\langle\phi,\Psi\rangle=0\) in (1) bounds its constant part by \(c_0^{-1}\|\phi-c_0\|\) times its nonconstant norm; no other unresolved constant mode appears. The general upper follows by adding the magnetic difference, whose norm is \(O(\beta\|v-v_*\|_2)\). Converting back from \(\Psi\) to \(q\) preserves both inequalities at fixed regulator in the stated strong-coupling range.

## Falsification, attribution, and scope

The joined bare signed mark has nonzero separated vacuum response \(\langle q,K^\ell q\rangle>0\) for every allowed nonoverlapping step lag \(\ell\), for any \((w,v)\ne0\) when \(\beta\) is sufficiently small. Injectivity of \(K\), not a lower gap estimate, is what gives strict positivity. The same nonzero vacuum-to-excited entry contributes to the dynamic part of any original-period positive repeated-mark trace admitting its disjoint blocks. Equation (6) is a bound on the vacuum source **before a specified positive time attenuation**, not a uniform time-band or mass bound. A generic magnetic function outside the span of literal plaquette multiplication can exploit other directions, so the word “arbitrary” in (6) is limited to the stated magnetic coefficients.

The soluble \(\beta^8\) residual uses the actual magnetic vacuum dressing and needs bent loops in its full frame. Treating separate signs as independent would miss the exact cancellation of \(P_4\); treating \(P_4\) as the whole neutral source would miss (4). The [previous even bank comparison](2026-12-01-exact-even-electric-magnetic-bank-source.md) preserved mixed separated correlations but did not bound this residual. The [native reconstructed stress labels](2026-12-04-native-magnetic-stress-bridge-ordered-commutator.md) are different insertions with fixed physical renormalization; they are neither equated to this bare pair nor retuned using \(v_*\).

A vacuum response at small \(\beta\) is not an exclusion of gapless Maxwell, logarithmically soft or hidden channels in the continuum and does not control all common thermal excitations, rare relative error, or a mass-shell comparison. This bounded experiment settles the specific electric-versus-magnetic cancellation test at a finite regulator. Do not optimize additional strong-coupling loop orders without a physical bridge. The remaining decisive test is genuinely normalized two-source propagation at fixed physical separation or energy/momentum, including the shared exterior. The inverse-5/2 stress moment, null weight, and common physical mass gap remain open.

[Reproduction](verify-wilson-mixed-electric-magnetic-residual.mjs): 15,354 exact unique actual six-edge boundaries, 30,708 local integer-frame identities, nine signed frame tests, and 3,069 checks of the ground-conjugated formula and orthogonality in positive transfer comparators. These are supporting fixtures, not numerical input to the characteristic-zero proof or external verification.
