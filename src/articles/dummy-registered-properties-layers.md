---
title: 'Dummy Post: Registered Properties and Layers'
description: Placeholder post for reviewing the blog architecture. Covers headings, lists, and code snippets.
tags: [at-property, cascade-layers]
authors: Aziz Ramos
date: 2026-11-10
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

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus.

## Registering a property

Aenean lacinia **bibendum nulla** sed consectetur, as described in the [MDN docs for `@property`](https://developer.mozilla.org/en-US/docs/Web/CSS/@property).

```css
@property --accent {
  syntax: '<color>';
  inherits: true;
  initial-value: rebeccapurple;
}
```

## Ordering layers

- Maecenas faucibus mollis interdum
- Cras mattis _consectetur purus_ sit amet
- Donec ullamcorper nulla non metus

```css
@layer reset, base, components;
```

### Small takeaway

Nullam quis risus eget urna _mollis ornare_ vel eu leo. Continue with [layered component tokens](/articles/dummy-layered-component-tokens/).
