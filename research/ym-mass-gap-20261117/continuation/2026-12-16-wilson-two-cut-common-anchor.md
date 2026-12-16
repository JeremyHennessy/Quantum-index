# Source-weighted common-anchor estimate for the original two-cut Wilson residual

2026-12-16 UTC · Track A C/D1 · base 6ec8c369f53acf8981e9dac3aa28f84d75c825c9. This advances a conditional estimate for the *joint* part of the actual signed source. It does not prove that its hypotheses are paid at physical scales.

## 1. Keeping the complete signed source and the original period

Use the [literal two-cut construction](2026-12-16-wilson-two-cut-residual.md): for compact Wilson transfer T, K=T^m, two-cut law w(dx dy)=K(x,y)^2 dx dy/Tr(T^(2m)), its marginals mu and Q(x,dy)=w(dx dy)/mu(dx). H is the actual antisymmetric predictor of the full signed mark, including both electric and magnetic terms at the same normalization. The earlier result gives
```
 C_s - C_(B/2) = <b,(I-Q)^(-1)b>_mu + (1/2)||R||_w²
```
with b(x)=E[H(X,Y)|X=x] and R=H-f(X)+f(Y) of zero conditional expectation at either cut. At a finite compact Wilson regulator this follows from positive transfer and its two-cut factorization; [Lüscher, Theorem 1](https://bib-pubdb1.desy.de/record/396349). Q is auxiliary and may not be interpreted as the physical Hamiltonian. The previous one-cut example shows that it is not enough to bound the first term.

Write q_x=dQ(x)/d mu and define s_xy(z)=min(q_x(z),q_y(z)), u_xy=q_x-s_xy, v_xy=q_y-s_xy; the last two have equal mass delta_xy=1−int s_xy d mu. These are actual cut-law likelihoods: s is a shared conditional anchor, and u,v are the two disjoint failure masses. No independence of the ends or uniform likelihood bound is assumed.

Let c_H(x,y,z)=H(x,y)+H(y,z)+H(z,x), which is invariant to any subtraction of a cut gradient. Define the nonnegative numbers
```
 C = int w(dx dy) mu(dz) s_xy(z) |c_H(x,y,z)|²,
 A = int w(dx dy) delta_xy |R(x,y)|²,
 D = int w(dx dy) mu(dz) u_xy(z) |R(x,z)|².
```
Then the actual joint residual U=||R||²_w satisfies
```
 U <= sqrt(U*C) + A + 2 sqrt(A*D).                       (1)
```
In particular if A≤a0 U and D≤d0 U with a0+2 sqrt(a0 d0)<1, then
```
 U <= C / (1-a0-2 sqrt(a0 d0))².                          (2)
```
This is a source-relative criterion; A and D need not be small for other observables, or on all configurations. D≤U by u≤q_x and integration over y. As a convenience, a uniform delta≤d gives the more restrictive bound with denominator (1-d-2 sqrt(d))² for d+2 sqrt(d)<1. Do not require global uniform overlap in an extensive system.

**Proof.** For w-a.e. x,y, the two zero conditional means give exactly
```
 R(x,y) = int s_xy c_H d mu
        + delta_xy R(x,y) + int v_xy R(y,z) d mu - int u_xy R(x,z) d mu.
```
Pair with R(x,y) in L²(w). Cauchy–Schwarz bounds the common piece by sqrt(U C), since int s_xy≤1. The middle term is A. Each tail inner product is at most sqrt(A D); the v-side has the same norm by exchange of x,y and reversibility of w. This proves (1); finite compact kernels justify integrability, or the general result follows with the square integrability of the displayed quantities. This is not a factorization of rare events; each charge includes the actual local source where the two anchor laws disagree. The edge-gradient/cycle distinction is classical [Jiang–Lim–Yao–Ye, Definition 2 and the Hodge decomposition](https://arxiv.org/abs/0811.1067). The use here is a coupling inequality with exact conditioned Wilson weights, not a new general Hodge decomposition.

**A usable upper certificate without computing R.** For any cut function f0, put H0=H-f0(X)+f0(Y). Let A0,D0 be the same formulas with H0 instead of R. Define g(x)=E[H0(x,Z)|X=x] using Z~Q(x). Subtract g(X)−g(Y) from H0. By conditioning on the common anchor versus the two unmatched anchors, Jensen gives an upper bound on the squared norm of this explicit remainder by C+3 A0+6 D0. To see it, use a maximal coupling of Q(x) and Q(y); it puts s on the common event. On the failure event, bound the square of H0(x,y)+H0(y,Z_y)−H0(x,Z_x) by three times the sum of the three squares. Integrate with w. This explicit remainder belongs to the original coset modulo gradients, so U≤C+3A0+6D0. Thus measured source-weighted unusual fields can enter as an additive debit; the criterion need not measure the unknown optimal R.

## 2. Removing irrelevant spectator cost without removing a coherent source

Let a separately justified projection pi of each cut give a pair law w_pi. If an antisymmetric h(pi X,pi Y) approximates the **complete** H in L²(w) with error E, the full residual norm is at most E+sqrt(U_pi), where U_pi is computed for h under w_pi. Indeed a candidate coarse minimizing gradient is also a full cut gradient, and lift is isometric on edge functions. The same inequality holds with an infimizing sequence. This pays approximation error **in the same normalized source units**, not generic total variation. Without an actual bound on E, this does not permit removing coherent, low-momentum, or exceptional fields. The earlier exact one-cut-blind four-state mark has U>0; it cannot be made to vanish by this estimate because its cyclic source or its unmatched debt is positive.

**Gapped spectator falsification.** On N independent discrete two-state sites choose the symmetric stochastic single-site T with eigenvalues 1 and 0<r<1 and strictly positive entries (lattice time step a). The physical product transfer has smallest vacuum-relative excitation −log r/a, uniformly in N. At the original half-period m the two-cut conditionals Q are product binary-flip laws with p=(1−r^m)²/((1−r^m)²+(1+r^m)²) in (0,1/2). Conditional overlap for two cuts separated by Hamming distance d is at most [2 sqrt(p(1−p))]^d by min(u,v)≤sqrt(uv) and tensorization of affinity. Under the original joint w, d~Bin(N,p); mean overlap is ≤(1−p+p·2 sqrt(p(1−p)))^N, vanishing exponentially. Thus full-cut overlap is a false necessary condition even in an extensive physically gapped comparator. For a source restricted to a fixed active subsystem, with independent spectator transfer and identity insertion on spectators, the literal two-cut H factors exactly, E=0 for projection to the active system, so the comparative cost is unchanged when spectators are added. For Wilson, physical source locality alone does not prove the conditional H factors; the exterior approximation E is the missing interacting step.

## 3. Verification and decision

[Independent finite checks](verify-wilson-two-cut-common-anchor-2026-12-16.mjs) checked (1) and the explicit certificate in 216 reversible weighted laws by constructing row-zero currents independently of the common-anchor formula and checked Hamming overlap in 192 product comparisons. Analytic proof retains both tails and the error E. This gives a quantitative way to bound the joint residual, which did not follow from one-cut contraction. It does not establish that C, A0 and D0 are small at fixed physical separation under Wilson refinement. The one-cut inverse term also remains separate. Positivity, Maxwell and gapless logarithmic behavior, unseen spectral states, magnetic sign cycles and rare normalization cannot be excluded by conditioning. Next test a physically localized but genuinely two-cut retained scale whose calibrated error E and matched/unmatched **signed** response are estimable under the unchanged Wilson law. Do not pursue full-cut overlap or use it as evidence of a physical mass gap.
