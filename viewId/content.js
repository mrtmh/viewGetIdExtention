const seenIds = new Set();
const idCount = new Map(); // 重複回数の確認にも使用可

const idElements = Array.from(document.querySelectorAll('[id]'));

idElements.forEach((el) => {
  const id = el.id;
  const label = document.createElement('div');
  label.className = 'extension-id-label';
  label.innerText = id;

  const rect = el.getBoundingClientRect();
  label.style.top = `${window.scrollY + rect.top}px`;
  label.style.left = `${window.scrollX + rect.left}px`;

  // 色分け処理
  if (!idCount.has(id)) {
    idCount.set(id, 1);
    label.classList.add('first-id'); // 初出：赤色
  } else {
    idCount.set(id, idCount.get(id) + 1);
    label.classList.add('duplicate-id'); // 重複：緑色
  }

  // クリックでIDコピー
  label.addEventListener('click', (event) => {
    event.stopPropagation();
    navigator.clipboard.writeText(id).then(() => {
      label.innerText = '✅ Copied!';
      setTimeout(() => {
        label.innerText = id;
      }, 1000);
    }).catch((err) => {
      console.error('Copy failed', err);
    });
  });

  document.body.appendChild(label);
});

// 上部カウンター表示
const counter = document.createElement('div');
counter.className = 'extension-id-counter';
counter.innerText = `${idElements.length} elements with ID`;
document.body.appendChild(counter);
