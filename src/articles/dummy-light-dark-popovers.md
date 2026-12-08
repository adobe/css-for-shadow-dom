---
title: 'Dummy Post: Light-Dark Popovers'
description: Placeholder post for reviewing the blog architecture. Shares a tag with the theming article.
tags: [popover, light-dark]
authors: Ruben Carvalho, Stephanie Eckles
date: 2026-11-25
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

Donec sed odio dui. Morbi leo risus, porta ac _consectetur_ ac, vestibulum at eros.

## Popover markup

```html
<button popovertarget="tip">Info</button>
<div id="tip" popover>Popover content</div>
```

Etiam porta **sem malesuada magna mollis euismod**. Maecenas sed diam eget risus [varius blandit](#theme-the-popover) sit amet non magna.

<div class="note">

This is a `.note` callout. Nulla vitae elit libero, a pharetra augue with `display: contents`. Aenean eu leo quam, pellentesque ornare sem lacinia quam venenatis vestibulum.

</div>

## Theme the popover

```css
[popover] {
  color-scheme: light dark;
  background: light-dark(white, #222);
}
```

- Praesent commodo cursus magna
- Vel scelerisque nisl consectetur et

Cum sociis natoque penatibus et magnis dis parturient montes.
