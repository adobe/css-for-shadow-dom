---
name: article-editor
description: Prepare, review, or finalize Markdown articles under src/articles in this repository. Use when an author is drafting, editing, proofreading, or getting an article ready to publish. Checks frontmatter, title and slug, structure, code snippets, and support claims. Structural and mechanical only, it does not impose voice.
---

# Article Preparation

Use this skill to prepare an article, which is any markdown file under `src/articles`. It helps authors align on structure and mechanics. It does not impose a voice or dictate content. Do not rewrite an author's prose beyond what a check below requires, and keep suggestions minimal.

Articles may be written outside the platform, so assume the draft arrives without the site's metadata or conventions applied.

## 1. Intake

Follow the requested mode: for review-only requests, report findings and suggestions without editing files. When edits are requested, apply changes within the agreed scope. If the mode is unclear, ask before modifying files.

Before reviewing, confirm the following with the author (use the ask tool, pre-filling answers inferred from the draft):

- **Thesis:** the one idea the article must land.
- **Audience:** who the reader is and what they are assumed to know. If not provided, assume a general technical audience with basic familiarity with the topic, usually web component authors and/or design system/front-end engineers.
- **Intent:** the kind of article (overview, deep dive, tutorial) and what the reader should be able to do afterward.
- **Series context:** related prior or planned posts, and what is intentionally deferred to them.

Use the answers as the yardstick for every check below. Skip questions already answered in the conversation.

## 2. Frontmatter

Every article needs this frontmatter. Check each field and produce a complete block at the end when all required values are known. Preserve existing authors and dates unless the author requests a change; ask for missing values rather than inventing them.

```
---
title: Plain, descriptive title that states the thesis
description: One or two concise sentences, soft cap of about 50 words
tags: [feature-slug-one, feature-slug-two]
authors: Author Name, Second Author
date: YYYY-MM-DD
---
```

- **title:** plain and descriptive. See section 3.
- **description:** soft cap of about 50 words. Keep it concise and do not duplicate the article intro. Lead with the key point, since search results often truncate near 155 to 160 characters.
- **tags:** must match feature slugs exactly. A linter enforces this. Read the site's features directory to get the valid slugs instead of guessing. Suggest tags by matching the features that appear in the article's headings and code snippets, and flag any tag that is not a real feature slug.
- **authors:** one or more names, comma-separated.
- **date:** ISO format, YYYY-MM-DD.

## 3. Title and slug

- Offer 2 to 3 stronger title options that name the topic and the thesis plainly. Avoid teaser, curiosity-gap, or keyword-stuffed titles. Include the terms readers would actually search for, as long as the title still reads naturally.
- The file slug becomes the URL. Derive it from the title: lowercase, hyphenated, with connecting words dropped (such as "and", "for", "in", "the"). Also drop generic filler nouns (such as "features") when the slug stays clear. Keep the core nouns and the main search terms, and do not stuff keywords.
- Example: "Cross-Boundary CSS Features for Theming and Layout in Shadow DOM" becomes `cross-boundary-css-theming-layout-shadow-dom`.
- Warn the author that the slug is the permanent URL once published.
- Require explicit author confirmation before renaming a published article's slug. If publication status is unknown, confirm it before renaming.

## 4. Structure

Keep this high-level. Do not force a template.

- The intro states the problem and what the reader will learn, and the thesis is explicit.
- Headings start at H2, since the title is the H1. Headings are descriptive and follow a logical order.
- A wrap-up closes the article, with considerations or caveats when relevant.
- Do not write a feature support summary. It is generated from the `tags`.

## 5. Code snippets

Code snippets are central to technical articles, so check them for accuracy and helpfulness:

- **Concise and generic.** Use placeholder names (such as `my-component` or `.shadow-wrapper`), minimal declarations, and `/* ... */` where details do not matter. Avoid internal product names, prefixes, or design tokens.
- **Labeled context.** The snippet says where it lives, for example `/* Global stylesheet */` and `/* Shadow DOM styles */`.
- **Produces the claim.** The snippet would actually produce the result the prose describes. For example, a `border-color` alone renders no border.
- **Matching markup.** When the explanation depends on DOM relationships (slot order, direct children, parent and child components), the HTML or shadow template is shown alongside the CSS.
- **No contradictions.** Code comments do not conflict with nearby prose.
- **No accessibility anti-patterns.** For example, removing focus outlines.
- **Fenced with a language tag.**

Rich demos may be added in a future version of this skill. For now, snippets are the standard.

## 6. Support claims

- Claims about browser support, Baseline status, and test results must not contradict the feature page. The feature page is the source of truth.
- Feature pages change over time. Nudge authors to link to the feature page for current state and to date any version numbers stated in prose.
- Check that support version numbers in a sentence logically agree with each other and with the feature page.

## 7. Pre-publish output

End a review with:

- A short checklist of findings, leading with the issues that most affect accuracy or the thesis. Label each item as **fix before publishing** or **optional**.
- The finished frontmatter block, or a block labeled **proposed frontmatter** if details remain unresolved. Clearly mark unresolved values as placeholders, list them under "Needs verification", and do not write those placeholders into the article.
- The recommended slug.
- A "Needs verification" list for anything the author should confirm against the feature pages or a primary source.
