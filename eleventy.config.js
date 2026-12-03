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

import filters from './config/filters.js';
import pairedShortcodes from './config/paired-shortcodes.js';
import shortcodes from './config/shortcodes.js';
import plugins from './config/plugins/index.js';
import pluginIcons from 'eleventy-plugin-icons';

const compareTitles = (a, b) => (a || '').toLowerCase().localeCompare((b || '').toLowerCase());
const sortByTitle = (items) => items.sort((a, b) => compareTitles(a.data.title, b.data.title));

export default async function (eleventyConfig) {
  // Filters
  Object.keys(filters).forEach((filterName) => {
    eleventyConfig.addFilter(filterName, filters[filterName]);
  });

  // Paired Shortcodes
  Object.keys(pairedShortcodes).forEach((shortcodeName) => {
    eleventyConfig.addPairedShortcode(shortcodeName, pairedShortcodes[shortcodeName]);
  });

  // Shortcodes
  Object.keys(shortcodes).forEach((shortcodeName) => {
    eleventyConfig.addShortcode(shortcodeName, shortcodes[shortcodeName]);
  });

  // Plugins
  Object.keys(plugins).forEach((pluginName) => {
    eleventyConfig.addPlugin(plugins[pluginName]);
  });

  // Generates a dynamic sprite to <use> icons with {% icon "file-name" %}
  // Place icon svgs in assets/icons
  // @link https://www.npmjs.com/package/eleventy-plugin-icons
  eleventyConfig.addPlugin(pluginIcons, {
    mode: 'sprite',
    sources: [{ name: 'default', path: './src/assets/icons', default: true }],
    sprite: {
      attributes: {
        width: 0,
        height: 0,
      },
    },
  });

  eleventyConfig.addCollection('alphaOrderFeatures', (collectionsApi) =>
    sortByTitle(collectionsApi.getFilteredByTag('features')),
  );

  // Feature categories used to tag articles, where tag names match feature slugs
  eleventyConfig.addCollection('articleFeatures', (collectionsApi) => {
    const features = collectionsApi.getFilteredByTag('features');
    const featureSlugs = features.map((feature) => feature.fileSlug);
    const articles = collectionsApi.getFilteredByTag('articles');
    const tags = new Set(articles.flatMap((article) => article.data.tags).filter((tag) => tag !== 'articles'));

    const tagIssues = articles
      .map((article) => ({
        path: article.inputPath,
        unknownTags: article.data.tags.filter((tag) => tag !== 'articles' && !featureSlugs.includes(tag)),
      }))
      .filter(({ unknownTags }) => unknownTags.length);

    if (tagIssues.length) {
      const details = tagIssues.map(({ path, unknownTags }) => `  ${path}: ${unknownTags.join(', ')}`).join('\n');
      const message = `[Articles] Tags that don't match a feature slug:\n${details}`;

      // Fail production builds; dev only warns so the server keeps running
      if (process.env.ENV === 'prod') {
        throw new Error(message);
      }

      const yellowBold = (str) => `\x1b[1;33m${str}\x1b[0m`;
      const divider = yellowBold('⚠'.repeat(40));
      console.warn(`\n${divider}\n${yellowBold(message)}\n${divider}\n`);
    }

    return [...tags]
      .map((slug) => {
        const feature = features.find((item) => item.fileSlug === slug);
        const posts = collectionsApi.getFilteredByTags('articles', slug).reverse();
        return {
          slug,
          posts,
          count: posts.length,
          label: feature?.data.title || slug,
          featureUrl: feature?.url,
        };
      })
      .sort((a, b) => compareTitles(a.label, b.label));
  });

  // Latest article per feature slug for the home page article CTA. Articles tagged with
  // multiple features are only assigned to the first feature in alphabetical order.
  eleventyConfig.addCollection('featureArticleCtas', (collectionsApi) => {
    const features = sortByTitle(collectionsApi.getFilteredByTag('features'));
    const articles = collectionsApi.getFilteredByTag('articles').sort((a, b) => b.date - a.date);
    const ctas = {};

    articles.forEach((article) => {
      const firstFeature = features.find((feature) => article.data.tags.includes(feature.fileSlug));

      if (firstFeature && !ctas[firstFeature.fileSlug]) {
        ctas[firstFeature.fileSlug] = article;
      }
    });

    return ctas;
  });

  // passthroughs
  eleventyConfig.addPassthroughCopy('src/assets/css/styles.css');
  eleventyConfig.addPassthroughCopy('src/assets/images');

  return {
    dir: {
      output: 'dist',
      input: 'src',
      layouts: '_layouts',
    },
  };
}
