import { removeBackground } from '@imgly/background-removal';
import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="shell">
    <header class="topbar">
      <a class="brand" href="./" aria-label="Etsy Design Studio home">
        <span class="brand-mark">✳</span>
        <span class="brand-copy">
          <strong>STUDIO / 01</strong>
          <small>ETSY IMAGE PREP</small>
        </span>
      </a>
      <div class="top-meta">
        <span class="privacy-dot"></span>
        <span>Runs in your browser</span>
        <span class="top-divider"></span>
        <span class="version">FREE WORKSPACE</span>
      </div>
    </header>

    <main>
      <section class="intro">
        <div>
          <p class="eyebrow">YOUR DESIGN WORKBENCH</p>
          <h1>Make every pixel<br /><em>listing-ready.</em></h1>
          <p class="intro-copy">Remove backgrounds, prepare high-resolution PNGs, and size square JPG mockups — all in one place.</p>
        </div>
        <div class="intro-stamp">
          <span class="stamp-star">✳</span>
          <span>MADE FOR<br />DIGITAL SELLERS</span>
        </div>
      </section>

      <section class="workspace">
        <aside class="sidebar">
          <div class="section-heading">
            <span class="step">01</span>
            <div><p>START HERE</p><h2>Your image</h2></div>
          </div>

          <label class="dropzone" id="dropzone">
            <input id="fileInput" type="file" accept="image/png,image/jpeg,image/webp,image/avif" />
            <span class="upload-symbol">↑</span>
            <strong>Drop an image here</strong>
            <span class="drop-sub">or <u>browse files</u></span>
            <small>PNG · JPG · WEBP · AVIF</small>
          </label>

          <div class="file-card hidden" id="fileCard">
            <div class="file-thumb" id="fileThumb"></div>
            <div class="file-info">
              <strong id="fileName">image.png</strong>
              <span id="fileMeta">—</span>
            </div>
            <button class="icon-button" id="removeFile" type="button" aria-label="Remove image">×</button>
          </div>

          <div class="divider"></div>

          <div class="section-heading compact">
            <span class="step">02</span>
            <div><p>ONE-CLICK TOOL</p><h2>Clean the edges</h2></div>
          </div>
          <button class="remove-bg-btn" id="removeBg" type="button" disabled>
            <span>✦</span>
            <span><strong>Remove background</strong><small>Export a transparent PNG</small></span>
            <b>↗</b>
          </button>
          <div class="progress-wrap hidden" id="progressWrap">
            <div class="progress-line"><span id="progressBar"></span></div>
            <div class="progress-caption"><span id="progressText">Preparing model…</span><span id="progressValue">0%</span></div>
          </div>
          <p class="micro-note">First use downloads the image model (about 40 MB). Your image stays on your device.</p>

          <div class="divider"></div>

          <div class="section-heading compact">
            <span class="step">03</span>
            <div><p>READY TO EXPORT</p><h2>Choose a preset</h2></div>
          </div>
          <div class="preset-list">
            <button class="preset active" data-preset="design4k" type="button">
              <span class="preset-icon">▧</span>
              <span><strong>Etsy design</strong><small>4000 × 4000 · PNG</small></span>
              <span class="preset-check">✓</span>
            </button>
            <button class="preset" data-preset="design5k" type="button">
              <span class="preset-icon">▧</span>
              <span><strong>Large design</strong><small>5000 × 5000 · PNG</small></span>
              <span class="preset-check">✓</span>
            </button>
            <button class="preset" data-preset="mockup2k" type="button">
              <span class="preset-icon">▣</span>
              <span><strong>Square mockup</strong><small>2000 × 2000 · JPG</small></span>
              <span class="preset-check">✓</span>
            </button>
            <button class="preset" data-preset="custom" type="button">
              <span class="preset-icon">⌗</span>
              <span><strong>Custom size</strong><small>Set your own dimensions</small></span>
              <span class="preset-check">✓</span>
            </button>
          </div>
        </aside>

        <section class="editor">
          <div class="editor-top">
            <div>
              <p class="eyebrow">LIVE PREVIEW</p>
              <h2>Image workspace</h2>
            </div>
            <span class="canvas-label">SQUARE CANVAS</span>
          </div>

          <div class="previews">
            <div class="preview-card">
              <div class="preview-head"><span>ORIGINAL</span><span class="preview-state">INPUT</span></div>
              <div class="preview-stage checker" id="originalStage">
                <div class="empty-state"><span>＋</span><strong>Your image appears here</strong><small>Upload an artwork or mockup</small></div>
              </div>
            </div>
            <div class="preview-card">
              <div class="preview-head"><span>PROCESSED</span><span class="preview-state accent-state" id="processedState">WAITING</span></div>
              <div class="preview-stage checker" id="processedStage">
                <div class="empty-state"><span>✧</span><strong>Ready when you are</strong><small>Remove background to see the cutout</small></div>
              </div>
            </div>
          </div>

          <div class="export-panel">
            <div class="export-title">
              <div><p class="eyebrow">EXPORT SETTINGS</p><h3>Fine-tune your file</h3></div>
              <span class="local-badge"><span></span> LOCAL PROCESSING</span>
            </div>

            <div class="settings-grid">
              <label class="field">
                <span>WIDTH (PX)</span>
                <input id="widthInput" type="number" min="1" max="8000" value="4000" />
              </label>
              <label class="field">
                <span>HEIGHT (PX)</span>
                <input id="heightInput" type="number" min="1" max="8000" value="4000" />
              </label>
              <label class="field">
                <span>FILE FORMAT</span>
                <select id="formatInput"><option value="png">PNG</option><option value="jpg">JPG</option></select>
              </label>
              <label class="field">
                <span>IMAGE FIT</span>
                <select id="fitInput"><option value="contain">Fit inside</option><option value="cover">Fill & crop</option></select>
              </label>
            </div>

            <div class="background-row">
              <div class="background-options">
                <span class="field-label">BACKGROUND</span>
                <div class="background-chips">
                  <button class="bg-choice selected" data-bg="transparent" type="button"><i class="checker-mini"></i>Transparent</button>
                  <button class="bg-choice" data-bg="#ffffff" type="button"><i class="swatch white"></i>White</button>
                  <button class="bg-choice" data-bg="#111511" type="button"><i class="swatch dark"></i>Dark</button>
                  <button class="bg-choice" data-bg="custom" type="button"><i class="swatch custom-swatch"></i>Custom</button>
                  <input id="customColor" type="color" value="#e7ddc9" aria-label="Custom background color" />
                </div>
              </div>
              <div class="quality-control">
                <span class="field-label">JPG QUALITY</span>
                <select id="qualityInput"><option value="0.92">High · 92%</option><option value="0.98">Maximum · 98%</option><option value="0.82">Smaller · 82%</option></select>
              </div>
            </div>

            <div class="export-footer">
              <p id="exportNote">PNG keeps transparency. Resizing enlarges the canvas; it does not invent new image detail.</p>
              <button class="download-btn" id="downloadBtn" type="button" disabled><span>↓</span> Download image</button>
            </div>
          </div>

          <div class="notice" id="notice" role="status">Upload a design to begin. Nothing is sent to a server.</div>
        </section>
      </section>
    </main>

    <footer>
      <span>STUDIO / 01</span>
      <span>Built for independent makers · Your files stay yours</span>
    </footer>
  </div>
`;

const $ = (selector) => document.querySelector(selector);
const fileInput = $('#fileInput');
const dropzone = $('#dropzone');
const fileCard = $('#fileCard');
const fileName = $('#fileName');
const fileMeta = $('#fileMeta');
const fileThumb = $('#fileThumb');
const removeBgButton = $('#removeBg');
const downloadButton = $('#downloadBtn');
const originalStage = $('#originalStage');
const processedStage = $('#processedStage');
const progressWrap = $('#progressWrap');
const progressBar = $('#progressBar');
const progressText = $('#progressText');
const progressValue = $('#progressValue');

let originalFile = null;
let originalUrl = '';
let processedBlob = null;
let processedUrl = '';
let selectedBackground = 'transparent';
let activePreset = 'design4k';
let isProcessing = false;

const presets = {
  design4k: { width: 4000, height: 4000, format: 'png', background: 'transparent', fit: 'contain' },
  design5k: { width: 5000, height: 5000, format: 'png', background: 'transparent', fit: 'contain' },
  mockup2k: { width: 2000, height: 2000, format: 'jpg', background: '#ffffff', fit: 'cover' },
};

function showNotice(message, kind = 'normal') {
  const notice = $('#notice');
  notice.textContent = message;
  notice.className = `notice ${kind}`;
}

function setPreview(stage, url, emptyMarkup) {
  stage.innerHTML = '';
  if (!url) {
    stage.innerHTML = emptyMarkup;
    return;
  }
  const image = document.createElement('img');
  image.src = url;
  image.alt = 'Image preview';
  image.className = 'preview-image';
  stage.append(image);
}

const originalEmpty = '<div class="empty-state"><span>＋</span><strong>Your image appears here</strong><small>Upload an artwork or mockup</small></div>';
const processedEmpty = '<div class="empty-state"><span>✧</span><strong>Ready when you are</strong><small>Remove background to see the cutout</small></div>';

function formatBytes(bytes) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function setFile(file) {
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showNotice('Please choose an image file (PNG, JPG, WEBP or AVIF).', 'error');
    return;
  }
  if (originalUrl) URL.revokeObjectURL(originalUrl);
  if (processedUrl) URL.revokeObjectURL(processedUrl);
  originalFile = file;
  originalUrl = URL.createObjectURL(file);
  processedBlob = null;
  processedUrl = '';
  fileName.textContent = file.name;
  fileMeta.textContent = `${formatBytes(file.size)} · ${file.type.replace('image/', '').toUpperCase()}`;
  fileThumb.style.backgroundImage = `url("${originalUrl}")`;
  fileCard.classList.remove('hidden');
  dropzone.classList.add('hidden');
  setPreview(originalStage, originalUrl, originalEmpty);
  setPreview(processedStage, '', processedEmpty);
  $('#processedState').textContent = 'WAITING';
  removeBgButton.disabled = false;
  downloadButton.disabled = false;
  showNotice('Image ready. Remove the background or export it at your chosen size.', 'success');
}

fileInput.addEventListener('change', (event) => setFile(event.target.files?.[0]));
dropzone.addEventListener('dragover', (event) => {
  event.preventDefault();
  dropzone.classList.add('dragging');
});
dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragging'));
dropzone.addEventListener('drop', (event) => {
  event.preventDefault();
  dropzone.classList.remove('dragging');
  setFile(event.dataTransfer.files?.[0]);
});

$('#removeFile').addEventListener('click', () => {
  if (isProcessing) return;
  if (originalUrl) URL.revokeObjectURL(originalUrl);
  if (processedUrl) URL.revokeObjectURL(processedUrl);
  originalFile = null;
  originalUrl = '';
  processedBlob = null;
  processedUrl = '';
  fileInput.value = '';
  fileCard.classList.add('hidden');
  dropzone.classList.remove('hidden');
  setPreview(originalStage, '', originalEmpty);
  setPreview(processedStage, '', processedEmpty);
  $('#processedState').textContent = 'WAITING';
  removeBgButton.disabled = true;
  downloadButton.disabled = true;
  showNotice('Upload a design to begin. Nothing is sent to a server.');
});

removeBgButton.addEventListener('click', async () => {
  if (!originalFile || isProcessing) return;
  isProcessing = true;
  removeBgButton.disabled = true;
  progressWrap.classList.remove('hidden');
  progressBar.style.width = '0%';
  progressValue.textContent = '0%';
  progressText.textContent = 'Loading background model…';
  showNotice('Background removal is running in your browser. The first run may take longer.', 'normal');

  try {
    const result = await removeBackground(originalFile, {
      model: 'isnet_quint8',
      output: { format: 'image/png' },
      progress: (key, current, total) => {
        const percent = total > 0 ? Math.max(0, Math.min(100, Math.round((current / total) * 100))) : 0;
        progressBar.style.width = `${percent}%`;
        progressValue.textContent = `${percent}%`;
        progressText.textContent = String(key).toLowerCase().includes('fetch') ? 'Downloading model…' : 'Removing background…';
      },
    });
    processedBlob = result;
    if (processedUrl) URL.revokeObjectURL(processedUrl);
    processedUrl = URL.createObjectURL(result);
    setPreview(processedStage, processedUrl, processedEmpty);
    $('#processedState').textContent = 'BACKGROUND REMOVED';
    showNotice('Background removed. Export as PNG to keep the transparent background.', 'success');
  } catch (error) {
    console.error(error);
    showNotice(error instanceof Error ? `Could not remove background: ${error.message}` : 'Background removal failed. Try a smaller image or another browser.', 'error');
  } finally {
    isProcessing = false;
    removeBgButton.disabled = !originalFile;
    progressWrap.classList.add('hidden');
  }
});

function applyPreset(name) {
  activePreset = name;
  document.querySelectorAll('.preset').forEach((button) => {
    button.classList.toggle('active', button.dataset.preset === name);
  });
  if (name === 'custom') return;
  const preset = presets[name];
  $('#widthInput').value = preset.width;
  $('#heightInput').value = preset.height;
  $('#formatInput').value = preset.format;
  $('#fitInput').value = preset.fit;
  selectBackground(preset.background);
  updateExportNote();
}

document.querySelectorAll('.preset').forEach((button) => {
  button.addEventListener('click', () => applyPreset(button.dataset.preset));
});

function selectBackground(value) {
  selectedBackground = value;
  document.querySelectorAll('.bg-choice').forEach((button) => {
    button.classList.toggle('selected', button.dataset.bg === value);
  });
  $('#customColor').classList.toggle('visible', value === 'custom');
}
document.querySelectorAll('.bg-choice').forEach((button) => {
  button.addEventListener('click', () => selectBackground(button.dataset.bg));
});

function updateExportNote() {
  const format = $('#formatInput').value;
  $('#exportNote').textContent = format === 'png'
    ? 'PNG can preserve transparency. Resizing changes pixel dimensions; it does not invent new image detail.'
    : 'JPG does not support transparency. Transparent backgrounds are exported as white.';
}
$('#formatInput').addEventListener('change', updateExportNote);

['widthInput', 'heightInput', 'fitInput', 'qualityInput'].forEach((id) => {
  $('#' + id).addEventListener('change', () => {
    document.querySelectorAll('.preset').forEach((button) => button.classList.remove('active'));
    activePreset = 'custom';
    document.querySelector('[data-preset="custom"]').classList.add('active');
  });
});

async function makeExportBlob() {
  const source = processedBlob || originalFile;
  if (!source) throw new Error('Upload an image first.');
  const width = Number($('#widthInput').value);
  const height = Number($('#heightInput').value);
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > 8000 || height > 8000) {
    throw new Error('Width and height must be between 1 and 8000 pixels.');
  }
  if (width * height > 40000000) {
    throw new Error('That canvas is too large for a browser export. Try a smaller size.');
  }

  const imageBitmap = await createImageBitmap(source);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) throw new Error('Your browser could not create an image canvas.');

  const format = $('#formatInput').value;
  const background = selectedBackground === 'custom' ? $('#customColor').value : selectedBackground;
  if (format === 'jpg' || background !== 'transparent') {
    context.fillStyle = background === 'transparent' ? '#ffffff' : background;
    context.fillRect(0, 0, width, height);
  }

  const fit = $('#fitInput').value;
  const scale = fit === 'cover'
    ? Math.max(width / imageBitmap.width, height / imageBitmap.height)
    : Math.min(width / imageBitmap.width, height / imageBitmap.height);
  const drawWidth = imageBitmap.width * scale;
  const drawHeight = imageBitmap.height * scale;
  const x = (width - drawWidth) / 2;
  const y = (height - drawHeight) / 2;
  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(imageBitmap, x, y, drawWidth, drawHeight);
  imageBitmap.close();

  const mimeType = format === 'jpg' ? 'image/jpeg' : 'image/png';
  const quality = Number($('#qualityInput').value);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      canvas.width = 0;
      canvas.height = 0;
      if (blob) resolve(blob);
      else reject(new Error('The browser could not export this image. Try a smaller size.'));
    }, mimeType, quality);
  });
}

downloadButton.addEventListener('click', async () => {
  if (!originalFile || isProcessing) return;
  downloadButton.disabled = true;
  downloadButton.textContent = 'Preparing file…';
  try {
    const blob = await makeExportBlob();
    const url = URL.createObjectURL(blob);
    const baseName = originalFile.name.replace(/\.[^.]+$/, '').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase() || 'etsy-design';
    const extension = $('#formatInput').value;
    const link = document.createElement('a');
    link.href = url;
    link.download = `${baseName}-${$('#widthInput').value}x${$('#heightInput').value}.${extension}`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    showNotice('Your export is ready and has been downloaded.', 'success');
  } catch (error) {
    showNotice(error instanceof Error ? error.message : 'Export failed. Try again.', 'error');
  } finally {
    downloadButton.disabled = !originalFile;
    downloadButton.innerHTML = '<span>↓</span> Download image';
  }
});

$('#customColor').addEventListener('input', () => {
  if (selectedBackground === 'custom') selectBackground('custom');
});

selectBackground('transparent');
updateExportNote();
