async function loadPosts() {
  const res = await fetch('js/posts.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('Não foi possível carregar posts.json');
  const data = await res.json();
  return data.sort((a, b) => new Date(b.date) - new Date(a.date));
}

function formatDateISOToPt(iso) {
  try {
    return new Date(iso + 'T00:00:00').toLocaleDateString('pt-BR', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
  } catch { return iso; }
}

function makePostPreviewHTML(post) {
  const date = formatDateISOToPt(post.date);
  const subtitleHTML = post.subtitle ? `<h3 class="post-subtitle">${post.subtitle}</h3>` : '';
  return `
    <div class="post-preview">
      <a href="${post.url}">
        <h2 class="post-title">${post.title}</h2>
        ${subtitleHTML}
      </a>
      <p class="post-meta">
        Publicado por <a href="#!">${post.author || 'Escola'}</a> em ${date}
      </p>
    </div>
    <hr class="my-4"/>
  `;
}

async function renderIndex() {
  const wrapper = document.getElementById('post-list');
  if (!wrapper) return;
  try {
    const posts = await loadPosts();
    const latest = posts.slice(0, 5);
    wrapper.innerHTML = latest.map(makePostPreviewHTML).join('') +
      `<div class="d-flex justify-content-end mb-4">
        <a class="btn btn-primary text-uppercase" href="post.html">Posts anteriores →</a>
      </div>`;
  } catch (e) {
    wrapper.innerHTML = `<p>Erro ao carregar as notícias.</p>`;
    console.error(e);
  }
}

async function renderArchive() {
  const wrapper = document.getElementById('archive-list');
  if (!wrapper) return;

  try {
    const posts = await loadPosts();
    const html = posts.map(makePostPreviewHTML).join('') +
      `<div class="d-flex justify-content-end mb-4">
         <a class="btn btn-outline-secondary text-uppercase" href="index.html">← Voltar</a>
       </div>`;
    wrapper.innerHTML = html;
  } catch (e) {
    console.error(e);
    wrapper.innerHTML = `<p>Erro ao carregar as notícias.</p>`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  renderIndex();
  renderArchive();
});
