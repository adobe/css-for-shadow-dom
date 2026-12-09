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

import { titleCase } from 'title-case';
import supportLevels, { shortSupportLevels } from '../src/_data/support-levels.js';

const support = (supportLevel, short = false) => {
  const tagClass = `tag tag--${supportLevel} spectrum-Body spectrum-Body--sizeXS`;
  const label = short ? shortSupportLevels[supportLevel] : supportLevels[supportLevel];

  return `<span class="${tagClass}">${label}</span>`;
};

const severity = (level) => {
  const tagClass = `tag tag--${level} spectrum-Body spectrum-Body--sizeXS`;

  return `<span class="${tagClass}">${titleCase(level)}</span>`;
};

const wptSources = (sources) => {
  const sourceLinks = sources.map((source) => {
    const sourceLabel = source.match(/(\/([\w|-]+)\.html)/);
    return `<a href="https://wpt.fyi/results${source}?label=master&label=stable&aligned">${sourceLabel[2]}</a>`;
  });
  return `<strong>WPT sources:</strong> ${sourceLinks.join(', ')}`;
};

const button = (content, href, btnSize, btnType) => {
  const type = btnType || 'secondary';
  const sizeClass = btnSize ? ` spectrum-Button--size${btnSize}` : '';
  const classes = `spectrum-Button spectrum-Button--fill spectrum-Button--${type}${sizeClass}`;
  const label = `<span class="spectrum-Button-label">${content}</span>`;

  if (href) {
    return `<a href="${href}" class="${classes}">${label}</a>`;
  } else {
    return `<button class="${classes}">${label}</button>`;
  }
};

const year = () => `${new Date().getFullYear()}`;

const severityStatus = (before, after) => (before === 'FAIL' && after === 'PASS' ? 'improved' : 'regressed');

export default {
  support,
  severity,
  wptSources,
  button,
  year,
  severityStatus,
};
