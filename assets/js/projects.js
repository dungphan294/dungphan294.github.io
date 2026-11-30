'use strict';

/**
 * Lists public repositories under "Everything else".
 * Repositories already written up in the Selected work section are left out,
 * and nodes are built with textContent so API text is never treated as markup.
 */

const FEATURED = new Set([
  'pomoblock',
  'pomoblock-backend',
  'bom-ai-service',
  'drone-in-a-box-app',
  'ros2-sim-test',
  'dungphan294.github.io',
]);

const CATEGORY_BY_LANGUAGE = {
  JavaScript: 'web',
  TypeScript: 'web',
  HTML: 'web',
  CSS: 'web',
  Vue: 'web',
  Kotlin: 'mobile',
  Swift: 'mobile',
  Dart: 'mobile',
  Java: 'mobile',
  C: 'systems',
  'C++': 'systems',
  'C#': 'systems',
  Rust: 'systems',
  Go: 'systems',
  Assembly: 'systems',
  Makefile: 'systems',
  Dockerfile: 'systems',
  Python: 'data',
  'Jupyter Notebook': 'data',
  SQL: 'data',
  TSQL: 'data',
  PLpgSQL: 'data',
  MATLAB: 'data',
  R: 'data',
};

function statusRow(key, fallback) {
  const li = document.createElement('li');
  li.className = 'repo-status';
  li.dataset.i18n = key;
  li.textContent = globalThis.getTranslation ? globalThis.getTranslation(key) : fallback;
  return li;
}

function repoRow(repo) {
  const category = CATEGORY_BY_LANGUAGE[repo.language] || 'systems';

  const item = document.createElement('li');
  item.className = 'repo-item';
  item.dataset.repoItem = '';
  item.dataset.category = category;

  const link = document.createElement('a');
  link.className = 'repo-link';
  link.href = repo.html_url;
  link.target = '_blank';
  link.rel = 'noopener';

  const name = document.createElement('span');
  name.className = 'repo-name';
  name.textContent = repo.name;

  const desc = document.createElement('span');
  desc.className = 'repo-desc';
  desc.textContent = repo.description || '';

  const lang = document.createElement('span');
  lang.className = 'repo-lang';
  lang.textContent = repo.language || '';

  link.append(name, desc, lang);
  item.append(link);
  return item;
}

async function renderRepositories() {
  const list = document.getElementById('repo-list');
  if (!list) return;

  let repos;
  try {
    const response = await fetch(
      'https://api.github.com/users/dungphan294/repos?sort=pushed&direction=desc&per_page=40',
    );
    if (!response.ok) throw new Error(`GitHub API responded ${response.status}`);
    repos = await response.json();
  } catch (error) {
    console.error('Could not load repositories:', error);
    list.replaceChildren(
      statusRow('repos.error', 'GitHub is not responding. The repositories are at github.com/dungphan294.'),
    );
    return;
  }

  const rows = repos
    .filter(
      (repo) =>
        !repo.fork
        && !repo.archived
        && !FEATURED.has(repo.name)
        // A repo with neither a description nor a detected language is a
        // placeholder; listing it says nothing about the work.
        && (repo.description || repo.language),
    )
    .map(repoRow);

  if (rows.length === 0) {
    list.replaceChildren(statusRow('repos.empty', 'Nothing here in that category.'));
    return;
  }

  list.replaceChildren(...rows);

  const active = document.querySelector('[data-filter].active');
  globalThis.applyRepoFilter?.(active ? active.dataset.filter : 'all');
  globalThis.reapplyCurrentLang?.();
}

document.addEventListener('DOMContentLoaded', renderRepositories);
