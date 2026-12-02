---
title: 'Subgrid'
description: 'Allow a nested grid to inherit the track sizing of its parent grid so items can align across component boundaries.'
support: 'supported'
functional: 'supported'
usage: 'cross-boundary'
baselineFeature: 'subgrid'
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

Subgrid operates on the flat tree, so it works across the shadow boundary without special handling. A shadow host can be a subgrid of a grid defined in the light DOM, shadow children can participate in the tracks of that subgrid, and slotted content becomes a grid item through the `<slot>`, which is `display: contents` by default.
