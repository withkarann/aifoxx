# Changelog

## [1.3.0](https://github.com/withkarann/aifoxx/compare/v1.2.11...v1.3.0) (2026-12-25)


### Features

* show that tool reviews are paused until January 2027 ([#594](https://github.com/withkarann/aifoxx/issues/594)) ([4e9e0d8](https://github.com/withkarann/aifoxx/commit/4e9e0d83e53fdb368639cf1adc58dd19be346abb))


### Bug Fixes

* **deps:** move to react-router 7 to close the last two advisories ([#598](https://github.com/withkarann/aifoxx/issues/598)) ([09ece31](https://github.com/withkarann/aifoxx/commit/09ece313eb8bdca6834a6b057529c1eabb6a3122))

## [1.2.11](https://github.com/withkarann/aifoxx/compare/v1.2.10...v1.2.11) (2026-12-25)


### Bug Fixes

* **deps:** update packages with known security advisories ([#589](https://github.com/withkarann/aifoxx/issues/589)) ([f139f78](https://github.com/withkarann/aifoxx/commit/f139f7819a125e27bd695f7bab9bab848fa742fe))
* restore 128 trust reports that showed an error instead of the report ([#590](https://github.com/withkarann/aifoxx/issues/590)) ([2de2ad3](https://github.com/withkarann/aifoxx/commit/2de2ad3d86681e2fd9edefe8bb2d330c02fe9e74))

## [1.2.10](https://github.com/withkarann/aifoxx/compare/v1.2.9...v1.2.10) (2026-10-01)


### Bug Fixes

* **deps:** update brace-expansion to 5.0.12 ([#379](https://github.com/withkarann/aifoxx/issues/379)) ([8cf0ee6](https://github.com/withkarann/aifoxx/commit/8cf0ee602de0f038a6291cd204615deaff4d7ee8))
* refresh vendor certifications on trust reports ([#377](https://github.com/withkarann/aifoxx/issues/377)) ([1d56fa9](https://github.com/withkarann/aifoxx/commit/1d56fa9a9b03728be1879f149b2d53d7d82d3430))

## [1.2.9](https://github.com/withkarann/aifoxx/compare/v1.2.8...v1.2.9) (2026-09-22)


### Performance

* notify search engines only about pages that changed ([#359](https://github.com/withkarann/aifoxx/issues/359)) ([aa7d441](https://github.com/withkarann/aifoxx/commit/aa7d44182f14bec0498440f9c8ea2d3e36879a4b))

## [1.2.8](https://github.com/withkarann/aifoxx/compare/v1.2.7...v1.2.8) (2026-09-22)


### Bug Fixes

* forward retired tag and tool addresses instead of returning 404 ([#357](https://github.com/withkarann/aifoxx/issues/357)) ([7ababae](https://github.com/withkarann/aifoxx/commit/7ababaef7a8c58bc0b2cd2127828d78fa80c6a46))

## [1.2.7](https://github.com/withkarann/aifoxx/compare/v1.2.6...v1.2.7) (2026-09-22)


### Bug Fixes

* harden URLs and slugs, repair filters and layout, speed up the first load ([#355](https://github.com/withkarann/aifoxx/issues/355)) ([1fd131a](https://github.com/withkarann/aifoxx/commit/1fd131ac78ed57f666fcf5c6ec53139e28fbffe3))

## [1.2.6](https://github.com/withkarann/aifoxx/compare/v1.2.5...v1.2.6) (2026-09-22)


### Catalog and data

* add StudyArena to study tools ([d6d84c7](https://github.com/withkarann/aifoxx/commit/d6d84c767835a13a9d47af3465725aed618e18c3))
* add YYLO ([#354](https://github.com/withkarann/aifoxx/issues/354)) ([8c50e9b](https://github.com/withkarann/aifoxx/commit/8c50e9b201441447e611b66fdd5f7d3edc2f1710))
* follow the published counts for StudyArena ([ce3743b](https://github.com/withkarann/aifoxx/commit/ce3743b65097d9c1be7e92413d938c0a8e977226))

## [1.2.5](https://github.com/withkarann/aifoxx/compare/v1.2.4...v1.2.5) (2026-09-22)


### Bug Fixes

* show the missing page first, instead of the home page then the notice ([#337](https://github.com/withkarann/aifoxx/issues/337)) ([e518af2](https://github.com/withkarann/aifoxx/commit/e518af2dd1e8f29e34cb9a88cf765fdd909a7f60))


### Catalog and data

* add Almanac and HFlow ([#351](https://github.com/withkarann/aifoxx/issues/351)) ([85d2820](https://github.com/withkarann/aifoxx/commit/85d2820cd04cb60d3c928beb3d83988f77581f92))

## [1.2.4](https://github.com/withkarann/aifoxx/compare/v1.2.3...v1.2.4) (2026-09-12)


### Catalog and data

* add seven tools submitted by the community ([0432771](https://github.com/withkarann/aifoxx/commit/0432771fbf3bf0a984deb7c995f8c8d5b1a544cf))
* add seven tools submitted by the community ([#330](https://github.com/withkarann/aifoxx/issues/330)) ([a8d102c](https://github.com/withkarann/aifoxx/commit/a8d102c76fc792babc1cffe21837876d9f8b4b79))
* give every vendor one description, and drop em dashes from our own copy ([#335](https://github.com/withkarann/aifoxx/issues/335)) ([f8c5230](https://github.com/withkarann/aifoxx/commit/f8c5230a19d7fb6db88032a16306a61ed76b6f7f))

## [1.2.3](https://github.com/withkarann/aifoxx/compare/v1.2.2...v1.2.3) (2026-09-12)


### Bug Fixes

* let the release pull request merge itself once checks pass ([#275](https://github.com/withkarann/aifoxx/issues/275)) ([6657edd](https://github.com/withkarann/aifoxx/commit/6657eddc874070efb83cc461613362b28d162f36))
* put catalog and data changes in the release notes ([#333](https://github.com/withkarann/aifoxx/issues/333)) ([cd26236](https://github.com/withkarann/aifoxx/commit/cd26236389fe1f000f824cbc17d915263ff22d94))
* stop anything merging itself except the daily news update ([#278](https://github.com/withkarann/aifoxx/issues/278)) ([95c1473](https://github.com/withkarann/aifoxx/commit/95c1473f17bf2be889766c9737d25cd20540e616))
* take the security patches that exist inside the versions this project can run ([#331](https://github.com/withkarann/aifoxx/issues/331)) ([67ef901](https://github.com/withkarann/aifoxx/commit/67ef9019e2d6107e03532cc7976125479753834a))


### Catalog and data

* make every trust report source openable, and correct one certification ([#326](https://github.com/withkarann/aifoxx/issues/326)) ([d18d68e](https://github.com/withkarann/aifoxx/commit/d18d68eeff1b81decf7c6b60ede85b9b4efe42c6))

## [1.2.2](https://github.com/withkarann/aifoxx/compare/v1.2.1...v1.2.2) (2026-08-15)


### Bug Fixes

* stop tool cards cutting text off mid-word ([#273](https://github.com/withkarann/aifoxx/issues/273)) ([338ac1a](https://github.com/withkarann/aifoxx/commit/338ac1a9f053ba81a7154caca42e2114999a9d7d))

## [1.2.1](https://github.com/withkarann/aifoxx/compare/v1.2.0...v1.2.1) (2026-08-15)


### Bug Fixes

* show the real version in the footer ([#270](https://github.com/withkarann/aifoxx/issues/270)) ([471ee84](https://github.com/withkarann/aifoxx/commit/471ee84ec525e173a7c9b4b9db2f5dcba2c4748f))

## [1.2.0](https://github.com/withkarann/aifoxx/compare/v1.1.6...v1.2.0) (2026-08-15)


### Features

* give the featured slot to Answerdeck and BrikSync PropOS ([#267](https://github.com/withkarann/aifoxx/issues/267)) ([dcad722](https://github.com/withkarann/aifoxx/commit/dcad72204b7f0b4a816eff212eabe81a52670537))


### Bug Fixes

* keep the README counts in sync with the data ([#268](https://github.com/withkarann/aifoxx/issues/268)) ([32dccdb](https://github.com/withkarann/aifoxx/commit/32dccdbd93cb6b786b7d81222d1c2bbe4fe98fe3))
* make pricing filters match the pricing they name ([#220](https://github.com/withkarann/aifoxx/issues/220)) ([df00245](https://github.com/withkarann/aifoxx/commit/df00245a52a95f72fed2402849fe44f0d160b0f5))
* name trust reports after the product, not the parent company ([#250](https://github.com/withkarann/aifoxx/issues/250)) ([4ba042b](https://github.com/withkarann/aifoxx/commit/4ba042b5c24c6c4979742ca95b93dbece52d83f8))
* stop Dependabot workflow failing on the approval step ([#247](https://github.com/withkarann/aifoxx/issues/247)) ([426bae5](https://github.com/withkarann/aifoxx/commit/426bae562790df76e9ffb9075416e996bcb67cf4))

## [1.1.6](https://github.com/withkarann/aifoxx/compare/v1.1.5...v1.1.6) (2026-07-26)


### Bug Fixes

* force patched brace-expansion across dev toolchain ([#213](https://github.com/withkarann/aifoxx/issues/213)) ([117aa08](https://github.com/withkarann/aifoxx/commit/117aa0844363a3387b3be5e925eedb5bdda09413))
* restore release automation by using the bot token ([#216](https://github.com/withkarann/aifoxx/issues/216)) ([651601b](https://github.com/withkarann/aifoxx/commit/651601b6fa0bd478be0b9fc09b76d3054098ed00))

## [1.1.5](https://github.com/withkarann/aifoxx/compare/v1.1.4...v1.1.5) (2026-07-20)


### Bug Fixes

* reject duplicate tool ids in validation ([#198](https://github.com/withkarann/aifoxx/issues/198)) ([949eba9](https://github.com/withkarann/aifoxx/commit/949eba9f89c69b0666cd82ba9b08fa06d039771b))
* resolve CodeQL findings in news scraper and workflows ([#200](https://github.com/withkarann/aifoxx/issues/200)) ([86f8b53](https://github.com/withkarann/aifoxx/commit/86f8b535176d06f28c3cc07704e6389af78775c7))

## [1.1.4](https://github.com/withkarann/aifoxx/compare/v1.1.3...v1.1.4) (2026-07-10)


### Bug Fixes

* count documented DPAs as GDPR coverage, unify pagination, polish trust and best pages ([#168](https://github.com/withkarann/aifoxx/issues/168)) ([7df1f00](https://github.com/withkarann/aifoxx/commit/7df1f00c71249f6c1af9be500e808d84b2f4a614))
* keep trust report copy customer-facing and lint coded labels and dashes ([#167](https://github.com/withkarann/aifoxx/issues/167)) ([eab47b7](https://github.com/withkarann/aifoxx/commit/eab47b7b2aec3aee349bdc23a928736a6ead8bfd))

## [1.1.3](https://github.com/withkarann/aifoxx/compare/v1.1.2...v1.1.3) (2026-07-10)


### Bug Fixes

* keep Trust & Security Report copy customer-facing and lint against stray notes ([#164](https://github.com/withkarann/aifoxx/issues/164)) ([4ae989a](https://github.com/withkarann/aifoxx/commit/4ae989aba2472bd218d0ba23894d9cc2f74d7878))
* prevent trust-page hydration crash and stop card name truncation ([#166](https://github.com/withkarann/aifoxx/issues/166)) ([6837a9e](https://github.com/withkarann/aifoxx/commit/6837a9e7ae9cb7f42d640717ca3d3bef02a779f4))

## [1.1.2](https://github.com/withkarann/aifoxx/compare/v1.1.1...v1.1.2) (2026-07-09)


### Bug Fixes

* recover from stale deploys and serve the app for all routes ([#159](https://github.com/withkarann/aifoxx/issues/159)) ([9365938](https://github.com/withkarann/aifoxx/commit/9365938f000ed4cc6f66a7b908bc7bcc054ccae2))
* serve the app for unmatched routes via a 404.html fallback ([#161](https://github.com/withkarann/aifoxx/issues/161)) ([9ac44ce](https://github.com/withkarann/aifoxx/commit/9ac44ce3741271fe7895fbbbb28124aa5a76be9e))

## [1.1.1](https://github.com/withkarann/aifoxx/compare/v1.1.0...v1.1.1) (2026-07-09)


### Performance

* optimize mobile performance and add IndexNow submission ([#157](https://github.com/withkarann/aifoxx/issues/157)) ([1045550](https://github.com/withkarann/aifoxx/commit/10455504fc631c2d14f55dc6c39c9fc82fb90415))

## [1.1.0](https://github.com/withkarann/aifoxx/compare/v1.0.0...v1.1.0) (2026-07-09)


### Features

* add vendor Trust & Security Reports ([#151](https://github.com/withkarann/aifoxx/issues/151)) ([c65eb60](https://github.com/withkarann/aifoxx/commit/c65eb60416ee9ff6c16c4771707934daf87f9eb4))


### Bug Fixes

* recover from stale dynamic-import failures after a deploy ([#154](https://github.com/withkarann/aifoxx/issues/154)) ([afbf064](https://github.com/withkarann/aifoxx/commit/afbf064c659913139a5d00b9186517064905957d))


### Performance

* split tool catalog into a light index and per-tool detail ([#153](https://github.com/withkarann/aifoxx/issues/153)) ([e71a6e2](https://github.com/withkarann/aifoxx/commit/e71a6e2121a1513793af619b44c5a0e6e307ed37))
