---
title: 'Dummy Post: Layered Component Tokens'
description: Placeholder post for reviewing the blog architecture. Shares tags with another dummy post.
tags: [cascade-layers, at-property, nesting]
authors: Stephanie Eckles
date: 2026-11-18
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

Vestibulum id ligula porta felis _euismod semper_. Curabitur **blandit tempus** porttitor, building on [registered properties and layers](/articles/dummy-registered-properties-layers/).

## Component markup

```html
<my-card>
  <template shadowrootmode="open">
    <slot></slot>
  </template>
  <p>Card content</p>
</my-card>
```

## Styles

```css
@layer components {
  :host {
    color: var(--accent);

    & ::slotted(p) {
      margin: 0;
    }
  }
}
```

1. Sed posuere consectetur est at lobortis
2. Etiam porta **sem malesuada** magna mollis
3. Vivamus sagittis lacus vel augue

Fusce dapibus, tellus ac _cursus commodo_, tortor mauris condimentum nibh. See [`::slotted()` on MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/::slotted).
