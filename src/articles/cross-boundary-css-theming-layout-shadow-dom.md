---
title: Cross-Boundary CSS Features for Theming and Layout in Shadow DOM
description: Learn about features that pierce the shadow DOM and assist in color theme management and layout orchestration.
tags: [color-scheme, light-dark, container-size-queries, container-style-queries, subgrid]
authors: Stephanie Eckles
date: 2026-12-09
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

Several of the features we're tracking support for note their usage as "cross-boundary." This means the feature can access light DOM definitions from within shadow DOM, either selectively or through inheritance. The features we're going to examine are especially beneficial for handling theming and layout concerns.

## Theming with `color-scheme` and `light-dark()`

The first two features, `color-scheme` and `light-dark()`, cross the boundary due to rules of inheritance.

Inheritance refers to values from [inheritable properties](https://web.dev/learn/css/inheritance/#which_properties_are_inherited_by_default), notably typography-related properties like `color`, `font`, and `text-align`. For example, inheritance enables setting a `font-family` in a global stylesheet which will then inherit down into custom elements so that the font is automatically unified.

The `color-scheme` property is inheritable, and it is required for `light-dark()` to work. Setting `color-scheme` in a global stylesheet is therefore able to influence `light-dark()` definitions applied to shadow DOM styles. This includes when theme or design system-related custom properties are set up using `light-dark()`.

In this example, the global stylesheet sets up support for both light and dark color schemes, and defines a custom property using `light-dark()`. The custom element uses that property for its `border-color` definition, which will be `blue` in light mode and `cyan` in dark mode.

```css
/* Global stylesheet */
html {
  color-scheme: light dark;

  --theme-primary: light-dark(blue, cyan);
}

/* Shadow DOM styles */
:host {
  border-color: var(--theme-primary);
}
```

Additionally, a `color-scheme` set within shadow DOM inherits into slotted elements, since inheritance works on the flattened element tree.

This means that given the following, slotted children will be forced into a dark mode color scheme, and any applicable properties will adapt accordingly (unless the slotted content has a competing definition from light DOM styles).

```css
/* Applies to both shadow and slotted elements */
:host {
  color-scheme: dark;
}
```

## Cross-Boundary Layout Orchestration

If one custom element is serving as a parent container for child elements, definitions in the parent can be inherited or read by the children.

Several features can make use of this behavior for parent-child relationships: subgrid, container size queries, and container style queries.

### Subgrid for Cross-Component Alignment

Consider the scenario of a form where each input is a field component composed of a label and field that are displayed inline with one another. These inputs could end up rendering in an undesired staggered position if the label is not given a static inline size. To bring the inputs into alignment, we can employ subgrid.

You can set up a subgrid parent definition either from a class on a regular element, like a `div`, or from within shadow styles of a wrapper component. The important part in either case is that the _direct children_ of that wrapper then apply (in this case) `grid-template-columns: subgrid`.

In this example, imagine that the field custom element exposes two slots to populate the label and input. Based on the order of the slots within the shadow DOM, the label will default to the first column, and the input to the second.

Per the `fit-content()` definition from `.sidelabel-form`, the label column width will adapt across all field custom elements to the longest supplied label value, up to `15ch`.

```css
.sidelabel-form {
  display: grid;
  grid-template-columns: fit-content(15ch) 1fr;
}

/* Field custom element */
:host {
  display: grid;
  /* Span both columns from parent grid */
  grid-column: span 2;
  /* Adopt column definitions from parent grid */
  grid-template-columns: subgrid;
}
```

```html
<form class="sidelabel-form">
  <my-form-field>
    <label slot="label" for="name">Name</label>
    <input slot="field" type="text" id="name" />
  </my-form-field>
</form>
```

<div class="note">

Since `<slot>` elements default to `display: contents`, the slotted label and input participate directly in the host's subgrid.

</div>

If you prefer not to style the `:host` directly and instead use an internal wrapper, you will still need those host styles to opt in to subgrid and place the host within the parent grid. Then, you can use inheritance on the internal wrapper to maintain the subgrid relationship and apply any additional styles.

```css
:host {
  /* Same definition as above */
}

.internal-wrapper {
  display: grid;
  grid-column: inherit;
  grid-template-columns: subgrid;
}
```

### Container Size Queries for Responsive Components

A benefit of custom elements is that they always carry a container with them in the sense of the `:host`, which is the element that sits in the flow of the application layout. As far as container size queries are concerned, the `:host` can become an explicit CSS container for tracking the component's allotted space in the layout.

If this was a lightbulb moment for you, let me pump the brakes and say to proceed with caution. I would advise making container query behavior opt-in, especially as a design system maintainer, since you cannot predict how a component will be used. Making every custom element `:host` a CSS container would not be appropriate and can lead to layout collapse. This happens because containment means the host no longer sizes from its content in the inline axis, so it can shrink to zero when it is expected to use an intrinsic rather than explicit size.

To use container queries with custom elements, you can make `:host` a container and have internal shadow elements respond to it. This is useful for shipping something like a responsive card that can change orientation or minimize spacing in narrower contexts.

You can also respond to external containers from within shadow DOM. This can be especially useful when using named containers, which might be from application layout areas. If relying on this method, the `:host` does not need to become a container because the shadow elements are looking to the host's ancestors instead.

```css
/* Global styles */
.application-main {
  container-name: main;
  container-type: inline-size;
}

/* Shadow styles - requires size condition */
@container main (inline-size > 0) {
  .shadow-wrapper {
    /* ... */
  }
}
```

However, this means any size measurements are based on that ancestor and not necessarily the custom element. This is impactful in a scenario like a grid layout. In that case, the prior setup is a measurement of the total grid width. That is likely less useful for component adjustments than the column width, which the host would be able to track when made a container.

That said, container queries can be nested, so you can combine the two to check which application container the component is in, while still ultimately adjusting based on the host size.

```css
/* Shadow styles */
:host {
  container-name: my-component;
  container-type: inline-size;

  /* Custom elements default to `inline` but
     containment requires a non-inline display value */
  display: block;
}

/* First check application area */
@container main (inline-size > 0) {
  /* Then apply component condition based on host container size */
  @container my-component (inline-size >= 30ch) {
    .shadow-wrapper {
      /* ... */
    }
  }
}
```

For design system purposes, especially when serving more than one brand, named containers referring to application areas are not really feasible, so the technique described so far has limits. Instead, parent and child components can share named containers. But as I mentioned earlier, there can be layout collapse with containment, so ideally we make it opt-in, which does not work if components become dependent on those containers existing.

Let's move on to our next feature to see what else is possible to address style sharing between parent and child components.

### Container Style Queries for Sharing Context

A long-standing limitation of shadow DOM encapsulation has been the inability to use something light DOM elements take for granted: using simple selector chains to check parent context. One workaround is to set attributes from a parent component on the child. But that tends to feel heavy handed for purely stylistic side effects, especially when it means those attributes technically enter the public API contract.

Enter container _style_ queries, which allow referring to named containers without the additional requirement of actual containment. Instead, for the best support as of now, the style query just needs a companion custom property and value.

<div class="note">

Querying containers purely by name is Baseline Newly Available in May 2026 as of Safari 26.4, Chromium 148, and Firefox 149. Support for the technique shown here that includes a custom property reference extends to Safari 18, Chromium 111, and Firefox 151, matching support for container style queries.

</div>

To set up context with container style queries, in a parent component, identify the component via the `container-name`. Additionally, set a custom property for any condition that a child should respond to in order to modify its properties.

```css
/* Parent: my-accordion */
:host {
  container-name: my-accordion;
}

:host([density='compact']) {
  --density: compact;
}

/* Child: my-accordion-item */
@container my-accordion style(--density: compact) {
  .accordion-item {
    /* Modifications for the compact density */
  }
}
```

```html
<my-accordion density="compact">
  <my-accordion-item>Item</my-accordion-item>
</my-accordion>
```

The feature is considered cross-boundary because `.accordion-item` lives in the shadow DOM of `my-accordion-item`, yet it queries the `my-accordion` container across the shadow boundary.

The advantage of using a style query here is that the query can contain a whole block of declarations. Compared to the common technique of passing multiple custom property overrides, a single context property keeps the public style API much smaller.

Strictly speaking, the container name is not required, since a style query without a name checks the nearest ancestor container. Referencing a container name is a useful practice to disambiguate where the custom property is coming from, especially if you develop a shared taxonomy.

## Final Considerations

Shadow DOM encapsulation does not have to mean isolation. For theming, inheritance carries `color-scheme` across the boundary, so one global definition can drive `light-dark()` values in both light DOM and shadow DOM styles. For layout, subgrid and container queries allow parent and child components to coordinate alignment, respond to available space, and share context, all without adding attributes to the public API.

- **Keep containment opt-in.** Making a `:host` a size container changes how it is sized, and that can cause layout collapse in contexts you did not anticipate. If a component offers container query behavior, document it and let consumers choose it.
- **Subgrid depends on direct children.** The host must be a direct grid item of the subgrid parent. An extra wrapper element in light DOM between the two will break the alignment.
- **Shared custom properties become a contract.** A style query context property is not technically an attribute, but child components still depend on its name and values.
- **A `color-scheme` set in shadow DOM reaches slotted content.** This is useful for forcing a scheme on a component, but be intentional about it, since it can override what the consuming application expects.
- **Plan for support gaps.** Container style queries are newer than size queries and subgrid. If a style query is unsupported, the child component keeps its default styles, so treat the context adjustments as a progressive enhancement and test cross-browser.
