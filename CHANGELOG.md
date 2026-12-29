# Changelog

## [1.10.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.9.0...v1.10.0) (2026-12-29)


### Features

* **exact:** follow one periodically edited message ([b051896](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b051896114f4de15d161bf2490970cc9d51c9df0))
* **rules:** set the keywords mode to the existing rules ([b051896](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b051896114f4de15d161bf2490970cc9d51c9df0))


### Bug Fixes

* **menu:** rename "replay" to "reply" in the rule option ([068a462](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/068a46220b46bd0c508a2fd9b169b4d9c4351656))


### Miscellaneous Chores

* keep the application data and logs out of the npm package and git ([3ba8236](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/3ba823692118e06a0f24a5edbb66d24cf104c30b))


### Documentation

* **README:** correct the notice about the command line options in Docker ([068a462](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/068a46220b46bd0c508a2fd9b169b4d9c4351656))
* **README:** fix typos and complete the command line options ([7834c34](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/7834c34b1df7fc5b5de5c5a8cc55eb9b61154488))

## [1.9.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.8.0...v1.9.0) (2026-10-19)

### Features

* **rules:** case insensitive keywords per group, notice on rule auto disabling ([88cd50f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/88cd50f9d2f8715d8de1bc607b6f9dfb81e596cf))
* **rules:** case insensitive keywords per keywords group ([529b8a0](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/529b8a080004c306888feb80d250131e3adc44d1))
* **rules:** notify the owner when a rule is disabled automatically ([529b8a0](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/529b8a080004c306888feb80d250131e3adc44d1))

### Bug Fixes

* **index:** FloodWait retry, safe missed messages for all source types, stored bot session ([293e14f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/293e14f4653e00785831affdfda6e1cffb869355))
* **index:** retry forwards on FloodWait and process missed messages of all source types safely ([1863e62](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1863e629ecd5b2df1f268d99bfa1c86e43474317))

### Build System

* **lint:** skip generated CHANGELOG.md in markdownlint ([1863e62](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1863e629ecd5b2df1f268d99bfa1c86e43474317))

### Documentation

* **readme:** describe keywords matching options and the rule auto disabling ([529b8a0](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/529b8a080004c306888feb80d250131e3adc44d1))

## [1.8.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.7.5...v1.8.0) (2026-10-19)

### Features

* **index:** log in the Telegram user via QR code ([f6ad8c9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f6ad8c9bd6731431c048b214bbcc95e1c3a56e68))
* **index:** log in the Telegram user via QR code ([ad70d73](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ad70d7349957d382086403b75e05123e9a3f55bf))

### Bug Fixes

* **cache:** keep missing items missing on type conversion ([69a03b1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/69a03b1f618d3fd81b36c0276d3f5986aec8861c))
* **index:** apply the resubscribe interval on start ([098bd34](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/098bd34c8055079d60fe6d8337ba19261e50916c))
* **index:** exit on Ctrl+C or SIGTERM during the login ([ad70d73](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ad70d7349957d382086403b75e05123e9a3f55bf))
* **index:** forwarding state per rule, safe refresh, message order, intervals on start ([1acca61](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1acca614e4d7dd15112d758931ea1606f5fe3c76))
* **index:** keep forwarding state per rule and make the refresh safe ([098bd34](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/098bd34c8055079d60fe6d8337ba19261e50916c))
* **index:** keep the order of forwarded messages per destination ([02c437c](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/02c437c8283175e4647441c94016d695b6929964))
* **index:** keep the process running on menu and startup errors ([69a03b1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/69a03b1f618d3fd81b36c0276d3f5986aec8861c))
* **index:** process all enabled rules of a source and detect forum topics correctly ([69a03b1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/69a03b1f618d3fd81b36c0276d3f5986aec8861c))
* **index:** process all enabled rules of a source, detect forum topics, keep running on errors ([aceaab1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/aceaab1d8786a4f1152e19a15b6fae009b1c3f8d))
* **index:** stop with instructions when the login is needed without a terminal ([822ef24](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/822ef24c541e0c76ee76b415def7cb85f04aac01))
* **index:** stop with instructions when the login is needed without a terminal ([b24bda2](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b24bda25e54553a94f2b8c769a09120b49addd2a))
* **index:** subscribe once to a source used by several rules ([00fdc86](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/00fdc86b5768feff5feb23633a59800a13493844))

### Documentation

* **readme:** describe the stop without a terminal when the login is needed ([b24bda2](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b24bda25e54553a94f2b8c769a09120b49addd2a))
* **readme:** describe the user login and the repeated login in Docker ([ad70d73](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ad70d7349957d382086403b75e05123e9a3f55bf))

## [1.7.5](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.7.4...v1.7.5) (2026-10-19)

### Bug Fixes

* **deps:** update telegram-menu-from-structure to 1.3.8 ([d94bb66](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d94bb667176c219d3293f27a43066df1c23e5bc0))
* **deps:** update telegram-menu-from-structure to 1.3.8 ([209c067](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/209c06701ea8a6979cb87dc28272cec251b080b0))

### Build System

* **deps-dev:** override vulnerable markdownlint-cli2 dependencies ([209c067](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/209c06701ea8a6979cb87dc28272cec251b080b0))

## [1.7.4](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.7.3...v1.7.4) (2026-10-19)

### Bug Fixes

* api id not loading from storage ([47d67eb](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/47d67ebdabc2b53d53607968a16e36226035c626))
* **deps:** update teleproto and runtime dependencies ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))
* **deps:** update teleproto, tooling, Docker image and CI ([36cd0c0](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/36cd0c0510112e766647ff6c7f7df5fe5a3c357a))
* **forward:** forward albums (media groups) as a single message ([b38b811](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b38b811f0a8d7242c6846ccbcd1c89798f8f7551))
* **forward:** forward albums (media groups) as a single message ([36c073f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/36c073f39c459576189fa82e61c014ef3bd29a36))
* **index:** declare clientLogger and botLogger explicitly ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))
* unavail for supergroups ([2c8aa4b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/2c8aa4bc4d847d00dcf9ef128320167cf7be57a2))

### Build System

* **docker:** use Node 24 LTS image with reproducible install ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))
* **eslint:** drop Babel parser, move to ESLint 10 and sonarjs 4 ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))

### Continuous Integration

* **dependabot:** weekly grouped updates ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))
* **workflows:** add lint and test workflow, bump action versions ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))

### Documentation

* **readme:** fix Docker run and Compose examples ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))

### Styles

* **cache:** remove unused eslint-disable directives ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))

### Tests

* **logging:** use teleproto Logger ([d52e94a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d52e94ae3cfbb9245cbb4b9a0f798b7b5d613d15))

## [1.7.3](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.7.2...v1.7.3) (2026-01-06)

### Code Refactoring

* **logging:** add plain log option and enhance SecuredLogger functionality ([bfc85f8](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/bfc85f898d4d4a3d12dcd24a26d3c00485d83ecb))

## [1.7.2](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.7.1...v1.7.2) (2026-01-06)

### Bug Fixes

* update API calls to use 'peer' instead of 'channel' in GetForumTopics ([30f3fd3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/30f3fd3d2a87b343cd2661a422af9a0286a99732))

## [1.7.1](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.7.0...v1.7.1) (2026-01-06)

### Bug Fixes

* update API calls to use messages.GetForumTopics instead of channels.GetForumTopics ([52e9a55](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/52e9a55351395018d623b02addad7630023fb484))

## [1.7.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.13...v1.7.0) (2026-01-06)

### Bug Fixes

* correct library reference in README ([1269900](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1269900e628cdb6079a883f0b5b47402fdddacb6))

### Code Refactoring

* migrate from telegram to teleproto for API and logging ([6522816](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/652281627a1a1f898f0bde4deda0c0da82e50286))

### Miscellaneous Chores

* **deps-dev:** Bump globals from 16.4.0 to 17.0.0 ([4fb71a2](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4fb71a29099e94d8443c07a3b66b030e4a21d793))
* **deps-dev:** Bump globals from 16.4.0 to 17.0.0 ([61348bb](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/61348bbe4c4cdbeb483cc7fe2f126394f4023443))
* **deps-dev:** Bump markdownlint-cli2 from 0.18.1 to 0.20.0 ([615525b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/615525b2fc8b7d68718bdec4b481be0755f731a6))
* **deps-dev:** Bump markdownlint-cli2 from 0.18.1 to 0.20.0 ([df9351a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/df9351aee4faebb71dca7c22d8e422b66acc4e8b))
* **deps:** Bump @messageformat/runtime ([18fcf7d](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/18fcf7d6f6baf48266341fa63b5a5eeebfb78227))
* **deps:** Bump @messageformat/runtime from 3.0.1 to 3.0.2 in the npm_and_yarn group across 1 directory ([1795903](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1795903a7f72c968424ce4e52dca6d13334b5d50))
* **deps:** Bump i18n from 0.15.2 to 0.15.3 ([936051a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/936051aa115822806b1a9fb3e0821ff66b2b38f7))
* **deps:** Bump i18n from 0.15.2 to 0.15.3 ([7743e64](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/7743e64ca3cc0b07598d03b1e11f06f56bbc78c1))
* **deps:** Bump node from 24-alpine to 25-alpine ([35063cc](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/35063cc0abf6629767496ab02dbfdbd98c38fb60))
* release 1.7.0 ([28d17de](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/28d17de152582eba5684e8caa9662f54d6d0e838))
* update markdownlint-cli2 to version 0.20.0 ([197119f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/197119f6d1ce87ce40b3f5657f4370e1bd97e641))

## [1.6.13](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.12...v1.6.13) (2025-10-26)

### Build System

* **contrib:** Add commit message guide ([a4c5d5a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a4c5d5a733aa2872ec74886827209091eaf319a2))

### Miscellaneous Chores

* **cli:** migrate CLI from yargs to commander ([8ab88d4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/8ab88d41797f926514ceb457c1f7dade04d6dba7))
* **vscode:** add launch.json to enable debugging (launches src/index.js with -d) ([b77c03a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b77c03a242e6e376b64cda9dfc92f56f2741905d))

## [1.6.12](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.11...v1.6.12) (2025-10-11)

### Bug Fixes

* **index.js:** wrong environment variable is saved ([7a2a884](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/7a2a884c8272a2a3026b43903d583530a4ba0323))

### Miscellaneous Chores

* **deps-dev:** Bump eslint-plugin-sonarjs from 3.0.2 to 3.0.5 ([d178a79](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d178a79520ae254a29173e013f9ae4b5cd180308))
* **deps-dev:** Bump eslint-plugin-sonarjs from 3.0.2 to 3.0.5 ([7d4f9f0](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/7d4f9f027ceac9d28b2cc7ede5aca9f165ab5156))
* **deps-dev:** Bump globals from 15.14.0 to 16.4.0 ([f878843](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f878843b6773cc9bc85b61490930b2f266203435))
* **deps-dev:** Bump globals from 15.14.0 to 16.4.0 ([2aadf75](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/2aadf75d2f305c16c847089a7d8181827b63488a))
* **deps-dev:** Bump jest from 30.0.0 to 30.2.0 ([c399917](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/c3999179ae109f1e727c953254b45b582d1ce932))
* **deps-dev:** Bump jest from 30.0.0 to 30.2.0 ([0b30f84](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/0b30f848463da11964793f8f0880bfc71a0877b9))
* **deps-dev:** Bump markdownlint-cli2 from 0.17.2 to 0.18.1 ([cc95c6d](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/cc95c6d4ba6b849b14ecbc452bb576aa47ae8f3f))
* **deps-dev:** Bump markdownlint-cli2 from 0.17.2 to 0.18.1 ([44e4fe4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/44e4fe4609a1c7f6909fec836cdef280b05439e2))
* **deps:** Bump node from 23-alpine to 24-alpine ([54ba132](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/54ba1329979cc114a0a31adb34993099388d67d0))
* **deps:** Bump node from 23-alpine to 24-alpine ([1929715](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/19297154316844ea7f9ec50dec7b0467e73c3d75))
* **deps:** Bump telegram from 2.26.16 to 2.26.22 ([998a6dc](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/998a6dc92d5d23c0c6da4b6151925b4ed3992310))
* **deps:** Bump telegram from 2.26.16 to 2.26.22 ([e35cf35](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/e35cf351fd017fce81dd614108b666f4749902d0))

## [1.6.11](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.10...v1.6.11) (2025-06-13)

### Bug Fixes

* ensure forwardRules is initialized as an empty array if not found in cache - to fix "Setting configuration and/or adding forward rules always fails on docker" [#88](https://github.com/PetroVoronov/telegram-forward-user-bot/issues/88) ([d338252](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d338252c67fca19d8a3eb18cebdf53242f5d0422))

### Miscellaneous Chores

* **deps-dev:** Bump @babel/eslint-parser from 7.25.9 to 7.26.5 ([fe6321e](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/fe6321eba3670447723efd719975cbec265f5455))
* **deps-dev:** Bump @babel/eslint-parser from 7.25.9 to 7.26.5 ([d69db02](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d69db029748333db3095d88e8f0d168ba89292da))
* **deps-dev:** Bump @babel/eslint-parser from 7.26.5 to 7.27.5 ([a57c32e](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a57c32e685a363d7e7230cd8f72c18c94c0689f4))
* **deps-dev:** Bump @babel/eslint-parser from 7.26.5 to 7.27.5 ([9092c77](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/9092c77ac4fba985587c6dc2f61f1a5c44c1adfa))
* **deps-dev:** Bump eslint-config-prettier from 9.1.0 to 10.1.5 ([4c1e0e2](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4c1e0e24886b9b167d602ce9c15fe0e2a2163b30))
* **deps-dev:** Bump eslint-config-prettier from 9.1.0 to 10.1.5 ([5b3ddbc](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5b3ddbcf86623bb6256e9450a6ef1e55f8f527b9))
* **deps-dev:** Bump eslint-plugin-sonarjs from 2.0.4 to 3.0.1 ([e6b05b6](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/e6b05b636d7a11fa274e1123cd844cb0f40fc476))
* **deps-dev:** Bump eslint-plugin-sonarjs from 2.0.4 to 3.0.1 ([81a644b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/81a644b331c2c3bece1ab7a57fe372920e88a0e8))
* **deps-dev:** Bump globals from 15.12.0 to 15.14.0 ([f15c2e3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f15c2e3558ef219a9b51a18e2ea38a0aec7410db))
* **deps-dev:** Bump globals from 15.12.0 to 15.14.0 ([dc5f72f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/dc5f72fc3d3fe75996e8792c14d98b16ce4e5f4b))
* **deps-dev:** Bump jest from 29.7.0 to 30.0.0 ([617e32a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/617e32a475eee51280ceb66c9af28325a8d86a49))
* **deps-dev:** Bump jest from 29.7.0 to 30.0.0 ([3514d7f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/3514d7f71f3d9d99499567c97b9b395d959d7af9))
* **deps-dev:** Bump markdownlint-cli2 from 0.14.0 to 0.17.2 ([25c295b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/25c295b9ee36c2b155126bbc490ce93d65b7ef37))
* **deps-dev:** Bump markdownlint-cli2 from 0.14.0 to 0.17.2 ([0bb0375](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/0bb03758800dc3e3a41ea6f7401f2b5f8cba2f03))
* **deps:** Bump store2 from 2.14.3 to 2.14.4 in the npm_and_yarn group ([e72a8e3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/e72a8e371654c95f63e7341e5e426acdffe7dfd9))
* **deps:** Bump store2 from 2.14.3 to 2.14.4 in the npm_and_yarn group ([ae93ffa](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ae93ffaf069b1feeea9efb2a77a84a96286b070e))
* **deps:** Bump telegram from 2.26.6 to 2.26.16 ([b81d749](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b81d749e0f8cec69680f2278a98e44ee8c5b7c9d))
* **deps:** Bump telegram from 2.26.6 to 2.26.16 ([bcfd655](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/bcfd655abadaa3b378fbbddfe6f9a702d4b2c4a1))
* **deps:** Bump yargs from 17.7.2 to 18.0.0 ([6da0e33](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6da0e33bb6ee97498214e7996ac1dde0bcc8e8bf))
* **deps:** Bump yargs from 17.7.2 to 18.0.0 ([6290f34](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6290f34f41ad0031d4fa06a0ec01a3e1c4cdea42))

## [1.6.10](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.9...v1.6.10) (2024-11-06)

### Code Refactoring

* **cache:** refactor code of Cache class with type conversion and event reactions ([4e6e204](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4e6e204951ae4818b8dc7cb7635890078b6ad695))
* **logging:** refactor code of SecuredLogger with sensitive data masking ([4e6e204](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4e6e204951ae4818b8dc7cb7635890078b6ad695))

### Miscellaneous Chores

* **deps-dev:** add Jest configuration and dependency ([4e6e204](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4e6e204951ae4818b8dc7cb7635890078b6ad695))
* **deps-dev:** Bump @babel/core from 7.25.8 to 7.26.0 ([ad7b360](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ad7b360e0014e219adb0a3dc53fa2fa043fd1bba))
* **deps-dev:** Bump @babel/eslint-parser from 7.25.8 to 7.25.9 ([a8c4d90](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a8c4d907d040d6fc21db0aca17f1f7cdd1564921))
* **deps-dev:** Bump eslint-plugin-sonarjs from 2.0.3 to 2.0.4 ([7adb7e4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/7adb7e4d63bb7291bce04a3047570bcb3dcaecf3))
* **deps-dev:** Bump globals from 15.11.0 to 15.12.0 ([9f87cb9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/9f87cb9fd34230a68e66eebb7e48e3fb0dcc633e))
* **deps:** Bump node from 22-alpine to 23-alpine ([3cfeec5](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/3cfeec59c73a996be1985b95f8ed7d3c76a40a14))
* **deps:** Bump telegram from 2.25.15 to 2.26.6 ([043a8f0](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/043a8f006da5762df8487badeda51fcb476bfca8))

### Tests

* **cache:** add some tests ([4e6e204](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4e6e204951ae4818b8dc7cb7635890078b6ad695))
* **logging:** add some tests ([4e6e204](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4e6e204951ae4818b8dc7cb7635890078b6ad695))

## [1.6.9](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.8...v1.6.9) (2024-10-16)

### Miscellaneous Chores

* **deps-dev:** Bump @babel/core from 7.25.7 to 7.25.8 ([19048f5](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/19048f55800e798a247d0d49398300ed9209c370))
* **deps-dev:** Bump @babel/eslint-parser from 7.25.7 to 7.25.8 ([ccf76f7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ccf76f73b4729763800b42f79d721af994d8a396))
* **deps-dev:** Bump globals from 15.10.0 to 15.11.0 ([d6d86b5](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d6d86b516e6b1bfb83745b1277bcba7feaf112fc))
* **deps:** Bump telegram-menu-from-structure from 1.3.5 to 1.3.6 ([08f4920](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/08f4920de95c599dd50f0809ff85e2f0b00b835c))
* **deps:** update telegram-menu-from-structure to version 1.3.7 ([927c5d9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/927c5d9f670b757d72feb3ff81e1b263d6e358c7))

## [1.6.8](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.7...v1.6.8) (2024-10-09)

### Miscellaneous Chores

* **deps:** update telegram-menu-from-structure to version 1.3.5 ([5716057](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5716057dbca7c926a7742711c6f663bc16969f7b))

## [1.6.7](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.6...v1.6.7) (2024-10-07)

### Continuous Integration

* **please-release:** update please-release workflow - change commit message for the lint CHANGELOG.md with markdownlint-cli2 ([18c96e1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/18c96e19b53788277ae30acad0b1735dc27ce46d))
* **release-please:** add token to CHANGELOG.md processing ([6c00064](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6c00064b739d620fcbd89c386d3436d68b172d20))
* **release-please:** update default author in CHANGELOG.md commit message ([33f6f33](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/33f6f339f4fd5d3708c4fc2cf913831337911657))

### Miscellaneous Chores

* **deps:** Bump telegram from 2.25.11 to 2.25.15 ([622cada](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/622cadaf2ddc456557b223bd1fa8f54771ce429d))
* **deps:** Bump telegram-menu-from-structure from 1.3.2 to 1.3.3 ([3bc75fd](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/3bc75fd3c338c08e3e934f73ef199939ad34e926))

## [1.6.6](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.5...v1.6.6) (2024-10-06)

### Continuous Integration

* **release-please:** run CHANGELOG.md through markdownlint-cli2 on PR's ([1a1cd06](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1a1cd06d88808635d3fe0292ead42d8d89aaceaa))
* **release-please:** update release workflow to use EndBug/add-and-commit for CHANGELOG.md ([9e4e2b1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/9e4e2b1a2e47a2d5f4c403f24ca2f937534fe766))

### Miscellaneous Chores

* **dev:** Add markdownlint-cli2 to improve format of documentation (README, CHANGELOG) ([1a1cd06](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1a1cd06d88808635d3fe0292ead42d8d89aaceaa))

## [1.6.5](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.4...v1.6.5) (2024-10-05)

### Documentation

* Resize and rename images, with changing the style of usage, to decrease README.md file size ([c0a2777](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/c0a27777bd55bcd7ddf5e84506b9695dc1668069))

## [1.6.4](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.3...v1.6.4) (2024-10-05)

### Documentation

* Update README.md for clarity and additional references ([cfab6f1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/cfab6f1ba88bcebd8d5aab2e2704e3e7bb836020))

## [1.6.3](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.2...v1.6.3) (2024-10-04)

### Documentation

* Fix CHANGELOG.md ([0344b9c](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/0344b9c3b5cc047ae493ea14f6afec18f38b1d15))

## [1.6.2](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.1...v1.6.2) (2024-10-04)

### Bug Fixes

* Fix doubling the Menu messages due to not updated `SendMessageAsync`, which still returned the whole message instead on message id. ([a3bf4b7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a3bf4b7c0e382d913d384ea13bdacc54e2c78998))

### Code Refactoring

* Align functions in structure to the changes in `telegram-menu-from-structure@1.3.2` ([a3bf4b7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a3bf4b7c0e382d913d384ea13bdacc54e2c78998))

### Build System

* **deps-dev:** Bump @babel/core, and @babel/eslint-parser to version 7.25.7 ([a3bf4b7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a3bf4b7c0e382d913d384ea13bdacc54e2c78998))
* **deps:** Bump version of `telegram-menu-from-structure` to 1.3.2. ([a3bf4b7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a3bf4b7c0e382d913d384ea13bdacc54e2c78998))

## [1.6.1](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.6.0...v1.6.1) (2024-10-02)

### Code Refactoring

* Made users in configuration be refreshed manually ([a07bee4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a07bee4e3ac7d8654519653c59bba76f2f3d96c7))
* Update telegram-menu-from-structure to version 1.3.1 to fix the buttons splitting on rows for the menu ([a07bee4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a07bee4e3ac7d8654519653c59bba76f2f3d96c7))

## [1.6.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.5.1...v1.6.0) (2024-10-02)

### Features

* Make possible to refresh lists of `source` and `destination` chats manually, during the configuration of `forwardRules`. ([d3d90e8](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d3d90e8659bf917703619f4254dcf041342ab2c1))

### Code Refactoring

* Implement confirmation of user actions in Menu by `confirmCallBackQueryAsync` introduced in `telegram-menu-from-structure` version 1.3.0. ([ead8d3f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ead8d3f812692d44e9eba22fc9593dee197478dd))
* Modify getDialogId function in index.js to include an optional force parameter for refreshing dialogs ([d3d90e8](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d3d90e8659bf917703619f4254dcf041342ab2c1))
* **package.json:** Update `telegram-menu-from-structure` to minimal version 1.2.0 to use `extraRefresh` feature. ([d3d90e8](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d3d90e8659bf917703619f4254dcf041342ab2c1))
* Update menuRootStructure in index.js to use the new configuration property names ([d3d90e8](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d3d90e8659bf917703619f4254dcf041342ab2c1))

### Continuous Integration

* Update release-please-config.json. Change order of Changelog sections. ([535821f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/535821f317681e3b7d5182ca802c1c9e6f2ad04f))

## [1.5.1](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.5.0...v1.5.1) (2024-10-01)

### Continuous Integration

* update package-lock.json ([47f11f6](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/47f11f67bfdb87325004019e943c4db8a3125b2b))

### Miscellaneous Chores

* **deps-dev:** Bump eslint-plugin-sonarjs from 2.0.2 to 2.0.3 ([7bc450f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/7bc450f26fd4a92c8d5569db32757fe044d14897))
* Update localization and dependencies. ([524116b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/524116bef9ead834d8e5778ec18f90c1443711ca))

### Documentation

* Add a forwarding rules configuration to the bot menu, excluding filtering options, i.e. `Keywords group`, and without images. ([5ad1635](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5ad163559932c79439f0e8fcf09fcc7f350ab42f))
* Finalize readme ([16f4306](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/16f4306b8955cad4a3f4808ac7e0627530101a14))
* Update images for forwarding rules configuration in README.md ([c9c5677](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/c9c567707e18f161bbe02f4597ae2cdf6ccf10ba))
* Update README.md with information about filtering by keywords groups ([aa86156](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/aa861561d9b22600cf4194276dcdb7a1ad948b8b))

### Code Refactoring

* Some adjustments for keywords related texts ([16f4306](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/16f4306b8955cad4a3f4808ac7e0627530101a14))

## [1.5.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.4.5...v1.5.0) (2024-09-30)

### Documentation

* Refactor installation and run chapters ([8cd095b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/8cd095bf061d356224139240b67f04077cf814f5))

### Features

* **docker:** Refactor Dockerfile to use ENTRYPOINT and remove CMD instruction ([8cd095b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/8cd095bf061d356224139240b67f04077cf814f5))

### Code Refactoring

* Make possible to pass basic parameters as environment variables ([8cd095b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/8cd095bf061d356224139240b67f04077cf814f5))

## [1.4.5](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.4.4...v1.4.5) (2024-09-27)

### Continuous Integration

* **docker:** Refactor Docker deployment workflow to make completion of image URLs in README.md before update repo description ([9f27e9c](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/9f27e9c91142fca4f368e2008b2b537ae3e331ee))

### Documentation

* Small fixes in README.md ([9f27e9c](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/9f27e9c91142fca4f368e2008b2b537ae3e331ee))

## [1.4.4](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.4.3...v1.4.4) (2024-09-27)

### Continuous Integration

* Update repo description in deploy_docker_on_tag.yml ([97eb443](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/97eb4430aa8ef33bab03d402a664ae79cae537ea))

### Documentation

* Update README.md with new configuration option nad appropriate images. ([9dfced5](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/9dfced58d27b166a5e73b71090c3ee402730e6af))

### Code Refactoring

* Improve the configuration initialization to default values. Automatically delete non-existing values from Cache. ([31b13f1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/31b13f1458ddeb4214b7922b9b7b3044a79f1e2c))
* Partially change the variable declaration style. ([31b13f1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/31b13f1458ddeb4214b7922b9b7b3044a79f1e2c))
* Remove unused translation strings and update dependencies. Align with telegram-menu-from-structure version 1.1.5 ([b64423d](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b64423d2bf9c28a3e57be7c43613d312a9fa0c4d))

## [1.4.3](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.4.2...v1.4.3) (2024-09-26)

### Continuous Integration

* Update package-lock.json ([f97ce85](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f97ce85700bdb80ee999cdcdc141a4821627f758))

### Code Refactoring

* Change a log.debug statement to log.info in the begging of the onMessageToForward function in index.js. ([f97ce85](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f97ce85700bdb80ee999cdcdc141a4821627f758))

## [1.4.2](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.4.1...v1.4.2) (2024-09-25)

### Bug Fixes

* Fix `onSetAfter` function call for `resubscribeInterval` ([96f4025](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/96f40255d4fd469bb5c37c39d776e9d8382aebb8))

### Code Refactoring

* align changes in "interface" functions `sendMessage` and `editMessage` in `telegram-menu-from-structure`. Fix lowest version of `telegram-menu-from-structure` to 1.1.1. ([96f4025](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/96f40255d4fd469bb5c37c39d776e9d8382aebb8))
* **localization:** Refactor localization strings to use placeholders for dynamic values ([96f4025](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/96f40255d4fd469bb5c37c39d776e9d8382aebb8))

## [1.4.1](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.4.0...v1.4.1) (2024-09-24)

### Miscellaneous Chores

* align menu Init to be comply with changes ([b39c8af](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b39c8af0bbc71d169f8da448b1473e14460d8342))
* **telegram-menu-from-structure:** Update `telegram-menu-from-structure` package to version 1.0.1 ([b39c8af](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b39c8af0bbc71d169f8da448b1473e14460d8342))

### Documentation

* Update command-line description ([432bebb](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/432bebb254fdcd03579771b2d5f2330ba821da1f))

### Code Refactoring

* Add default `false` for all command-line options ([b39c8af](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b39c8af0bbc71d169f8da448b1473e14460d8342))
* Add new command-line option `--no-debug-cache` to disable debug for the Cache instance ([212d9af](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/212d9af4c533f6b8253422428b80ed9cb6903a9b))
* Add new command-line option `--no-debug-menu` to disable debug for the `telegram-menu-from-structure` ([b39c8af](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b39c8af0bbc71d169f8da448b1473e14460d8342))
* **Cache:** Refactor Cache to make possible to disable debug only for Cache ([212d9af](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/212d9af4c533f6b8253422428b80ed9cb6903a9b))
* **SecuredLogger:** Refactor SecuredLogger to implement canLog compare of logLevel with external one ([212d9af](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/212d9af4c533f6b8253422428b80ed9cb6903a9b))

## [1.4.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.3.1...v1.4.0) (2024-09-23)

### Features

* Switch to use `telegram-menu-from-structure` package instead of local ([56262e9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/56262e99b21cc614eff991350d0b05a4bd2ce78c))

## [1.3.1](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.3.0...v1.3.1) (2024-09-23)

### Bug Fixes

* **telegram-menu-structured:** Fix call with text parameters of i18n conversion after #eb13300 - i18n decoupling ([33edf86](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/33edf86443924c58a558fc20db9d65794040df79))
* **telegram-menu-structured:** Fix issue with prompts in inputs after #eb13300 - i18n decoupling ([33edf86](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/33edf86443924c58a558fc20db9d65794040df79))

### Code Refactoring

* Refactor code to use external `makeButton` function. ([33edf86](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/33edf86443924c58a558fc20db9d65794040df79))
* **telegram-menu-structured:** Implemented `Cancel` button for the Inputs. ([33edf86](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/33edf86443924c58a558fc20db9d65794040df79))

## [1.3.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.2.2...v1.3.0) (2024-09-23)

### Miscellaneous Chores

* **deps:** Bump telegram from 2.25.4 to 2.25.11 ([36237e2](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/36237e2019981049d3e7315aecdac456b60b4992))
* Modify the `spaceBetweenColumns` configuration parameter maximum value ([08961bf](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/08961bf49fdfcb6fec1db29b00346f1fdbcd790a))

### Features

* Refactor code to make `telegram-menu-structured` fully independent from Telegram Client or Bot library ([08961bf](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/08961bf49fdfcb6fec1db29b00346f1fdbcd790a))

### Code Refactoring

* Refactor to accept command only as Bot via Bot Menu ([6679b03](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6679b03ddb21b78e21a09b8e2bfaeb42beaa96c9))
* **telegram-menu-structured:** Get rid of dependency on external i18n object. Additionally property logger is converted to private. ([eb13300](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/eb133009287b009fadc9d35cc0ef010a5e8c3856))
* **telegram-menu-structured:** Improve `menuDefaults` to store and provide min, max and step for params. ([08961bf](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/08961bf49fdfcb6fec1db29b00346f1fdbcd790a))
* **telegram-menu-structured:** Refactor menu button classes to work only as Bot to simplify command handling ([6679b03](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6679b03ddb21b78e21a09b8e2bfaeb42beaa96c9))
* **telegram-menu-structured:** Refactor MenuItem class to handle command checking and value setting ([5401c21](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5401c215f259f6e9cd8bc852fbbbcfc326d57037))
* **telegram-menu-structured:** Refactor message editing and sending logic in MenuItem class to await approach with edit, send and delete Message ([0348289](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/034828932c0e641e2895051d600d766705d4b8d6))

## [1.2.2](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.2.1...v1.2.2) (2024-09-22)

### Code Refactoring

* Add resubscribe function call in resubscribeInit ([1721bd8](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1721bd83dd8afc8928cb99ac35bf4e2753005046))

## [1.2.1](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.2.0...v1.2.1) (2024-09-21)

### Documentation

* Fix CHANGELOG.md ([1aff623](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1aff62372e3955e8ca3efa2a7186770c8c93e513))

## [1.2.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.1.5...v1.2.0) (2024-09-21)

### Features

* Added a new command line option `-s, --resubscribe-interval <number>` to specify the interval for resubscribing on changes in source chats, in minutes. The default interval is 60 minutes. Appropriate code is implemented [5a2d59a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5a2d59ac53a6210901cf3afc0c7fd9f2d69c1402))

### Miscellaneous Chores

* **deps:** Bump telegram from 2.24.11 to 2.25.4 ([4e9b729](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4e9b7291e0d22b6801bc27e54e55e7fdb66c99d6))

### Code Refactoring

* Change logic to set logger to the `menu` code ([b61bec4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b61bec4e8f88064283bb7924ce6bddfb64598042))
* Make forum topics data cached, to prevent overloading Telegram API by such requests. ([fce75cd](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/fce75cdb6478115e25d206b0ffab6417b31d4d43))
* menu initialization and drawing logic ([e4d7ac4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/e4d7ac463e6020120f0c3ce42b95fc1261659e83))
* **menuStructured:** first step to make separate module ([85720d0](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/85720d08e853ef24c703c82dd98e97d1c70a04bb))
* **menuStructured:** Now the defaults was moved out from `MenuItem` class to a separate new `menuDefaults` object in the `MenuItem` file. ([b971ba3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b971ba3dafc620bd406fa9fe642371100c842c0d))
* Refactor `telegram-menu-structured`. ([07e03e5](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/07e03e5ece5b7060be6175d8483064ef5cfb4176))
* Refactor cache event registration in index.js and fix type conversion issue in refreshDialogs() ([c9a6dba](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/c9a6dbadfab41ea244a69b20082ce1dc15bdeb18))
* Refactor logging statements in Cache.js ([dfc6aa4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/dfc6aa46b227f85564f2774ee724d6c66fcc7f49))
* Refactor menu logger import to use correct casing ([bfd8508](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/bfd8508e29a1d8da8b3d33e48b6b8cdfe3da8e7f))
* **telegram-menu-structured:** Updated the menu module to remove unused code and fix a typo in the comments. ([5a2d59a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5a2d59ac53a6210901cf3afc0c7fd9f2d69c1402))
* Update logic of representation and working with the menu defaults ([b971ba3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b971ba3dafc620bd406fa9fe642371100c842c0d))
* Update menu button creation logic. ([75d0632](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/75d063251b08fcecdb83cac4317b806bdbad7d73))
* Update menu initialization and drawing logic ([d8bdbbd](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d8bdbbdcf9b8d330395f3a1a39a550a932fba617))

## [1.1.5](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.1.4...v1.1.5) (2024-09-16)

### Documentation

* Update CHANGELOG.md by previous changes ([bfc597d](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/bfc597d9981f8c434c6750f296f56434a1049b5a))

### Bug Fixes

* fix some variable declarations ([ebba407](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ebba407f86f0073bdd4d718881510909eddf5a14))
* **logger:** make it secured, not show the sensitive information in logs ([ebba407](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ebba407f86f0073bdd4d718881510909eddf5a14))

### Code Refactoring

* Refactor logging to reuse the logger from the `gramjs` ([ebba407](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ebba407f86f0073bdd4d718881510909eddf5a14))

## [1.1.4](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.1.3...v1.1.4) (2024-09-15)

### Build System

* Update eslint-plugin-sonarjs to version 2.0.2 ([023ee56](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/023ee56c5f8786764e0b74c0014cee1f8e76798f))

### Continuous Integration

* Add `release-please-action` to prepare releases and `Changelog.md` ([f31b0e9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f31b0e95d7d174b63f06168c2c9995af73a5a555))

### Miscellaneous Chores

* Remove unused `genversion` dependencies and scripts ([f31b0e9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f31b0e95d7d174b63f06168c2c9995af73a5a555))

### Code Refactoring

* **docker:** Update npm install command to use 'npm ci' in Dockerfile and make it dependant on `TARGETPLATFORM`. ([f31b0e9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f31b0e95d7d174b63f06168c2c9995af73a5a555))
* Refactor MenuItemRoot class and light improvement of README.md ([3ddba9a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/3ddba9ad7dcaac5b409fe86f59f6a6887ede3424))
* Refactor MenuItemRoot class and light improvement of README.md
  * Moving the MenuItemRoot class definition to MenuItemStructured.js
  * Updating the constructor of the MenuItemRoot class to accept a menuStructure parameter
  * Refactor a new MenuItemRoot class that extends the MenuItem class and initializes the menu structure
  * Added "badges" to README.md

## [1.1.3](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.1.2...v1.1.3) (2024-09-08)

### Reverts

* Return back storing last forwarded message content, to avoid forwarding messages on later edit ([c28eaa6](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/c28eaa63231b5edcfb356c30cbad3952002e970a))

## [1.1.2](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.1.1...v1.1.2) (2024-09-07)

### Bug Fixes

* Update name of workflow to build and push docker image ([efec570](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/efec570e012fcc9ad5cd34ac4c4216612b460e0d))

### Miscellaneous Chores

* Exclude message content comparison on `edit` event, not store message content on forward, code improvement related to the edited messages and update docker deployment workflow to include Docker Hub ([b090bf7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b090bf70053717b3db8bf948e8cf43e41ba4b71b))

## [1.1.1](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.1.0...v1.1.1) (2024-09-06)

### Continuous Integration

* Update docker deployment workflow to get back labels labels ([6fb411f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6fb411fc7415f9b54631e40b798f8cb804ebfdde))
* Update docker deployment workflow to exclude provenance ([77af43a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/77af43ac3adc1d39e15aff06b60d88822e2a8db0))
* Update npm version in Dockerfile ([48a04d9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/48a04d951297ac763d529b8582220eecfb44ad2e))
* Update docker deployment workflow to include metadata annotations ([dfc4b60](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/dfc4b600ec8842f91308b33c824246d2235433a5))
* Remove unused labels from docker deployment workflow ([76b225b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/76b225b8b995acfa3e4326b35b06d7084219d0e1))

### Bug Fixes

* Add annotations to docker deployment workflow ([d4a3a37](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d4a3a374b048116a7d2a25b8122f59bc1d7db76f))
* Docker building for arm64 ([b8a436e](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b8a436ebd132d5c3731263cd4105a35249a5357c))

## [1.1.0](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.110...v1.1.0) (2024-09-06)

### Code Refactoring

* Added and-fast edit delay, improved logging on message forwarding, improved versions numeration approach ([51ce3a8](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/51ce3a846478d6e9eae834b00f45a9d60ffaad99))

## [1.0.110](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.104...v1.0.110) (2024-09-06)

### Miscellaneous Chores

* For edited messages added content compare ([e56f6da](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/e56f6dadc01e685923a2d965f41e141ee141039c))

## [1.0.104](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.103...v1.0.104) (2024-09-05)

### Miscellaneous Chores

* Show `forwardRule` state in menu (`enabled` or `disabled`) ([556a2d6](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/556a2d6df8fd5a06d6bb0b66ddbb2fee4a967410))

## [1.0.103](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.102...v1.0.103) (2024-09-05)

### Bug Fixes

* Fix catching missed messages on start ([bd499a4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/bd499a4ab20899766f87d12c91a2b0e75ca47c2f))

## [1.0.102](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.101...v1.0.102) (2024-09-05)

### Bug Fixes

* Fix message edited debug logs on refresh ([6906e9b](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6906e9bd3ba06282298f9f51ad8d565e1ae9afb2))

## [1.0.101](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.100...v1.0.101) (2024-09-05)

### Bug Fixes

* Fix message edited debug logs on refresh ([8538f56](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/8538f56b6a30abab2757e49d0a77e2dbaeb71598))

## [1.0.100](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.99...v1.0.100) (2024-09-05)

### Code Refactoring

* Improve debug logging on message reaction ([62f2e44](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/62f2e448b030c4b3470da47c1c5b8549de168a97))

## [1.0.99](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.98...v1.0.99) (2024-09-05)

### Code Refactoring

* Improve message check on refresh on start ([929e9aa](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/929e9aa47942c3dfd79dc0e59db0e21147738b61))

## [1.0.98](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.97...v1.0.98) (2024-09-05)

### Code Refactoring

* Improve message edited debug logs on refresh ([ea92c13](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ea92c13d57d97f922ffa9c6a0159f77f37c9f23c))

## [1.0.97](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.96...v1.0.97) (2024-09-05)

### Code Refactoring

* Improve message edited detection on refresh ([a07c0a4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a07c0a47680ad8ebca415bd574eaa604359d9066))

## [1.0.96](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.95...v1.0.96) (2024-09-05)

### Miscellaneous Chores

* Another improve debug logging on refresh ([6200508](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6200508956095e8f1e926973e6f7e4ec5f09f299))

## [1.0.95](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.94...v1.0.95) (2024-09-05)

### Miscellaneous Chores

* Improve debug logging on refresh ([1be5d95](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1be5d95c98f7ef29ae1f3a76410a66d7ddd49ef4))

## [1.0.94](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.93...v1.0.94) (2024-09-05)

### Miscellaneous Chores

* Improve message edited detection on refresh ([508ad71](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/508ad71f82a50be47f063161d1266117bf7135e2))

## [1.0.93](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.92...v1.0.93) (2024-09-04)

### Bug Fixes

* Fix message retrieval using message IDs for edited messages via Refresh ([2588af1](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/2588af1a79a7b7a2fcaf4e8d9a8ac4d21e39390f))

## [1.0.92](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.91...v1.0.92) (2024-09-04)

### Miscellaneous Chores

* Store last processed message Id only if it has a higher Id then previous ([d07e64e](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d07e64ef1b14092fd9d68e9c6c3ecae48c7ec525))

## [1.0.91](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.90...v1.0.91) (2024-09-04)

### Miscellaneous Chores

* Process last message for edits only one time via refresh ([1343f52](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/1343f521e09dbe46877d9dd5181b45df7eb5954c))

## [1.0.90](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.89...v1.0.90) (2024-09-04)

### Bug Fixes

* Fix applying the default values of `MenuItemStructured` using `structuredClone`, add missing translation key. ([b2f5554](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b2f5554df9ccb0ed8fc0eb7b9d39487cd219fc58))

## [1.0.89](https://github.com/PetroVoronov/telegram-forward-user-bot/compare/v1.0.88...v1.0.89) (2024-09-03)

### Bug Fixes

* Change dev dependencies, fix Dockerfile. ([5b65c63](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5b65c637f81c181ea716a0c4d9e446de698e46e7))

## 1.0.88 (2024-08-09)

### Miscellaneous Chores

* Update @eslint/js dependency to version 9.8.0 ([a9c422d](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a9c422d345c1e85c6e8bcd140609afee43966e31))
* Merge pull request #13 from PetroVoronov/dependabot/npm_and_yarn/babel/core-7.25.2 ([6bb0434](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6bb0434addb9d515287b316b891c9acf6c5b9ab5))
* Bump @babel/core from 7.24.9 to 7.25.2 ([645c642](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/645c642fef8119a4b6ad5595ec2777a4ff02a172))
* Merge pull request #14 from PetroVoronov/dependabot/npm_and_yarn/telegram-2.23.10 ([eff1fbd](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/eff1fbdc85e1741fcff485ecb31e8e3ee6dbbe1f))
* Bump telegram from 2.22.2 to 2.23.10 ([84dfe6c](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/84dfe6cac6952202fccc36e232f5c9f2f6712cb3))
* Merge pull request #11 from PetroVoronov/dependabot/npm_and_yarn/babel/eslint-parser-7.25.1 ([875d508](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/875d50831ae3b7965bf3f96041f318874b198c3b))
* Bump @babel/eslint-parser from 7.24.8 to 7.25.1 ([51c38f4](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/51c38f492900d906b8a05898d53fe6c4b3e9fad5))
* Merge pull request #10 from PetroVoronov/dependabot/npm_and_yarn/eslint-9.8.0 ([6931463](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/6931463dbcc2a858c70f19b7ada3efeb164f6fa0))
* Bump eslint from 9.7.0 to 9.8.0 ([ed98002](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ed98002d6b0c806300feec8a4d0c081387664102))
* Readme.md - update bot menu configuration options with appropriate screenshots. ([19fb324](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/19fb324b40e6589bb326c66d6a8a64a7334d8ba7))

### Features

* Add conditional check before appending `MenuButtonDeleteItem` menu item ([59d7916](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/59d7916e34db276958e8c227fd2f26f4b3a01f01))

### Documentation

* Initial version of README.md ([bb6ca4f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/bb6ca4f0a8b173034408f6c5813c02ba39884e14))

## 1.0.86 (2024-07-27)

### Code Refactoring

* Make `allowedUsers` configurable from a menu and improve `MenuItemStructured` class ([f019bc9](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f019bc988198a467459268aebd68a5484ff4161a))
* Preparation to edit additional users to be allowed to use the bot via `Configuration`. ([b86ed1f](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b86ed1f1ba7c2203ff93de0c46cb35531e47d77a))

## 1.0.85 (2024-07-24)

### Miscellaneous Chores

* Merge pull request #7 from PetroVoronov/dependabot/npm_and_yarn/babel/core-7.24.9 ([abcfea3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/abcfea32ff292e6237f410148cdd09c31b6d69a5))
* Bump @babel/core from 7.24.7 to 7.24.9 ([aebeebb](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/aebeebbdd0aad1fc5fab7bfb482a87faa588f5fa))
* Merge pull request #8 from PetroVoronov/dependabot/npm_and_yarn/eslint-plugin-sonarjs-1.0.4 ([a58ef3a](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a58ef3ad36dd86bbeb2c9eb8001463310c46afac))
* Bump eslint-plugin-sonarjs from 1.0.3 to 1.0.4 ([b10eec7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b10eec73913199bcdc0e7042c9e0b253980ae064))
* Merge pull request #4 from PetroVoronov/dependabot/npm_and_yarn/babel/eslint-parser-7.24.8 ([5d60454](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5d604542253ee8638870fee00924797a9b23e5c3))
* Bump @babel/eslint-parser from 7.24.7 to 7.24.8 ([b159335](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/b159335017483281e81603660ca284e37164d78d))
* Merge pull request #5 from PetroVoronov/dependabot/npm_and_yarn/eslint-9.7.0 ([eabe805](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/eabe8055f78c5033ae2eeacfe918e4a53ce6d6ab))
* Bump eslint from 9.6.0 to 9.7.0 ([d204670](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d204670d70afbb10530cfd520c98261202d7fd41))
* Update VSCode settings and MenuItemStructured class. Decrease the debug count and content. ([f6fb2bc](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f6fb2bc942fc3f55845d895e58bccc32963f338d))

### Code Refactoring

* Add 'User' and 'Bot' types instead of `Chat`, with appropriate translations. ([f5903c3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/f5903c3efa98fe6f69cd436373fcf194325ed551))

### Bug Fixes

* Fixed issues after previous commit, now edits of messages looks functional, as planned. Additionally fixed `eventHandlers` cleanup. ([cb249ff](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/cb249ff5a4cb996a65fd71687c1a126fea8a3abf))

## 1.0.83 (2024-07-22)

### Code Refactoring

* Preliminary preparation to catch edited messages, as event or direct check of `lastForwarded` or `lastProcessed` messages. ([ee034ab](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ee034ab75d89c52daac6bf4f6eb3fae7e6a4afd9))

## 1.0.81 (2024-07-18)

### Code Refactoring

* Get rid of `includes` and `excludes`. Replace `message` by `universal` content with appropriate renaming. ([d3ebf57](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d3ebf57ba253192da5137519d013b1d87d4e044a))
* In rules - universal structure is changed. Check of the universal keyword rules is implemented. ([5977220](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5977220e9f6b4a28ac2dce4c7bfc0ed1fe6ee8b7))
* Improve debug for message handling ([053f495](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/053f49583cbce8bfdbe4e3684027b71a51e102c7))
* Improve handling of undefined messages in refreshDialogs function ([56954b6](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/56954b6fa5dd5cc19f2a55665633863a8acc1ea6))

## 1.0.71 (2024-07-16)

### Features

* Preparation for universal keywords rules functionality ([459cb47](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/459cb47c5d5f8c851a5453a561f09226c3b86d15))
* Add condition to check for null values in event message includes ([5d82468](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/5d824680006ac4da9536f46a9eb3edf2b2347c82))
* Add strftime dependency. Improving the logging. ([ea0adf6](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/ea0adf6de8b93f5390571d16d53b9274ffbb3ded))

### Code Refactoring

* Improve message forwarding logic and handling of null values in event message includes ([857e291](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/857e2916c564650665071aada1e8bdc19728add7))

## 1.0.70 (2024-07-15)

### Features

* Add process replay on forwarded message functionality. Fixed processing commands from "work" user. ([474d78e](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/474d78e86d62c36ac7ff815f971fd2df62dd5862))

## 1.0.69 (2024-07-14)

### Code Refactoring

* Make `fromIds` update only in `updateForwardListener`. ([73ce0f6](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/73ce0f6ffe3631cfee36785762527bba4429797a))
* Update event message includes check to handle null values (for true picture messages). ([4e9edef](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/4e9edef6a86458c554c5ddb7fb919e2f8a5d49bd))

### Bug Fixes

* Fix for `updateForwardListener`. ([d75d8d3](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/d75d8d3aad725dc9e2c191bfd2256d67e5aa5a04))

## 1.0.68 (2024-07-12)

### Miscellaneous Chores

* Update logging imports in MenuButton.js, MenuItemStructured and MenuItem.js ([7017b72](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/7017b72ec3261df78d2607fb5468a2fa84b2e108))

## 1.0.67 (2024-07-05)

### Miscellaneous Chores

* Merge pull request #2 from PetroVoronov/dependabot/npm_and_yarn/globals-15.8.0 ([8608d74](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/8608d74959a527f5b505608d3d6c8664b7ffd7df))
* Merge pull request #1 from PetroVoronov/dependabot/docker/node-22-alpine ([355ff08](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/355ff08b29064a09d4d4599b15991cd038c75fe7))
* Bump globals from 15.6.0 to 15.8.0 ([cffa729](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/cffa729613c40a3ef4536aba227afab5eb932f37))
* Bump node from 18-alpine to 22-alpine ([58a81ce](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/58a81cebfe2bc99bd6717c847562ec93e8e8c17f))

## 1.0.66 (2024-07-04)

### Miscellaneous Chores

* Create dependabot.yml ([848d565](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/848d5651e8317a9531ae388568827ea99b620151))
* Add locales folder to Dockerfile ([dfcdf88](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/dfcdf88eb420c7264e4a68fbee36b08b75f3befd))

## 1.0.65 (2024-07-03)

### Miscellaneous Chores

* Add "gramjs" to cspell.json ([c1dc8c7](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/c1dc8c767ef8ffd43bfb64184f9c78b284b32552))
* Add babel.config.json with "sourceType" set to "script" ([a4af91e](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/a4af91e6b82e7aa3a72dc76fdad9caaa15cce4fb))

### Bug Fixes

* Fix Dockerfile and `refreshDialogs`. ([077e3fb](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/077e3fbe439f1e1cb512b67c913f63ea31df18cf))

## 1.0.64 (2024-07-02)

### Features

* First public version. Primary features implemented. ([3d27e6e](https://github.com/PetroVoronov/telegram-forward-user-bot/commit/3d27e6e89cc0ddca004b8db7ef9732628ef8116e))
