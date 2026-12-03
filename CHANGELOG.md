# Changelog

## [2.19.0](https://github.com/entur/gha-security/compare/v2.18.0...v2.19.0) (2026-12-03)


### Features

* add default grype scan config to reduce noise ([#298](https://github.com/entur/gha-security/issues/298)) ([a60277c](https://github.com/entur/gha-security/commit/a60277c98f012ce6f0304de0a1e832d4fe8793bf))

## [2.18.0](https://github.com/entur/gha-security/compare/v2.17.1...v2.18.0) (2026-11-23)


### Features

* **SIK-2103:** migrate to workflow dependency lockfiles ([#290](https://github.com/entur/gha-security/issues/290)) ([5fa410d](https://github.com/entur/gha-security/commit/5fa410df712b28257a50a16be3cefab494e4c14f))
* **SIK-2137:** Add lite workflows and update docs to define secrets instead of inherit ([#293](https://github.com/entur/gha-security/issues/293)) ([e4cf7bc](https://github.com/entur/gha-security/commit/e4cf7bccd5fea641abd8a5b80b2571dc7201893d))

## [2.17.1](https://github.com/entur/gha-security/compare/v2.17.0...v2.17.1) (2026-10-26)


### Bug Fixes

* **SIK-2107:** Slack notification not being sent out for code-scan ([#280](https://github.com/entur/gha-security/issues/280)) ([ce31216](https://github.com/entur/gha-security/commit/ce312167fc1cb7005952db92757de7c4f99f7a3c))
* use prettyName for report header ([#282](https://github.com/entur/gha-security/issues/282)) ([4a5f519](https://github.com/entur/gha-security/commit/4a5f5197370a75a8ece66df002e8ac7401ad808c))

## [2.17.0](https://github.com/entur/gha-security/compare/v2.16.0...v2.17.0) (2026-09-30)


### Features

* use self repository syntax for docker and code scan reusable workflows ([#260](https://github.com/entur/gha-security/issues/260)) ([853ac9d](https://github.com/entur/gha-security/commit/853ac9d047e315df6da7cbe01fa9cfd3dba9bc9a))

## [2.16.0](https://github.com/entur/gha-security/compare/v2.15.1...v2.16.0) (2026-09-04)


### Features

* Add entur as trusted action publisher to reduce unpinned tag noise ([#256](https://github.com/entur/gha-security/issues/256)) ([a3937b0](https://github.com/entur/gha-security/commit/a3937b0a4101dd585351d0cfe273399acf237cd5))

## [2.15.1](https://github.com/entur/gha-security/compare/v2.15.0...v2.15.1) (2026-07-28)


### Bug Fixes

* Remove docker scan comment if there are no longer errors ([#239](https://github.com/entur/gha-security/issues/239)) ([69ab985](https://github.com/entur/gha-security/commit/69ab985ed4826f07830a53c4e932a33d9ae2005a))
* Slack notification not running in docker-scan and code-scan ([#241](https://github.com/entur/gha-security/issues/241)) ([4b4fd18](https://github.com/entur/gha-security/commit/4b4fd1862bcec9c76adc0907c9f09c657717a930))
* use toolchains.xml from setup-java instead of setup-gradle ([#238](https://github.com/entur/gha-security/issues/238)) ([abee641](https://github.com/entur/gha-security/commit/abee641018eaeae99f7fe3b64200b195ca6d7cb4))

## [2.15.0](https://github.com/entur/gha-security/compare/v2.14.0...v2.15.0) (2026-07-07)


### Features

* add codeql kotlin support warning ([#233](https://github.com/entur/gha-security/issues/233)) ([980d09b](https://github.com/entur/gha-security/commit/980d09b91133f1c20e964f0e795989fbf7db982b))
* Improve alert output from Grype to include location ([#232](https://github.com/entur/gha-security/issues/232)) ([3ffb25f](https://github.com/entur/gha-security/commit/3ffb25f1b748852a08c8716a8e8dcae804e12676))
* support dynamic build secrets ([#228](https://github.com/entur/gha-security/issues/228)) ([408a53b](https://github.com/entur/gha-security/commit/408a53b53851c1981f73356f3bd2449583191f88))

## [2.14.0](https://github.com/entur/gha-security/compare/v2.13.0...v2.14.0) (2026-06-19)


### Features

* add input include_docker_workdir to docker-scan ([#223](https://github.com/entur/gha-security/issues/223)) ([22a6e95](https://github.com/entur/gha-security/commit/22a6e95e7190c0ab640a1b60ff39e4a2e4b1b3a3))
* improve pull request comment handling ([#221](https://github.com/entur/gha-security/issues/221)) ([e433894](https://github.com/entur/gha-security/commit/e433894b61b6dff96ec732977086cd9ff79f0530))
* improve security hardening ([#218](https://github.com/entur/gha-security/issues/218)) ([71679a5](https://github.com/entur/gha-security/commit/71679a5131c52962d34363093acc1ffcca49951e))


### Bug Fixes

* check scala in semgrep_languages than codeql_languages ([#224](https://github.com/entur/gha-security/issues/224)) ([b201195](https://github.com/entur/gha-security/commit/b201195bdb475bd6bb9fa2d9c3d6c49b6df21321))
* reduce scope where github token is exposed under env ([#216](https://github.com/entur/gha-security/issues/216)) ([7b76d13](https://github.com/entur/gha-security/commit/7b76d1373426dfbebff557f48e338218996bf151))
* truncate allowlist comment if longer than 280 characters. ([#222](https://github.com/entur/gha-security/issues/222)) ([d3c49ee](https://github.com/entur/gha-security/commit/d3c49eec0ddbce7bc7834786bb680fff09e035f4))

## [2.13.0](https://github.com/entur/gha-security/compare/v2.12.2...v2.13.0) (2026-05-22)


### Features

* Support Github Packages during CodeQL and Semgrep steps ([#212](https://github.com/entur/gha-security/issues/212)) ([afff87d](https://github.com/entur/gha-security/commit/afff87dbd77e984639db3b7841b8619f2f1e19e0))

## [2.12.2](https://github.com/entur/gha-security/compare/v2.12.1...v2.12.2) (2026-04-27)


### Bug Fixes

* Gradle dependency graph not uploading ([#202](https://github.com/entur/gha-security/issues/202)) ([afb84fe](https://github.com/entur/gha-security/commit/afb84fe6d2214f8ff53f23fb7a0f3b181dca8a36))

## [2.12.1](https://github.com/entur/gha-security/compare/v2.12.0...v2.12.1) (2026-04-15)


### Bug Fixes

* Fixed retrieval of cached results ([#198](https://github.com/entur/gha-security/issues/198)) ([3e0e607](https://github.com/entur/gha-security/commit/3e0e60711313c1e008ea44234aeffe14db3e44b9))

## [2.12.0](https://github.com/entur/gha-security/compare/v2.11.0...v2.12.0) (2026-04-15)


### Features

* disable gradle-action cache to prepare for v6 changes ([#187](https://github.com/entur/gha-security/issues/187)) ([a2d2d0f](https://github.com/entur/gha-security/commit/a2d2d0fce7c4d7c9dcc9df4e80652210a0077ef6))


### Bug Fixes

* Fixed failing dependency graph uploads ([#189](https://github.com/entur/gha-security/issues/189)) ([63df1a8](https://github.com/entur/gha-security/commit/63df1a8769798e7936aae558e8f49a4636a2f10f))

## [2.11.0](https://github.com/entur/gha-security/compare/v2.10.2...v2.11.0) (2026-03-19)


### Features

* use contents read permission for CodeQL and semgrep analysis jobs. ([#182](https://github.com/entur/gha-security/issues/182)) ([adeb7be](https://github.com/entur/gha-security/commit/adeb7beac337805a62fa9270a2ed7cc6ae5d1973))

## [2.10.2](https://github.com/entur/gha-security/compare/v2.10.1...v2.10.2) (2026-01-28)


### Bug Fixes

* code-scan failing to compile maven with use_setup_java without server credentials set.  ([#159](https://github.com/entur/gha-security/issues/159)) ([87761d3](https://github.com/entur/gha-security/commit/87761d33ac6bc1ba35bd20038c51a8ee70f6a67f))
* Removed deprecated artifactory variables and added softpay secrets ([#161](https://github.com/entur/gha-security/issues/161)) ([e15640b](https://github.com/entur/gha-security/commit/e15640b163b9bcdd04a6c72501a5c39845512687))

## [2.10.1](https://github.com/entur/gha-security/compare/v2.10.0...v2.10.1) (2026-01-19)


### Bug Fixes

* add support for html as ignore_language workflow input value. ([#150](https://github.com/entur/gha-security/issues/150)) ([398c119](https://github.com/entur/gha-security/commit/398c11935754aed0f190023103ad46af16a7bf11))
* assign severityThreshold in mergeConfigs ([#156](https://github.com/entur/gha-security/issues/156)) ([75d2537](https://github.com/entur/gha-security/commit/75d2537741c6b9a347398754c6e60e65b13c3ffa))
* Update docker-scan notifications to run after vulnerability report ([#153](https://github.com/entur/gha-security/issues/153)) ([102e795](https://github.com/entur/gha-security/commit/102e7959f6babe846d7a52410bd46ee7bb6aa3b5))

## [2.10.0](https://github.com/entur/gha-security/compare/v2.9.2...v2.10.0) (2025-11-19)


### Features

* **scanner-action:** Add centralAllowlist to scanner config ([b14f32a](https://github.com/entur/gha-security/commit/b14f32abe21c783e4b0042dc2b29f00624e25692))
* Update Docker scan workflow to use main branch for central allowlist and specific scanner action version ([099d59a](https://github.com/entur/gha-security/commit/099d59ae87f602426b7297c30910a6a02d868ae3))


### Bug Fixes

* Add conditional checkout for central allowlist repository based on secret ([14b5cf0](https://github.com/entur/gha-security/commit/14b5cf0bf5316c5f88f577381e7b9206ec931b28))
* Add GHA_SECURITY_CENTRAL_ALLOWLIST in secrets overview ([001e7f7](https://github.com/entur/gha-security/commit/001e7f7903970cdc1a8c37fb6ef811c4c8300b0d))
* Add github-server-url to Docker scan workflow for central allowlist access ([3e59837](https://github.com/entur/gha-security/commit/3e59837ae5c93d2077c07231244b984491dbefd1))
* Change central allowlist access from token to ssh-key in Docker scan workflow ([ca0ca54](https://github.com/entur/gha-security/commit/ca0ca546c7aaa8f15b7ec86f839f21f6b8414d19))
* Change ssh-key to token for central allowlist access in Docker scan workflow ([a5b715d](https://github.com/entur/gha-security/commit/a5b715de3d354fc8c667fe1d6adf8589522e1b24))
* **docker-scan:** add warning to job summary if central allowlist is not used ([a248d51](https://github.com/entur/gha-security/commit/a248d51b88a0e8cb296ded8f2424f8edc0341da5))
* **docker-scan:** update scanner-action to use version 2 ([1564a82](https://github.com/entur/gha-security/commit/1564a827a00cd3a5c640daaa84312901a3658143))
* Remove GHA_SECURITY_CENTRAL_ALLOWLIST input and update checkout step to use environment variable ([633180d](https://github.com/entur/gha-security/commit/633180da18765f1247ebff2efd93c0f8add26060))
* Remove unnecessary github-server-url from Docker scan workflow ([50a5954](https://github.com/entur/gha-security/commit/50a595466cdd3b4fc368b94a111b09ea0d7ea8e8))
* **scanner-action:** return null instead of undefined to make notifications run ([e4807e3](https://github.com/entur/gha-security/commit/e4807e34345d4f101b7197fa94bd0ed5c9f7fd9c))
* temporary disable central allowlist ([#145](https://github.com/entur/gha-security/issues/145)) ([ab18874](https://github.com/entur/gha-security/commit/ab188740fe6aec2dff8929d559bc12714ff7bd0f))

## [2.9.2](https://github.com/entur/gha-security/compare/v2.9.1...v2.9.2) (2025-10-16)


### Bug Fixes

* Pinned syft and grype actions to prevent crashes ([#131](https://github.com/entur/gha-security/issues/131)) ([8ffce8f](https://github.com/entur/gha-security/commit/8ffce8f22678c2394a82b007f82f62004994beb8))

## [2.9.1](https://github.com/entur/gha-security/compare/v2.9.0...v2.9.1) (2025-09-29)


### Bug Fixes

* Remove redundant job scans ([#124](https://github.com/entur/gha-security/issues/124)) ([f10d48b](https://github.com/entur/gha-security/commit/f10d48ba8048a979943e28a92bd124b13b6534b7))

## [2.9.0](https://github.com/entur/gha-security/compare/v2.8.0...v2.9.0) (2025-09-09)


### Features

* Add support for Maven repository caching ([#120](https://github.com/entur/gha-security/issues/120)) ([5e0ff88](https://github.com/entur/gha-security/commit/5e0ff8808549cf2d896c47c988d6be4d2cb4d238))

## [2.8.0](https://github.com/entur/gha-security/compare/v2.7.0...v2.8.0) (2025-09-08)


### Features

* Scala dependency graph generation ([#117](https://github.com/entur/gha-security/issues/117)) ([ea9e42a](https://github.com/entur/gha-security/commit/ea9e42a3bebd8a1aad579bb2d8e754f717c06ac9))

## [2.7.0](https://github.com/entur/gha-security/compare/v2.6.1...v2.7.0) (2025-08-28)


### Features

* add support for Maven artifactory server credentials to code-scan ([#115](https://github.com/entur/gha-security/issues/115)) ([bd6b1cc](https://github.com/entur/gha-security/commit/bd6b1cc55f10783cfc5314537e8c2aefb9bf6c3d))

## [2.6.1](https://github.com/entur/gha-security/compare/v2.6.0...v2.6.1) (2025-08-21)


### Bug Fixes

* warn instead of throwing error when no security alerts are found ([#112](https://github.com/entur/gha-security/issues/112)) ([d8ff459](https://github.com/entur/gha-security/commit/d8ff459f98b86d13dc491e7091611933c5e1a5ce))

## [2.6.0](https://github.com/entur/gha-security/compare/v2.5.1...v2.6.0) (2025-08-20)


### Features

* Add setup-java@v4 to codeql ([#110](https://github.com/entur/gha-security/issues/110)) ([2b2a12f](https://github.com/entur/gha-security/commit/2b2a12f0a2afcc8b6950025a94cf701a243e8751))

## [2.5.1](https://github.com/entur/gha-security/compare/v2.5.0...v2.5.1) (2025-07-16)


### Bug Fixes

* CodeQL Action scan spam reduction ([#106](https://github.com/entur/gha-security/issues/106)) ([430b938](https://github.com/entur/gha-security/commit/430b938451323ab7cea2238df253e372332a3537))
* Let gha-meta set its own permissions ([#105](https://github.com/entur/gha-security/issues/105)) ([226df03](https://github.com/entur/gha-security/commit/226df039a3553badc9ebe2e67b2a7f0c06d9d598))

## [2.5.0](https://github.com/entur/gha-security/compare/v2.4.1...v2.5.0) (2025-07-02)


### Features

* Add GitHub Actions to CodeQL scan ([300e97d](https://github.com/entur/gha-security/commit/300e97dde07d1b82ec5c6679ac386ac0b7cd5a9d))
* Add ignore_language option ([#99](https://github.com/entur/gha-security/issues/99)) ([300e97d](https://github.com/entur/gha-security/commit/300e97dde07d1b82ec5c6679ac386ac0b7cd5a9d))


### Bug Fixes

* Continue with scan if cached artifact fails to upload or has expired ([300e97d](https://github.com/entur/gha-security/commit/300e97dde07d1b82ec5c6679ac386ac0b7cd5a9d))

## [2.4.1](https://github.com/entur/gha-security/compare/v2.4.0...v2.4.1) (2025-06-17)


### Bug Fixes

* remove allowlist as required under spec ([#101](https://github.com/entur/gha-security/issues/101)) ([3dac22d](https://github.com/entur/gha-security/commit/3dac22d919337668054d3309b7955f01fcbf3d37))

## [2.4.0](https://github.com/entur/gha-security/compare/v2.3.3...v2.4.0) (2025-06-13)


### Features

* add slack and pull request alerts notifications ([#95](https://github.com/entur/gha-security/issues/95)) ([eaffcbb](https://github.com/entur/gha-security/commit/eaffcbb84a315b66687cb116bb1c2cf0ef7f5416))


### Bug Fixes

* add back download image artifact for docker-scan ([#97](https://github.com/entur/gha-security/issues/97)) ([c3dfaad](https://github.com/entur/gha-security/commit/c3dfaad63d0cb26c182a844279d79fa504c56db2))

## [2.3.3](https://github.com/entur/gha-security/compare/v2.3.2...v2.3.3) (2025-05-20)


### Bug Fixes

* Update docker-scan critical alerts pull request comment check ([#93](https://github.com/entur/gha-security/issues/93)) ([64178c1](https://github.com/entur/gha-security/commit/64178c12379b458e7b976ce4a5e8e30ad4f3b12d))

## [2.3.2](https://github.com/entur/gha-security/compare/v2.3.1...v2.3.2) (2025-05-14)


### Bug Fixes

* Re-enable step with nullglob shell option ([#90](https://github.com/entur/gha-security/issues/90)) ([6940f2f](https://github.com/entur/gha-security/commit/6940f2fff77f4f4a4c5937888fbfeadc45dd1ccf))

## [2.3.1](https://github.com/entur/gha-security/compare/v2.3.0...v2.3.1) (2025-05-14)


### Bug Fixes

* Disable upload step to debug globbing ([#88](https://github.com/entur/gha-security/issues/88)) ([7df5cde](https://github.com/entur/gha-security/commit/7df5cdef6ca2606aa698835dab44a2058d55b0ee))

## [2.3.0](https://github.com/entur/gha-security/compare/v2.2.1...v2.3.0) (2025-05-14)


### Features

* Add Syft to docker scan ([e8a0d23](https://github.com/entur/gha-security/commit/e8a0d23ec1bd3a2e42643ff1b745c748250c97ff))
* automatic use-setup-gradle and SBOM generation ([#82](https://github.com/entur/gha-security/issues/82)) ([b065919](https://github.com/entur/gha-security/commit/b06591943b64a1744871678fb82249ec84c8ec01))
* Exclude workdir from Syft to prevent duplicate detections in GitHub ([e8a0d23](https://github.com/entur/gha-security/commit/e8a0d23ec1bd3a2e42643ff1b745c748250c97ff))
* Have Grype consume Syft spdx ([e8a0d23](https://github.com/entur/gha-security/commit/e8a0d23ec1bd3a2e42643ff1b745c748250c97ff))
* Simplify steps by converting some python code to equivalent bash ([b065919](https://github.com/entur/gha-security/commit/b06591943b64a1744871678fb82249ec84c8ec01))
* Submit dependency graph to Github on merge/push to default branch ([b065919](https://github.com/entur/gha-security/commit/b06591943b64a1744871678fb82249ec84c8ec01))

## [2.2.1](https://github.com/entur/gha-security/compare/v2.2.0...v2.2.1) (2025-02-07)


### Bug Fixes

* wrong quotes used in inline script ([#79](https://github.com/entur/gha-security/issues/79)) ([a28f866](https://github.com/entur/gha-security/commit/a28f866229f55c62a9501c735a2b92ba7bb77fb5))

## [2.2.0](https://github.com/entur/gha-security/compare/v2.1.0...v2.2.0) (2025-02-07)


### Features

* Added an environment variable IS_CODEQL_SCAN ([d10a2ed](https://github.com/entur/gha-security/commit/d10a2ed84cb72c7207ddf877270bab243db5ce48))
* Added customizable job runner option ([d10a2ed](https://github.com/entur/gha-security/commit/d10a2ed84cb72c7207ddf877270bab243db5ce48))
* Added gradle build options ([d10a2ed](https://github.com/entur/gha-security/commit/d10a2ed84cb72c7207ddf877270bab243db5ce48))

## [2.1.0](https://github.com/entur/gha-security/compare/v2.0.11...v2.1.0) (2025-01-16)


### Features

* set security-extended as default for code-ql ([#71](https://github.com/entur/gha-security/issues/71)) ([8003834](https://github.com/entur/gha-security/commit/80038348b2377282698ff33d7764cb11a0ee590d))

## [2.0.11](https://github.com/entur/gha-security/compare/v2.0.10...v2.0.11) (2025-01-13)


### Bug Fixes

* add better error message to docker-scan and code-scan workflows ([#69](https://github.com/entur/gha-security/issues/69)) ([f80e51b](https://github.com/entur/gha-security/commit/f80e51b3381b7d1c1d855445574dcb290854ac22))

## [2.0.10](https://github.com/entur/gha-security/compare/v2.0.9...v2.0.10) (2025-01-07)


### Bug Fixes

* update code-scan workflow to also check for Semgrep OSS alerts ([#66](https://github.com/entur/gha-security/issues/66)) ([18d69fa](https://github.com/entur/gha-security/commit/18d69fa2ca6bfc8ee9ae25adc989415b8bc8fb7f))

## [2.0.9](https://github.com/entur/gha-security/compare/v2.0.8...v2.0.9) (2025-01-03)


### Bug Fixes

* update pr comment format and print to job summary on schedule event for code & docker scan. ([#64](https://github.com/entur/gha-security/issues/64)) ([5e26acc](https://github.com/entur/gha-security/commit/5e26acc0012dfa84f5a65ca48e3f6e06942e8186))

## [2.0.8](https://github.com/entur/gha-security/compare/v2.0.7...v2.0.8) (2025-01-02)


### Bug Fixes

* update grype from commit to v6 major release ([#62](https://github.com/entur/gha-security/issues/62)) ([aab0ea4](https://github.com/entur/gha-security/commit/aab0ea48528cb9359afcba074c222b7cab29d075))

## [2.0.7](https://github.com/entur/gha-security/compare/v2.0.6...v2.0.7) (2024-12-09)


### Bug Fixes

* update to use ubuntu-24.04 runner ([#60](https://github.com/entur/gha-security/issues/60)) ([7706824](https://github.com/entur/gha-security/commit/770682408f36d8fa6b5fc08a1a6034439e28b137))

## [2.0.6](https://github.com/entur/gha-security/compare/v2.0.5...v2.0.6) (2024-12-06)


### Bug Fixes

* upgrade gradle_opts to use 4gb ([#58](https://github.com/entur/gha-security/issues/58)) ([7f60710](https://github.com/entur/gha-security/commit/7f6071002236efd57dbcef2c3d92734db645906d))

## [2.0.5](https://github.com/entur/gha-security/compare/v2.0.4...v2.0.5) (2024-11-07)


### Bug Fixes

* Language detection & errors on dependabot pushes ([#54](https://github.com/entur/gha-security/issues/54)) ([1302531](https://github.com/entur/gha-security/commit/1302531ec06c935773157741b5e62a0a7840d182))

## [2.0.4](https://github.com/entur/gha-security/compare/v2.0.3...v2.0.4) (2024-11-05)


### Bug Fixes

* os.geten error in docker-scan ([b0af179](https://github.com/entur/gha-security/commit/b0af1790b40e8ebf6e3784db1a260d378078b54c))

## [2.0.3](https://github.com/entur/gha-security/compare/v2.0.2...v2.0.3) (2024-11-04)


### Bug Fixes

* Lots of minor bugs in gha-security ([#51](https://github.com/entur/gha-security/issues/51)) ([8d7508d](https://github.com/entur/gha-security/commit/8d7508d41e60225d541bb51585b3e4a798a407dc))

## [2.0.2](https://github.com/entur/gha-security/compare/v2.0.1...v2.0.2) (2024-11-01)


### Bug Fixes

* Made it possible to have nullable spec and allowlists. Also enforced allowed reason types ([#49](https://github.com/entur/gha-security/issues/49)) ([7d0a912](https://github.com/entur/gha-security/commit/7d0a91289b9c7231af3bbd681dac2d5c4c4212d9))

## [2.0.1](https://github.com/entur/gha-security/compare/v2.0.0...v2.0.1) (2024-10-16)


### Bug Fixes

* Fixed spec parser and improved debug, warning and error messages ([#47](https://github.com/entur/gha-security/issues/47)) ([a4e8eb8](https://github.com/entur/gha-security/commit/a4e8eb8f73ddd4090da85e2450c566631575e557))

## [2.0.0](https://github.com/entur/gha-security/compare/v1.1.3...v2.0.0) (2024-10-15)


### ⚠ BREAKING CHANGES

* Allowlists for [codescan](https://github.com/entur/gha-security/blob/main/README-code-scan.md#schema-for-allowlist-file) and [dockerscan](https://github.com/entur/gha-security/blob/main/README-docker-scan.md#schema-for-allowlist-file) adhere to new schema requirements.
* Allowlists MUST be located in `.entur/security`
* Allowlists have new naming requirements:
 * `codescan_config.yml`
 * `dockerscan_config.yml`

### Bug Fixes

* Access token missing in docker scan ([2e9730b](https://github.com/entur/gha-security/commit/2e9730b5e382c60db6c4a06e5bbb002c5af3d2f9))
* Added ARTIFACTORY_AUTH_USER as env variable for autobuild. ([0067c73](https://github.com/entur/gha-security/commit/0067c7351e3384fe6152658e8a34a0784c8e1e80))
* Allowlists adhere to spec ([bee629a](https://github.com/entur/gha-security/commit/bee629a8c070671ff4dbb07b724c51480b97bb87))
* Support artifactory_url from org variables ([8ad8833](https://github.com/entur/gha-security/commit/8ad883339130796c688db382861c476d16d61d9c))
* Support new artifactory token ([ae787c4](https://github.com/entur/gha-security/commit/ae787c4765deb5e1561a2b9bbae31592ae5e4197))

## [1.1.3](https://github.com/entur/gha-security/compare/v1.1.2...v1.1.3) (2024-10-15)


### Bug Fixes

* properly access token in docker scan ([948927a](https://github.com/entur/gha-security/commit/948927a27fd693c639a2a2a8283851fd82cfad10))

## [1.1.2](https://github.com/entur/gha-security/compare/v1.1.1...v1.1.2) (2024-09-30)


### Bug Fixes

* Path checking in matching-PR ([23f663a](https://github.com/entur/gha-security/commit/23f663ae28a5389648f84f68ac25546127fb4537))

## [1.1.1](https://github.com/entur/gha-security/compare/v1.1.0...v1.1.1) (2024-09-04)


### Bug Fixes

* Fixed issue with downloading artifacts from the wrong workflow run ([#36](https://github.com/entur/gha-security/issues/36)) ([12959e7](https://github.com/entur/gha-security/commit/12959e701123b510ebd455115c13d0d3a8f144a9))

## [1.1.0](https://github.com/entur/gha-security/compare/v1.0.2...v1.1.0) (2024-08-19)


### Features

* skip code scan on push ([d998c44](https://github.com/entur/gha-security/commit/d998c4436cff893a6040e98b770e9610ecf60fc5))

## [1.0.2](https://github.com/entur/gha-security/compare/v1.0.1...v1.0.2) (2024-07-10)


### Bug Fixes

* Update code-scan.yml to retrieve 100 open code scanning alerts ([0c64b3b](https://github.com/entur/gha-security/commit/0c64b3ba89ba6617b9331edcb9bad8691abacd30))

## [1.0.1](https://github.com/entur/gha-security/compare/v1.0.0...v1.0.1) (2024-07-09)


### Bug Fixes

* fix:  ([ea805d0](https://github.com/entur/gha-security/commit/ea805d07da3e94383e85669388a23112de1049fe))
* Improve Semgrep scanning configuration in code-scan.yml ([0b1ecad](https://github.com/entur/gha-security/commit/0b1ecadae8b5261a4316e5a97222d7424bc40079))
* Improve Semgrep scanning configuration in code-scan.yml ([353169e](https://github.com/entur/gha-security/commit/353169eac0fa865637e0ceecc00d628980e26a24))
* Improve Semgrep scanning configuration in code-scan.yml ([227636a](https://github.com/entur/gha-security/commit/227636aae5438ca952eb8ede8b2b5ef893f4dd15))
* Improve Semgrep scanning configuration in code-scan.yml ([86fbaa5](https://github.com/entur/gha-security/commit/86fbaa5c6946989b4f90023c1f93f9344eb7550f))
* Update code-scan.yml to improve Semgrep scanning configuration ([c2ab48e](https://github.com/entur/gha-security/commit/c2ab48ea88e62b5dc8a47fa3fa13b42a19c92333))

## [1.0.0](https://github.com/entur/gha-security/compare/v0.3.0...v1.0.0) (2024-07-08)


### ⚠ BREAKING CHANGES

* add scanning for scala

### Features

* add scanning for scala ([32ada4c](https://github.com/entur/gha-security/commit/32ada4c990fc5212cbc66f17644565f06c647fa6))


### Bug Fixes

* Add conditional check for repository languages before running codeql-analysis job ([a2caaa5](https://github.com/entur/gha-security/commit/a2caaa5769127851936a3a6196e741aac9f653a3))
* remove unnecessary conditions ([712c096](https://github.com/entur/gha-security/commit/712c096fde02af08c66fc88c070d8ca6fd5ea1fd))
