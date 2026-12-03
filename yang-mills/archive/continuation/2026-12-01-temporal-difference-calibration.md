# A temporal-difference calibration: arbitrarily fast power decay need not open a gap

**Scope:** actual stationary Wilson positive transfer, fixed spatial cutoff first, and the contact-free physical norm from the [preceding test](./2026-12-01-contact-free-positive-time-spectral-test.md). This gives a uniform relative *filtered* estimate at physical times, not a decay rate for the original packet.

Let ψ be the centered physical vector of a gauge-invariant positive-time mark. Take positive physical delay h=m a with m integer and k≥1. The vector ψ_k=(I−P^m)^k ψ is realized by the alternating binomial combination of k+1 forward time shifts of the same mark. Thus it remains gauge invariant, finite in time for fixed k,h, with support no closer to the reflection slice. The contact projection gives the same physical vector before and after this combination. Let dν(E) be the positive spectral measure of ψ on finite E. The measure after filtering consists of

    (1−exp(−hE))^(2k) dν(E).

The centered vacuum is absent, and this factor is strictly positive for every E>0. Thus it leaves the positive spectral support, including any accumulation at zero, unchanged. It can kill an exact E=0 atom if one had not already centered; kernel components of P do not survive strictly positive time.

## Uniform bound and what it normalizes

For s,t>0 put C(s)=<ψ,exp(−sH_a)ψ>. For the unrenormalized filtered state,

    <ψ_k, exp(−(s+t)H_a) ψ_k> / C(s)
       ≤ [t/(t+2kh)]^(t/h) [2kh/(t+2kh)]^(2k)
       ≤ (2kh/t)^(2k),

whenever C(s)>0. Set u=exp(−hE) and maximize u^(t/h)(1−u)^(2k) on [0,1]; its exact maximum is at t/(t+2kh). This holds independently of cutoff, volume and source normalization because the denominator is the *unfiltered positive-time norm* with the same normalization. For any fixed k it yields an arbitrarily chosen power t⁻²ᵏ for this different filter. At no point did it bound the spectral mass of the unfiltered packet below a positive energy. Checked 12,736 numerical test values and 64 maximizers (maximum relative residual 1.45×10⁻¹⁴).

One cannot divide by a lower bound on the filtered positive-time norm without independently establishing it; that norm may vanish with the cutoff or with k. Nor may one select k proportional to delay and report the resulting upper bound as exponential decay for one fixed local field: the time support of the observable and the family of vectors then grow with the delay. A gapless probability profile dν=E^α exp(−E)dE (α>−1) makes this distinction explicit. The filtered positive-time correlation has asymptotic h^(2k) Γ(α+2k+1)t^(−α−2k−1) at fixed k,h by rescaling E=u/t and dominated convergence. Its positive support still reaches arbitrarily small E. This is a spectral control example, not a Wilson spectral profile.

**Decision:** temporal differencing is legitimate for removing exact zero-frequency components or calibrating sign/cutoff effects, but no number of fixed higher powers is evidence of a positive threshold on its own. For the actual Wilson target the missing input is a cutoff-stable, nonzero physical-time packet norm together with late-time suppression, or an interacting mechanism bounding low-energy overlap directly. Do not keep increasing filter order as a substitute.