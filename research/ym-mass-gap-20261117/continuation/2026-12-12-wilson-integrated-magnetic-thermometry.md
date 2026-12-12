# Weak-coupling Wilson magnetic response: local square-sum cost integrated along the actual coupling path

2026-12-12 UTC · Track A C/D1 · base 96fea0514210558f4cbdf929e7396e2dc7e4c184. Nonperturbative native Wilson bound at finite regulator. It is a control of a finite-comparison debit, not a decay or mass-gap estimate.

**Result.** A change of the bare magnetic strength on a specified set of \(m\) spatial plaquettes per slice has an actual centered, same-period response bound at weak coupling. After integrating over any subinterval of length \(\ell\) of the specified coupling path, the leading same-slice \(L^p\) cost is \(C\sqrt{pm\ell/\beta}\), rather than an operator-norm price linear in the changed volume. The corresponding half-path cost is \(C\sqrt{pmN\ell/\beta}\). The bounds include explicit lower-order terms. The half-path proof charges the correlated exterior mean rather than declaring it zero. No spatial decay factor or pointwise bound in the native coupling is proved.

## Original setup

Use the finite compact SU(2) Wilson law with fundamental normalized plaquette action \(h_p=1-\Re {\rm tr}(U_p)/2\), common \(\beta\ge1\), and even original temporal period \(N\). Work on the compatible nonaliasing native pages of the [joint original plaquette moment](2026-12-02-native-bare-joint-scaled-energy-exponential-moment.md), including its geometric and period hypotheses. Fix a set \(\Gamma\) of \(m\ge1\) distinct spatial plaquettes on a slice. Use the same set on every slice, with no changes to the temporal action. Put \(V_j=\sum_{p\in\Gamma}h_p\) on slice \(j\) and \(S=\sum_{j=0}^{N-1}V_j\). A real parameter \(u\) changes precisely these plaquette coefficients from \(\beta\) to \(\beta+u\). Let \(\mathbb E_u\) denote the resulting full periodic Wilson law, \(Z_u\) its partition, and \(\Phi(u)=\log(Z_u/Z_0)\). Slice expectation of \(V_j\) is independent of \(j\). All proposals keep the same physical gauge space, background geometry, and heat period. The temporal Hilbert–Schmidt kernel representation is the [positive Wilson site transfer](https://bib-pubdb1.desy.de/record/396349) with its Gauss averaging.

Choose a fixed \(0<\eta<1/8\) in the cited joint moment bound. For every interval \(I\subset[-\eta\beta/4,\eta\beta/4]\) of length \(\ell>0\), and \(2\le p<\infty\), we prove
\[
\begin{split}
 \int_I \|V_0-\mathbb E_uV_0\|_{L^p(\mu_u)}\,du
     &\le C_\eta\left[\sqrt{p\,m\,\ell/\beta}+p\,\ell/\beta\right],\\
 \int_I \|S_+-\mathbb E_uS_+\|_{L^p(\mu_u)}\,du
     &\le C_\eta\left[\sqrt{p\,mN\,\ell/\beta}+p\,\ell/\beta\right].       \tag{1}
\end{split}
\]
Here \(S_+=V_0/2+V_{N/2}/2+\sum_{j=1}^{N/2-1}V_j\), the actual half clock with its two shared endpoints. The variance-scale terms are uniform in ambient volume, cutoff, strength, period and positions of \(\Gamma\) under the declared inputs; constants are not functions of an unmarked total heat trace. The interval can begin at the exact isotropic value \(u=0\); no alternative tuned coupling is substituted for that endpoint.

## 1. Price the area under the true magnetic susceptibility

The cited native bound applied to the \(mN\) different marked faces gives \(\log \mathbb E_0 e^{\eta\beta S}\le C_\eta mN\) and hence \(\mathbb E_0S\le C_\eta mN/\beta\) by Jensen. The compact finite-regulator Gibbs integral is smooth and
\[
       \Phi'(u)=-\mathbb E_u S,\qquad \Phi''(u)=\operatorname{Var}_u S .
\]
For \(-\eta\beta\le u\le0\), use monotonicity of \(S\ge0\) and the moment bound: \(0\le\Phi(u)\le C_\eta mN\). For \(0\le u\le\eta\beta\), \(0\ge\Phi(u)\ge-u\mathbb E_0S\). An interior backwards secant of this bounded convex function implies \(0\le-\Phi'(u)\le C_\eta mN/\beta\) for \(|u|\le\eta\beta/2\). Thus
\[
      \int_{-\eta\beta/2}^{\eta\beta/2}\Phi''(u)\,du
             \le C_\eta mN/\beta .
\]
Define \(\Psi_u(s)=\log\mathbb E_u e^{s(S-\mathbb E_uS)}=\Phi(u-s)-\Phi(u)+s\Phi'(u)\). Taylor's formula with **positive** remainder and Fubini give, for \(|s|\le\eta\beta/4\),
\[
        \int_I \Psi_u(s)\,du\le C_\eta mN\,s^2/\beta.                   \tag{2}
\]
The estimate is valid on an arbitrarily short \(I\) in the admitted interior. It does not assume \(\Phi''\) bounded at each \(u\).

## 2. Two exact moment comparisons, retaining the full correlated law

**A true spatial slice.** Let \(T=T_u\) be the physical site transfer before vacuum rescaling; the actual magnetic perturbation has \(T_{u-s}=e^{sV_0/2}T e^{sV_0/2}\). Write \(D=e^{sV_0}\). The trace of the \(N\)-th power is the same as that of \(B=T^{1/2}DT^{1/2}\), by cyclicity or equal nonzero positive spectra. In a complete \(T\)-eigenbasis, scalar Jensen for the spectral measure of \(B\) gives \(\operatorname{Tr}B^N\ge\sum_i\lambda_i^N\langle i|D|i\rangle^N\). Another scalar Jensen, with normalized weights \(\lambda_i^N/Z_u\), yields
\[
  Z_{u-s}/Z_u\ \ge\ \left(\operatorname{Tr}(D T^N)/Z_u\right)^N
                       =(\mathbb E_u e^{sV_0})^N .
\]
The equalities involve only genuine bounded multipliers and positive trace ideals. No diagonalization of \(V_0\) in the energy basis or bounded inverse of \(T\) is used. After centering by \(\mathbb E_u S=N\mathbb E_uV_0\),
\[
 \log\mathbb E_u e^{s(V_0-\mathbb E_uV_0)} \ \le\ \Psi_u(s)/N .         \tag{3}
\]
The entire time factor cancels from the single-slice bound, even for spatially nonuniform \(\Gamma\).

**The actual half path.** Given the two complete endpoints \(E\), the two halves with their seam half-prices are independent, identically distributed under reflection. Thus \(S=S_++S_-\), \(\mathbb E_u S=2\mathbb E_uS_+\), and
\[
 e^{\Psi_u(s)}=
  \mathbb E_u\!\left[\mathbb E_u(e^{s(S_+-\mathbb E_uS_+)}\mid E)^2\right]
       \ge \left(\mathbb E_u e^{s(S_+-\mathbb E_uS_+)}\right)^2.        \tag{4}
\]
This is a comparison exploiting the **conditional** product followed by the correlated marginal, not a product of unconditional Wilson moments. In particular the original law pays both \(\mathbb E\operatorname{Var}(S_+\mid E)\) and \(\operatorname{Var}(\mathbb E[S_+\mid E])\); the latter stays in the square. The complete source covariance with \(S_+\) still need not be small.

Equations (2)–(4) let \(J_u(s)\) be the larger of the log-moments at \(\pm s\) of either centered variable \(X_u\). Then \(\int_I J_u(s)du\le C mD_0 s^2/\beta\), where \(D_0=1\) for a single slice and \(D_0=N\) for a half. For \(s>0\), \(\Pr_u(|X_u|>(J_u(s)+\log 2+x)/s)\le e^{-x}\). Integrating that tail or comparing with an exponential random variable gives \(\|X_u\|_p\le(J_u(s)+C p)/s\). Integrate first over \(u\), then choose \(s=\min(\eta\beta/4,\sqrt{p\ell\beta/(mD_0)})\). The two regimes give (1), with no assumption that different Wilson plaquettes fluctuate independently. A full fixed-fraction corridor has mean single-slice norm \(C_\eta(\sqrt{pm}+p)/\beta\); for the half it is \(C_\eta(\sqrt{pmN}+p)/\beta\). Inside a very narrow fixed-base interval the price is \(\sqrt{\ell/\beta}\), not a uniform local Lipschitz derivative.

## 3. What this pays for the original signed, resolved comparison

Use the [finite Wilson comparison](2026-12-12-wilson-finite-source-weighted-resolvent.md) with \(u\) itself as the interpolation parameter, so the tangent multiplier is \(W=-V_0\). Retain its actual marked core \(F_u\), same normalization, and genuine right guard \(r>0\), with \(N\ge4\max(d,h+r)\). Set \(p_* =N/r\) and \(M_*=\sup_{u\in I}\|F_u\|_4\) in each true original-period law. The reported \(M_*\) must be paid independently in physical units; no such bound is inferred from plaquette moments. By Hölder, the half score term in its source derivative costs at most \(M_*\|S_+-\mathbb E_uS_+\|_4\) (sign has no effect on this bound). The commutator on the actual Cauchy-resolved packet uses slice moments with exponents \(\le p_*\), so monotonicity in \(p\) and (1) apply. In addition to the initial Cauchy readout, the integrated error is at most
\[
 \int_I\|\partial_uF_u\|_2\,du+
 C_\eta M_*\left[
  \sqrt{mN\ell/\beta}+\ell/\beta+
  {h\over\delta}\big(\sqrt{p_*m\ell/\beta}+p_*\ell/\beta\big)\right].      \tag{5}
\]
This works without a fixed weak-field expansion, rare-field truncation, Dobrushin smallness, a derivative at a convenient different base, or a global log-transfer norm. Formula (5) is a finite comparison, not a bound on the initial readout. A **fixed physical momentum comparison** further requires the perturbation to respect translations, as for a complete orientation family; otherwise only a fixed frequency center on the genuine common space is justified. For a remote finite \(\Gamma\) this supplies a support-count response bound for the full normalized half packet and a frequency-only clock bound, not a spurious simultaneous momentum localization. Scale factors \(N,h,\delta\) and the true source normalization are not improved by (1).

## Falsification, attribution, and next test

The uncentered joint moment and reflection do not imply pointwise square-root-in-size fluctuations. As a strictly positive gapped finite-matrix control, take \(T=\bigl(\begin{smallmatrix}1&\epsilon\\\epsilon&1\end{smallmatrix}\bigr)\), \(\epsilon=1/(100N)>0\), with spatial score taking values \(0,m/\beta\) on its two states. It obeys the full uncentered assumption by the deterministic bound \(S\le mN/\beta\). At \(u=0\) the slice is balanced and its variance is \(m^2/(4\beta^2)\); most loop weight has no switches, so exterior conditional means can dominate the full fluctuation. The finite transfer has a strictly positive gap at each regulator, not a uniform physical gap claim for this sequence. This shows exactly why the integrated curvature step cannot be upgraded by reflection, the bare moment, or subtracting the common mean alone. It is not a counterexample to the Wilson action. The same scalar convexity inequalities also hold in gapless settings and do not distinguish Yang–Mills from Maxwell or eliminate hidden and logarithmically soft weight. Rare relative amplification and coherent exterior fields can still appear in the normalized source factor.

The local action moment and transfer positivity are prior inputs as cited; the slice argument is ordinary spectral Jensen, and the half comparison is ordinary conditional Jensen with the real seam. The mathematical gain is their joint use with the **actual** compact Wilson susceptibility to bound the finite, original-period resolved source comparison at weak coupling, localized to the deformed face set. No originality claim. Next seek an actual small connected magnetic response at *fixed* physical separation, not another coupling-averaged bound without a qualified spectral reference. The stress inverse-5/2 moment, exact null exclusion, continuum existence and common gap stay open.

[Reproducible checks](verify-wilson-integrated-magnetic-thermometry.mjs): 2,016 exact single-slice moment comparisons; 2,016 exact half-path moment comparisons; 1,680 genuinely noncommuting slice cases among those checks; 120 scalar curvature integration checks; 24 exact sharpness-control checks. These verify the separated algebra and negative control, not physical volume refinement or external review.
