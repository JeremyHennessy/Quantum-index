# Axial fallback churn reduces to one deterministic margin distribution

2026-12-02 UTC. This bounds the diffuse change of the actual axial eligibility costs and identifies the remaining shell term. It does not assert a probability law for that shell in the Wilson ensemble.

Use two fields U,V on one embedded patch in the same fine gauge, with \(D_1=\sum_e|U_e-V_e|\), side H and face chord sums F,F'. For a fixed ordered root p, the axial-gauged raw edge at x uses the transports from p to the two endpoints and the original edge. Its **cost** difference is at most the link chord difference plus the two path differences, by bi-invariant triangle. Sum over internal edges and average p uniformly, then optionally average orders. Each endpoint is repeated at most a fixed degree. For uniform p and x, a deterministic ordered route crosses any fixed fine edge with probability \(O(H^{-3})\) by its three fixed transverse endpoint coordinates; changing the endpoint weight by its bounded degree only costs a constant. There are \(O(H^4)\) endpoints. Telescoping the paths therefore proves
\[
 E_{\rm tag}|\operatorname{axialCost}(U)-\operatorname{axialCost}(V)|
 \le CH D_1.
\]
The same face triangle gives \(|F-F'|\le6D_1\), since each edge belongs to at most six internal plaquettes.

If \(F>0\) and \(F'\ge F/2\), let \(m_t(U)=\operatorname{axialCost}(U,t)/(HF)\). The [uniform root average bound](2026-12-02-axial-fallback-eligible-fraction-and-paired-transport.md) gives \(E_{\rm tag}\operatorname{axialCost}(U,t)\le12HF\). Split the normalized difference into an unnormalized difference divided by \(HF'\), and the original cost times the change in inverse denominator. Then
\[
 E_{\rm tag}|m_t(U)-m_t(V)|\le C D_1/F .
\]
The bound is invariant under an identical gauge change of both input representatives; \(D_1\) need not be a quantity intrinsic to either input alone.

For the native axial factor \(c_{\rm ax}\), a tag eligibility change is possible only if \(|m_t(U)-c_{\rm ax}|\le h\) or \(|m_t(U)-m_t(V)|>h\). Hence for \(h>0\),
\[
 \frac{|E\triangle E'|}{|T|}
 \le \frac{|\{t:|m_t(U)-c_{\rm ax}|\le h\}|}{|T|}
          +\frac{CD_1}{hF}.
\]
At constructive factor 16, at least \(1/7\) of the original tags have \(m_t(U)\le14\); except at most \(CD_1/F\) fraction, these stay eligible when F' is comparable. This guarantees shared tags but does not make the entire eligible laws close: a large fraction of other tags might lie near threshold. The selected numerical factor must still be verified, and a small face denominator cannot be assumed for a relative estimate.

This makes the remaining fallback price explicit: the normalized margin-shell fraction under actual paired fields, or a source-weighted substitute that need not control the whole eligible law in total variation. It is not a small probability claim, an arbitrary-depth trace bound or a mass-gap result. Independent internal review checked the endpoint congestion, face degree, and ratio estimate.
