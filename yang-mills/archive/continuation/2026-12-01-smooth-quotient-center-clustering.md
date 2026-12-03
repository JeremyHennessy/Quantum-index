# Truncated center-flux correlations in a smooth, free open Wilson box

**Review checkpoint.** Part A of the working plan established true finite-volume repair costs and rarity, not conditional multiscale influence. Part B showed why straight orientation erasure, absolute loop-word expansions and locally balanced quadratic sources do not give physical decay. The compact center-lift split below now yields one conditional interacting result. It leaves both true Wilson boundary/frustration transfer and the continuous quotient correlations open. Part C (normalized physical stress separation and a common spectral rate) is not passed. The fixed-spacing results remain separate.

Follow the exact [open-box center gas](./2026-12-01-smooth-quotient-center-component.md): the box is contractible, center lifts unrestricted on the outer boundary, and every face in the frozen SO(3) quotient has a positive lift of angle ≤ρ<π/6. In particular r_p=|Re B_p|≥r₀=cosρ. The negative physical signs are exactly a hard-core gas of closed connected components γ in the shared-cube plaquette graph (degree ≤20), with weight w_γ=exp(−2βΣ_{p in γ}r_p); incompatibility is overlap or adjacency. Write I_p for negative-sign occupation there and d(p,q) for the graph distance.

## Uniform conditional connected estimate

Put λ=βr₀ and assume λ≥2+log 1000. Then for every smooth frozen quotient, uniformly in the admitted open boxes,

    |Cov(I_p,I_q | quotient)| ≤ exp[−λ(d(p,q)+1)].

To prove it, give each γ capacity |γ| and exponential cluster weight exp[(λ+1)|γ|]. The incompatible weighted activity sum over γ′ is at most

    21 |γ| Σ_{m≥1} 400^(m−1) exp[−(λ−2)m]
      = 21 |γ| α/(1−400α),      α=exp[−(λ−2)].

This is strictly less than |γ| at the stated threshold. We used one plaquette in the closed unit neighborhood of γ per incompatible γ′ and a depth-first traversal bound for its size. Apply the rooted absolute convergence bound of [Kotecký–Preiss](https://doi.org/10.1007/BF01211762), in its log-activity expansion (equivalently expanded into connected incompatibility multisets). For an additional zero-weight test object of capacity one, incompatible with precisely the polymers containing p, the same sum is bounded by α/(1−400α)<1. Thus the sum of absolute connected log-cluster terms touching p, including the exp[(λ+1)K] weight with K the total polymer size counting multiplicity, is at most one. A self-incompatible zero-weight test object leaves the partition function unchanged.

Introduce local occupation fugacities exp(h_p), exp(h_q). The strict criterion persists in a neighborhood of h=0, so two derivatives of the convergent series give the conditional covariance (also for p=q using the second derivative). A term χ has multiplier n_p(χ)n_q(χ)≤K²≤exp(K), and only terms touching both faces remain. Connected incompatibility of a cluster implies its union is connected in the plaquette graph, hence K≥d(p,q)+1. Combining the reserved exp(K) and remaining exp(λK) proves the bound. No step treats occupation of disjoint components as independent.

A derivative in the abstract activity parameter r_q therefore satisfies |∂_{r_q} E[I_p|quotient]|≤2β exp[−λ(d(p,q)+1)]. By integrating along any segment of r-vectors inside [r₀,1]^faces, this is also a deterministic bound on the sensitivity to changes of the conditional magnitudes. The interpolation is in gas parameters and need not represent a continuous family of actual quotient link configurations. The all-positive normalization is deterministic given the quotient, and cannot be dropped from the full quotient marginal.

## What this does not bound

The full conditional curvature magnitude D_p=β(1−r_p)+2βr_p I_p has conditional connected contribution bounded by 4β² exp[−λ(d+1)]. But even for a law restricted to smooth quotients in free open boxes, total covariance also contains

    Cov( β(1−r_p)+2βr_p E[I_p|quotient],
         β(1−r_q)+2βr_q E[I_q|quotient] ),

in the **interacting quotient marginal**. No bound on that term follows from this result. In the unrestricted Wilson law one also must handle quotient configurations not smooth throughout the box and, for subboxes of the periodic regulator, relative boundary and global flux constraints. A connected negative sheet cannot simply be deleted when its relative cohomology or forced source forbids it. Neither a physical scaling limit nor a mass gap has been established.

## Fixture and next task

Enumerated all 2,048 face subsets of two cubes sharing one face. Exactly 512 satisfy both cube constraints, and every connected component in each of these patterns satisfies them separately. Direct normalization at β=9,10,12 and constant r=.9 confirmed the displayed covariance bound for two faces at graph distance two, with maximum observed ratio 2.80×10⁻¹¹. This checks the implementation, not the uniform analytic criterion.

Next isolate a single imposed boundary/flux constraint and test whether the **local** response far from a forced sheet remains controlled while respecting the actual relative sign class. If this cannot be proved without new information on the quotient, prioritize that continuous quotient rather than strengthening closed-component prefactors.