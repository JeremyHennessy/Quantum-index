# Extended rational checks of the actual shared-edge antipodal trace

Use the exact graph, antipodal slice, Haar-mean-one normalization, and full-residual pointwise certification from LOCAL-RATIONAL-SHARED-EDGE-TRACE-PILOT.md. The same argument applies for these nine fixed input cases, whose dimensionless couplings are at most 2. Indeed the spectral separation remains valid if the computed gates pass, and the proof of the normalization bound uses (m^2ge1-2t/9ge1/2) for (tle9/4). The script asserts this range and compares the outputs of the same rational certificate; changing the degree changes the trial only, with no change to the actual eigenproblem.

| t | Trial degree | ceil(10^16 × point error) | floor(10^16 × trial difference) | True ordering certified |
|---:|---:|---:|---:|:---|
| 1/32 | 4 | 200005 | 2934371341 | yes |
| 1/8 | 4 | 269338674 | 46947260659 | yes |
| 1/4 | 4 | 11635960899 | 187754728249 | yes |
| 1/2 | 4 | 597895971534 | 750469882761 | no |
| 1 | 4 | 38822391688763 | 2993095047255 | no |
| 1/2 | 6 | 465925064 | 750470537670 | yes |
| 1 | 6 | 120828063241 | 2993136961471 | yes |
| 1 | 8 | 407638333 | 2993136809212 | yes |
| 2 | 8 | 621156825743 | 11834471979880 | yes |

Each positive result certifies that the actual trace at x=0 exceeds the actual trace at x=1/2, after subtracting two point errors. At t=2 the rational lower bound on that difference is 10592158328394/10^16. The two degree-four failures are inconclusive, not opposite signs. Run `python3 verify_extended_rational_trace_checks.py` from the directory containing the original rational verifier, with SymPy. These are discrete coupling and point checks. They prove neither interval control, full radial concentration, arbitrarily large coupling, nor a conditional gap bound.
