# The \(L^6\) endpoint fails for Paper I’s actual repeated Wilson class

December 15, 2026 UTC · Track B1 · base f7ce13129d22d2bf34ddf0869d0b517d4ca356f1. Additive to the [original-period Wilson manuscript](PAPER-I-ORIGINAL-PERIOD-CONSOLIDATED-2026-12-13.md). Frozen manuscript unchanged; no external review or priority claim.

**Result.** The arbitrary-original-mark \(L^6\) endpoint left open by the [one-link array](PAPER-I-HALF-PLANE-SOURCE-OBSTRUCTION-2026-12-15.md) is **false for the full admitted repeated class**. A single proper-subset rotation on two stored links at each marked vertex gives a genuine compact counterexample for every \(1\le p<8\). It uses a singly exposed witness cube per hit at the original period and works in fundamental SU(2) and standard SO(3), already for a fixed bounded gauge-invariant indicator at each specified \(p\). This does not settle \(p=8\) for the full class, the restricted one-link \(p=6\) endpoint, or the isolated one-hit endpoint.

## 1. One proper-subset rotation, two exact faces, one singly exposed cube

Work at fixed \(8\mid L\) on the isotropic four-torus, with original period \(N=L\). In every native strip and every vertex with even \(x_2\), select precisely the two outgoing stored spatial links in directions 1 and 3. Apply the **same** partial rotation to both selected links at that vertex in the actual kinetic insertion. This is one nonempty proper subset of the six incident links, not two independent twists at a vertex. The edited faces are \(01\) and \(03\) based at that vertex only; the target ends of these two links are not selected as incoming links by any other cut. In particular the only edited \(01\) and \(03\) faces are those at even \(x_2\).

For each hit choose the time lift of the \(12\) spatial square on its 1-link, into positive direction 2 when \(x_1\) is even and negative direction 2 when \(x_1\) is odd. Its opposite \(01\) face has odd \(x_2\); its other temporal faces are \(02\), which are never edited. The selected \(03\) face is not a face of this witness. The proper subset rotates two links but the witness remains literally singly exposed. Within a strip the opposite signs prevent adjacent 1-intervals from sharing a \(02\) face: their 2-intervals have lower endpoints of different parity. For the same 1-interval, hits with different even \(x_2\) have disjoint 2-intervals. Distinct \(x_3\) occupy disjoint planes. The \(01\) and \(12\) faces are identified by their 1-intervals, and can only be shared across neighboring time strips in the case of the spatial endpoints, charged at most twice. Parity and the same description hold across the periodic boundaries. This is exactly the earlier cube guard, with the allowed selection of two links in one hit.

## 2. Explicit compact fields and the original-law norm obstruction

Let \(s=(-1)^{x_0+x_1+x_3}\), \(u=(-1)^{x_2}\) and choose the actual real edge cochain
\[
 a_0=s(1/6+u/8),\qquad a_1=a_3=-s(1/12+u/16),\qquad a_2=0 .
\]
For the forward periodic curl this gives
\[
 (da)_{01}=(da)_{03}=s(1/2+3u/8),\qquad
 (da)_{02}=su/4,\quad (da)_{12}=-su/8,\quad (da)_{23}=su/8,\quad (da)_{13}=0.
\]
Exponentiate \(t a\) in a common compact circle and set \(x=t/8\). The two edited faces per hit have the same oriented angle \(7s x\), and hence are canceled by a **single** common twist of the proper subset with the appropriate sign. There are \(V/2\) hits and \(V\) edited faces, \(V=L^4\). Of the unedited faces, exactly \(3V\) carry magnitude \(x\), \(V\) carry \(2x\), and \(V\) are zero. With \(\psi(x)=1-\cos x\) and the representation's constant \(c_\rho>0\), the exact actions are therefore
\[
  S_0=c_\rho V[\psi(7x)+3\psi(x)+\psi(2x)],\qquad
  S_h=c_\rho V[3\psi(x)+\psi(2x)] .
\]
The ratio \(\psi(7x)/(3\psi(x)+\psi(2x))\) tends to \(49/(3+4)=7\) as \(x\to0\). For each fixed \(p<8\) choose a fixed nonzero \(x\) small enough so that \(S_0/p-S_h>0\). The strict sign extends to open sets of the full compact field and twist spaces before any limit. Gauge-saturate the field set \(E\) and conjugate the favorable twist neighborhood at each chosen root; its Haar measure is unchanged and the favorable exponent remains. As in the [fixed-indicator ratio](PAPER-I-ADJACENT-L2-OBSTRUCTION-2026-12-14.md#2-projection-criterion-and-a-fixed-indicator), for the trivial mask,
\[
 |\langle 1_E,R_J\rangle_{\mu_\beta}|/\|1_E\|_{L^p(\mu_\beta)}
       \ \ge\ c_E\,e^{c\beta}
\]
with the **original** partition convention; normalization cannot reverse the bound because \(Z_\beta\le1\). All constants are taken at a fixed geometry and before increasing \(\beta\). This refutes even a uniform constant source-norm estimate in this class, hence also a uniform estimate with the desired per-hit cutoff decay. It is not just an obstruction for a Gaussian replacement or an unbounded \(\beta\)-dependent source mark.

## 3. Sharp quadratic value for this geometry; exact limit of this compact witness

Compress the curl projection to the linear edit subspace: values in \(01\) and \(03\) are equal at each selected even \(x_2\); all other values vanish. Pair the two aliases \(k_2,k_2+\pi\). Put \(d_j=e^{ik_j}-1,\ a_j=|d_j|^2,\ b=a_0+a_1+a_3\). The projection onto exact two-forms has norm pairing \(\|\iota_{\bar d}B\|^2/\sum a_j\). On the prescribed equal pair of face coordinates, the numerator per unit \(B\) is \(m=a_0+|d_1+d_3|^2/2\le b\). Thus the compressed eigenvalue for \(b>0\) is
\[
  \tfrac12\left[\frac{m}{b+a_2}+\frac{m}{b+4-a_2}\right]\le7/8.
\]
For \(b=0\) it is zero by the flat convention. Indeed replace \(m\) by \(b\); the resulting expression is increasing in \(b\le12\) and convex in \(a_2\in[0,4]\). Equality occurs at \(k_0=k_1=k_3=\pi\) and \(k_2=0\) or \(\pi\), exactly the alias pair of our cochain. Enlarging this lattice or sampling more momenta cannot improve the linear ceiling for this arrangement.

The **particular compact witness family** cannot refute \(p=8\) by changing its amplitude either. The unit-circle telescope \(7=1+1+1+2+2\) gives \(|1-e^{7ix}|\le3|1-e^{ix}|+2|1-e^{2ix}|\). Weighted Cauchy–Schwarz gives the all-amplitude inequality \(\psi(7x)\le 7[3\psi(x)+\psi(2x)]\). It prevents a strict favorable action at \(p=8\) for these fields even at large angle. It is not an \(L^8\) bound for the actual law, nor a restriction on different configurations or layouts.

## 4. Literature scope and updated scientific claim

[Osterwalder–Seiler’s positive transfer](https://doi.org/10.1016/0003-4916(78)90039-8) and [Draper–Gupta’s character and split-site insertions, §§3.2–3.3](https://arxiv.org/html/2610.23681v1#S3.SS3) remain foundational and are not claims of novelty here. Their hypotheses do not establish or refute the relative original-field norm estimate for these repeated native-step partial rotations. The substantive difference is the common **two-link** proper-subset rotation together with the singly exposed cube: treating the two edited faces as independent twists would test the wrong action, and demanding that every edited face have a separate witness would instead change the manuscript’s hit class. Classify as a nontrivial extension of the original-period counterexample; wider priority remains unresolved. The verified large-\(p\) upper is unaffected and manuscript readiness remains B. These findings do not estimate the true physical stress or imply mass generation.

[Verification fixture](verify-paper-i-two-link-source-obstruction-2026-12-15.mjs): 664,282 checks of periodic placements, single-exposure charge counts, equal two-face twists, compact actions, the alias ceiling and the family-specific endpoint. The actual compact proof is analytic; fixtures supplement it, not external refereeing.
