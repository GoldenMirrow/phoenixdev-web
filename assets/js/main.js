// ===== Config =====
const GITHUB_USER = 'GoldenMirrow';
const MAX_REPOS = 6;

// ===== Menú móvil =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle?.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// ===== Año footer =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Lenguajes (colores GitHub) =====
const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  HTML: '#e34c26', CSS: '#563d7c', Go: '#00ADD8', Rust: '#dea584',
  Java: '#b07219', 'C++': '#f34b7d', C: '#555555', Shell: '#89e051'
};

// ===== Cargar repos =====
async function loadRepos() {
  const grid = document.getElementById('reposGrid');
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`);
    if (!res.ok) throw new Error('Error al cargar');
    const repos = await res.json();

    // Filtrar forks y ordenar por estrellas
    const filtered = repos
      .filter(r => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, MAX_REPOS);

    // Stats
    document.getElementById('statRepos').textContent = repos.filter(r => !r.fork).length;
    document.getElementById('statStars').textContent =
      repos.reduce((acc, r) => acc + r.stargazers_count, 0);

    // Render
    grid.innerHTML = filtered.map(repo => {
      const color = LANG_COLORS[repo.language] || '#888';
      const desc = repo.description || 'Sin descripción.';
      return `
        <article class="card">
          <h3>${repo.name}</h3>
          <p>${desc}</p>
          <div class="card-meta">
            ${repo.language ? `<span><span class="lang-dot" style="background:${color}"></span>${repo.language}</span>` : ''}
            <span>⭐ ${repo.stargazers_count}</span>
            <span>⑂ ${repo.forks_count}</span>
          </div>
          <div class="card-actions">
            <a href="${repo.html_url}" target="_blank" rel="noopener" class="btn btn-sm btn-ghost">Ver código</a>
            ${repo.has_pages ? `<a href="https://${GITHUB_USER.toLowerCase()}.github.io/${repo.name}" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Demo</a>` : ''}
          </div>
        </article>
      `;
    }).join('');

  } catch (err) {
    grid.innerHTML = `<p style="color:var(--muted)">No se pudieron cargar los repos. Revisa la consola.</p>`;
    console.error(err);
  }
}

// ===== Apps fijas en hero =====
document.getElementById('statApps').textContent = document.querySelectorAll('.app-card').length;

loadRepos();