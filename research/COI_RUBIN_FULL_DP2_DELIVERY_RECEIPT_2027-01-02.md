# Rubin Full DP2 — dated delivery receipt (2027-01-02 review)

**Scope:** research-only institutional release/access qualification. Pinned main `62f0af1c39630a51a21472a82132d40c6aced896`; current Observatory registry blob `524932c34125bf882b17a0741ffe716737792abf`. Follows [COI-3](../docs/COI3_RUBIN_DP2_ACCESS_PRODUCTS_2026-11-09.md) without rewriting the accepted forecast or changing the live registry. Existing programme `rubin`, releases `rubin-edp2` and `rubin-full-dp2`, milestone `rubin-dp2-full-2026`.

## Achieved release versus earlier forecast

The current official [DP2 documentation](https://dp2.lsst.io/index.html) dates Full DP2 to **2026-12-15**. The observatory's [recent data releases](https://rubinobservatory.org/for-scientists/data-products/recent-data-releases) independently lists that delivery date and proprietary access (two-year policy). The [dated RSP Data Services release notice](https://www.rubin.community/t/2026-12-15-rsp-data-lsst-cloud-dp2-now-live/13139), dated December 15, confirms availability at the Science Platform and specifies which pixel products were added. July 27 Early DP2 and December 15 Full DP2 are stages of the same v30 production, not separate independent observations. Dataset DOI [10.71929/rubin/3382528](https://doi.org/10.71929/rubin/3382528); release-paper DOI [10.71929/rubin/3377440](https://doi.org/10.71929/rubin/3377440), as listed by Rubin; paper text and peer-review status not independently established.

| Product | Qualified access/status |
|---|---|
| July catalogues and deep coadds | Previously delivered to rights holders; retained |
| Processed individual exposures, difference and template images | December 15 delivery notice; Butler, SIA and TAP access declared for rights holders |
| Unprocessed LSSTCam exposures | December 15 notice specifies notebook Butler access only at delivery; wider portal/API access forecast for early 2027, not confirmed here |

Cross-checks: [product index](https://dp2.lsst.io/products/index.html) (last modified December 11) lists the relevant image families separately; [access documentation](https://dp2.lsst.io/access/index.html) (December 15) explicitly retains the data-rights restriction. The documentation is publicly readable, not permission to access the data. No authenticated query, individual file retrieval or service-wide coverage test was performed. The official processing footprint is approximate (3,000 square degrees coadds and 15,000 square degrees single epoch); it is not a completeness claim. No new scientific Evidence, cosmological parameter measurement or dark-matter/energy inference follows from this release receipt.

## Proposed later current-state projection (not applied)

Keep the historic COI-0/3 records and IDs. On an independently approved versioned registry only, change the existing `rubin-full-dp2` record from planned to `rights-restricted-observational-products`, `availableOn: 2026-12-15`, day precision, and attach the achieved release and policy/product sources. Set the existing milestone to completed, `confirmedActual: true`, day precision, with the institutional achieved source. Retain Early DP2 and the distinct PPDB programme work. No claim that every data product is public or all access modes are implemented. A future public-data date must be separately checked rather than inferred by elapsed time.

Smallest later model test: the pre-delivery projection retains the forecast; an as-of date on/after delivery admits only the scoped, official, rights-restricted update; missing actual receipt or a mutation to public access, raw portal/API completion or scientific Evidence promotion fails closed. Verify exact historical blobs and unrelated records, existing Node/QA/map/browser gates, and independently inspect browser artifacts before any promotion. No approved UI, runtime, renderer, data registry, historic record or test changed in this receipt. Issue #128 remains open. No external contact or publication.
