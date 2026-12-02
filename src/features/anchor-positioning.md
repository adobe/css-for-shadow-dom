---
title: 'Anchor Positioning'
description: 'Positions elements relative to anchor elements anywhere on the page, independent of containing block layout.'
support: 'caution'
baseline: 'limited'
functional: 'progressing'
usage: 'cross-context'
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

Anchors can be named and positioned within the same shadow tree, a shadow host or `::part()` element can be an anchor, `anchor-scope` follows the flat tree, and `@position-try` fallbacks apply to hosts and slotted content. Anchor names are tree-scoped: they do not leak out of a shadow tree, and names in different tree scopes are not confused.

Ranked **caution** because the core features are supported, but the inability to anchor to an outer tree's anchor from inside a shadow tree is a significant limitation for component authors. The feature remains Baseline limited availability due to `position-visibility`, which is not shadow DOM specific. Consider a fallback strategy using positioning libraries like Floating UI.
