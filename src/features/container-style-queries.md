---
title: 'Container Style Queries'
description: 'Enable querying the computed value of custom properties on a container and responding by applying rulesets to its children.'
support: 'caution'
functional: 'critical'
usage: 'cross-boundary'
baselineFeature: 'container-style-queries'
---

<!--
/*
 * Copyright 2026 Adobe. All rights reserved.
 *
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at <http://www.apache.org/licenses/LICENSE-2.0>
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
*/
-->

Style queries against custom properties set on light DOM ancestors are supported from within the shadow DOM, and the shadow tree's flat tree ancestry is respected. This includes `<slot>` elements as containers for `::slotted()` content, `:host` queried from the outer tree, and `::part()` queried against containers in the shadow tree, including through `exportparts`.

Ranked **caution** since Firefox support for style queries on custom properties is still considered recent, arriving in version 151.
