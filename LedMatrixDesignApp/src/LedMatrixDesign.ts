import { LitElement, css, html, svg, unsafeCSS } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import bootstrapStyles from 'bootstrap/dist/css/bootstrap.min.css?inline';

const FONT_5X7: Record<string, number[]> = {
  // Латиница A-Z
  A:[0x7E,0x09,0x09,0x09,0x7E], B:[0x7F,0x49,0x49,0x49,0x36], C:[0x3E,0x41,0x41,0x41,0x22],
  D:[0x7F,0x41,0x41,0x22,0x1C], E:[0x7F,0x49,0x49,0x49,0x41], F:[0x7F,0x09,0x09,0x09,0x01],
  G:[0x3E,0x41,0x49,0x49,0x7A], H:[0x7F,0x08,0x08,0x08,0x7F], I:[0x00,0x41,0x7F,0x41,0x00],
  J:[0x20,0x40,0x41,0x3F,0x01], K:[0x7F,0x08,0x14,0x22,0x41], L:[0x7F,0x40,0x40,0x40,0x40],
  M:[0x7F,0x02,0x0C,0x02,0x7F], N:[0x7F,0x04,0x08,0x10,0x7F], O:[0x3E,0x41,0x41,0x41,0x3E],
  P:[0x7F,0x09,0x09,0x09,0x06], Q:[0x3E,0x41,0x51,0x21,0x5E], R:[0x7F,0x09,0x19,0x29,0x46],
  S:[0x46,0x49,0x49,0x49,0x31], T:[0x01,0x01,0x7F,0x01,0x01], U:[0x3F,0x40,0x40,0x40,0x3F],
  V:[0x1F,0x20,0x40,0x20,0x1F], W:[0x3F,0x40,0x38,0x40,0x3F], X:[0x63,0x14,0x08,0x14,0x63],
  Y:[0x07,0x08,0x70,0x08,0x07], Z:[0x61,0x51,0x49,0x45,0x43],
  // Латиница a-z
  a:[0x20,0x54,0x54,0x54,0x78], b:[0x7F,0x48,0x44,0x44,0x38], c:[0x38,0x44,0x44,0x44,0x20],
  d:[0x38,0x44,0x44,0x48,0x7F], e:[0x38,0x54,0x54,0x54,0x18], f:[0x08,0x7E,0x09,0x01,0x02],
  g:[0x0C,0x52,0x52,0x52,0x3E], h:[0x7F,0x08,0x04,0x04,0x78], i:[0x00,0x44,0x7D,0x40,0x00],
  j:[0x20,0x40,0x44,0x3D,0x00], k:[0x7F,0x10,0x28,0x44,0x00], l:[0x00,0x41,0x7F,0x40,0x00],
  m:[0x7C,0x04,0x18,0x04,0x78], n:[0x7C,0x08,0x04,0x04,0x78], o:[0x38,0x44,0x44,0x44,0x38],
  p:[0x7C,0x14,0x14,0x14,0x08], q:[0x08,0x14,0x14,0x18,0x7C], r:[0x7C,0x08,0x04,0x04,0x08],
  s:[0x48,0x54,0x54,0x54,0x20], t:[0x04,0x3F,0x44,0x40,0x20], u:[0x3C,0x40,0x40,0x20,0x7C],
  v:[0x1C,0x20,0x40,0x20,0x1C], w:[0x3C,0x40,0x30,0x40,0x3C], x:[0x44,0x28,0x10,0x28,0x44],
  y:[0x0C,0x50,0x50,0x50,0x3C], z:[0x44,0x64,0x54,0x4C,0x44],
  // Кириллица А-Я
  А:[0x7E,0x09,0x09,0x09,0x7E], Б:[0x7F,0x49,0x49,0x49,0x31], В:[0x7F,0x49,0x49,0x49,0x36],
  Г:[0x7F,0x01,0x01,0x01,0x03], Д:[0x60,0x3E,0x21,0x3F,0x60], Е:[0x7F,0x49,0x49,0x49,0x41],
  Ё:[0x7E,0x4A,0x4B,0x4A,0x42], Ж:[0x63,0x14,0x7F,0x14,0x63], З:[0x22,0x41,0x49,0x49,0x36],
  И:[0x7F,0x10,0x08,0x04,0x7F], Й:[0x7E,0x10,0x09,0x04,0x7E], К:[0x7F,0x08,0x14,0x22,0x41],
  Л:[0x40,0x3E,0x01,0x01,0x7F], М:[0x7F,0x02,0x0C,0x02,0x7F], Н:[0x7F,0x08,0x08,0x08,0x7F],
  О:[0x3E,0x41,0x41,0x41,0x3E], П:[0x7F,0x01,0x01,0x01,0x7F], Р:[0x7F,0x09,0x09,0x09,0x06],
  С:[0x3E,0x41,0x41,0x41,0x22], Т:[0x01,0x01,0x7F,0x01,0x01], У:[0x27,0x48,0x48,0x48,0x3F],
  Ф:[0x1C,0x22,0x7F,0x22,0x1C], Х:[0x63,0x14,0x08,0x14,0x63], Ц:[0x3F,0x20,0x20,0x3F,0x60],
  Ч:[0x07,0x08,0x08,0x08,0x7F], Ш:[0x7F,0x40,0x7F,0x40,0x7F], Щ:[0x3F,0x20,0x3F,0x20,0x7F],
  Ъ:[0x01,0x7F,0x48,0x48,0x30], Ы:[0x7F,0x48,0x30,0x00,0x7F], Ь:[0x7F,0x48,0x48,0x48,0x30],
  Э:[0x22,0x41,0x49,0x49,0x3E], Ю:[0x7F,0x08,0x3E,0x41,0x3E], Я:[0x46,0x29,0x19,0x09,0x7F],
  // Кириллица а-я
  а:[0x20,0x54,0x54,0x54,0x78], б:[0x3C,0x4A,0x4A,0x49,0x31], в:[0x7C,0x54,0x54,0x54,0x28],
  г:[0x7C,0x04,0x04,0x04,0x0C], д:[0x60,0x38,0x24,0x3C,0x60], е:[0x38,0x54,0x54,0x54,0x18],
  ё:[0x38,0x55,0x54,0x55,0x18], ж:[0x44,0x28,0x7C,0x28,0x44], з:[0x28,0x44,0x54,0x54,0x28],
  и:[0x7C,0x20,0x10,0x08,0x7C], й:[0x7C,0x21,0x12,0x09,0x7C], к:[0x7C,0x10,0x28,0x44,0x00],
  л:[0x40,0x38,0x04,0x04,0x7C], м:[0x7C,0x08,0x10,0x08,0x7C], н:[0x7C,0x10,0x10,0x10,0x7C],
  о:[0x38,0x44,0x44,0x44,0x38], п:[0x7C,0x04,0x04,0x04,0x7C], р:[0x7C,0x14,0x14,0x14,0x08],
  с:[0x38,0x44,0x44,0x44,0x20], т:[0x04,0x04,0x7C,0x04,0x04], у:[0x0C,0x50,0x50,0x50,0x3C],
  ф:[0x18,0x24,0x7E,0x24,0x18], х:[0x44,0x28,0x10,0x28,0x44], ц:[0x3C,0x20,0x20,0x3C,0x60],
  ч:[0x0C,0x10,0x10,0x10,0x7C], ш:[0x7C,0x40,0x7C,0x40,0x7C], щ:[0x3C,0x20,0x3C,0x20,0x7C],
  ъ:[0x04,0x7C,0x50,0x50,0x20], ы:[0x7C,0x50,0x20,0x00,0x7C], ь:[0x7C,0x50,0x50,0x50,0x20],
  э:[0x28,0x44,0x54,0x54,0x38], ю:[0x7C,0x10,0x38,0x44,0x38], я:[0x48,0x54,0x34,0x14,0x7C]
};



const OFF = '#2b3035';
type Corner = 'TOP_LEFT' | 'TOP_RIGHT' | 'BOTTOM_LEFT' | 'BOTTOM_RIGHT';
type Dir = 'HORIZONTAL' | 'VERTICAL';
type Wiring = 'SERPENTINE' | 'PROGRESSIVE';

@customElement('led-matrix-design')
export class LedMatrixDesign extends LitElement {
  static styles = [
    css`${unsafeCSS(bootstrapStyles)}`,
    css`
      .matrix-board { background: #111417; touch-action: none; }
      rect.pixel { cursor: crosshair; }
      rect.pixel:hover { stroke: rgba(255,255,255,.55); stroke-width: .06; }
      rect.first-pixel { stroke: #20c997; stroke-width: .09; }
    `
  ];

  @state() private matrixSize = 16;
  @state() private selectedColor = '#0d6efd';
  @state() private tool: 'brush' | 'eraser' = 'brush';
  @state() private grid: string[][] = [];
  @state() private exportedCode = '';
  @state() private corner: Corner = 'TOP_RIGHT';
  @state() private scanDir: Dir = 'HORIZONTAL';
  @state() private wiring: Wiring = 'SERPENTINE';
  private drawing = false;

  connectedCallback() {
    super.connectedCallback();
    this.initGrid(this.matrixSize);
  }

    private applyChar(ch: string) {
    const glyph = FONT_5X7[ch];
    if (!glyph || this.matrixSize < 8) return;

    this.initGrid(this.matrixSize);
    const offX = Math.floor((this.matrixSize - 5) / 2);
    const offY = Math.floor((this.matrixSize - 7) / 2);
    const next = this.grid.map(r => [...r]);

    for (let col = 0; col < 5; col++) {
      const colBits = glyph[col];
      for (let row = 0; row < 7; row++) {
        if ((colBits >> row) & 1) {
          next[row + offY][col + offX] = this.selectedColor;
        }
      }
    }
    this.grid = next;
  }


  private initGrid(size: number) {
    this.matrixSize = size;
    this.grid = Array.from({ length: size }, () => Array(size).fill(OFF));
  }

  private paint(r: number, c: number) {
    const color = this.tool === 'brush' ? this.selectedColor : OFF;
    if (this.grid[r][c] === color) return;
    this.grid = this.grid.map((row, ri) => ri === r ? row.map((v, ci) => ci === c ? color : v) : row);
  }

   private applyPreset(type: string) {
    this.initGrid(this.matrixSize);
    if (this.matrixSize < 8) return;

    const presets: Record<string, { color: string; map: string[] }> = {
      happy: {
        color: '#ffc107',
        map: ['00111100','01000010','10100101','10000001','10100101','10011001','01000010','00111100']
      },
      neutral: {
        color: '#ffc107',
        map: ['00111100','01000010','10100101','10000001','10111101','10000001','01000010','00111100']
      },
      sad: {
        color: '#ffc107',
        map: ['00111100','01000010','10100101','10000001','10011001','10100101','01000010','00111100']
      },
      '0': { color: this.selectedColor, map: ['01110','10001','10011','10101','11001','10001','01110'] },
      '1': { color: this.selectedColor, map: ['00100','01100','00100','00100','00100','00100','01110'] },
      '2': { color: this.selectedColor, map: ['01110','10001','00001','00110','01000','10000','11111'] },
      '3': { color: this.selectedColor, map: ['11110','00001','00001','01110','00001','00001','11110'] },
      '4': { color: this.selectedColor, map: ['00010','00110','01010','10010','11111','00010','00010'] },
      '5': { color: this.selectedColor, map: ['11111','10000','11110','00001','00001','10001','01110'] },
      '6': { color: this.selectedColor, map: ['00110','01000','10000','11110','10001','10001','01110'] },
      '7': { color: this.selectedColor, map: ['11111','00001','00010','00100','01000','01000','01000'] },
      '8': { color: this.selectedColor, map: ['01110','10001','10001','01110','10001','10001','01110'] },
      '9': { color: this.selectedColor, map: ['01110','10001','10001','01111','00001','00010','01100'] }
    };

    const item = presets[type];
    if (!item) return;

    const h = item.map.length;
    const w = item.map[0].length;
    const offY = Math.floor((this.matrixSize - h) / 2);
    const offX = Math.floor((this.matrixSize - w) / 2);
    const next = this.grid.map(r => [...r]);

    item.map.forEach((row, r) => [...row].forEach((ch, c) => {
      if (ch === '1' && next[r + offY]?.[c + offX] !== undefined) {
        next[r + offY][c + offX] = item.color;
      }
    }));

    this.grid = next;
  }


  private getLinearPixels(): string[] {
    const s = this.matrixSize, out: string[] = [];
    const rng = (fwd: boolean) => Array.from({ length: s }, (_, i) => fwd ? i : s - 1 - i);

    if (this.scanDir === 'HORIZONTAL') {
      rng(this.corner.includes('TOP')).forEach((y, step) => {
        const base = this.corner.includes('LEFT');
        const fwd = this.wiring === 'SERPENTINE' && step % 2 === 1 ? !base : base;
        rng(fwd).forEach(x => out.push(this.grid[y][x]));
      });
    } else {
      rng(this.corner.includes('LEFT')).forEach((x, step) => {
        const base = this.corner.includes('TOP');
        const fwd = this.wiring === 'SERPENTINE' && step % 2 === 1 ? !base : base;
        rng(fwd).forEach(y => out.push(this.grid[y][x]));
      });
    }
    return out;
  }

  private exportToCArray() {
    const hex = this.getLinearPixels().map(c => c === OFF ? '0x000000' : '0x' + c.slice(1).toUpperCase());
    const lines: string[] = [];
    for (let i = 0; i < hex.length; i += this.matrixSize) {
      lines.push('  ' + hex.slice(i, i + this.matrixSize).join(', '));
    }
    this.exportedCode =
      '// ' + this.matrixSize + 'x' + this.matrixSize + ' | ' + this.corner + ' | ' + this.scanDir + ' | ' + this.wiring + '\n' +
      'const uint32_t frame[' + hex.length + '] PROGMEM = {\n' + lines.join(',\n') + '\n};';
  }

  private isFirst(r: number, c: number) {
    const l = this.matrixSize - 1;
    return (this.corner === 'TOP_LEFT' && r === 0 && c === 0) ||
           (this.corner === 'TOP_RIGHT' && r === 0 && c === l) ||
           (this.corner === 'BOTTOM_LEFT' && r === l && c === 0) ||
           (this.corner === 'BOTTOM_RIGHT' && r === l && c === l);
  }
  private renderFooter() {
    if (!this.exportedCode) return '';
    return html`
      <footer class="bg-dark text-light p-3 border-top" style="max-height: 220px;">
        <div class="d-flex justify-content-between align-items-center mb-2">
          <span class="small text-secondary">Массив PROGMEM:</span>
          <div class="d-flex gap-2">
            <button class="btn btn-outline-light btn-sm py-0"
                    @click=${() => navigator.clipboard.writeText(this.exportedCode)}>Копировать</button>
            <button class="btn btn-outline-secondary btn-sm py-0"
                    @click=${() => (this.exportedCode = '')}>✕</button>
          </div>
        </div>
        <pre class="mb-0 small overflow-auto" style="max-height: 150px;"><code>${this.exportedCode}</code></pre>
      </footer>
    `;
  }

  render() {
    return html`
      <div class="container-fluid vh-100 d-flex flex-column p-0 user-select-none"
           @mouseup=${() => (this.drawing = false)} @mouseleave=${() => (this.drawing = false)}>
        <div class="row g-0 flex-grow-1 overflow-hidden">
          <aside class="col-12 col-md-3 col-xl-2 bg-light border-end p-3 overflow-auto d-flex flex-column gap-3">
            <div>
              <h6 class="text-uppercase text-muted small fw-bold mb-2">Инструменты</h6>
              <div class="btn-group w-100">
                <button class="btn btn-sm ${this.tool === 'brush' ? 'btn-primary' : 'btn-outline-primary'}"
                        @click=${() => (this.tool = 'brush')}>Кисть</button>
                <button class="btn btn-sm ${this.tool === 'eraser' ? 'btn-primary' : 'btn-outline-primary'}"
                        @click=${() => (this.tool = 'eraser')}>Ластик</button>
              </div>
            </div>

            <div>
              <h6 class="text-uppercase text-muted small fw-bold mb-2">Разводка</h6>
              <div class="d-flex flex-column gap-2">
                <select class="form-select form-select-sm" .value=${this.corner}
                        @change=${(e: Event) => (this.corner = (e.target as HTMLSelectElement).value as Corner)}>
                  <option value="TOP_RIGHT">Старт: Сверху справа</option>
                  <option value="TOP_LEFT">Старт: Сверху слева</option>
                  <option value="BOTTOM_RIGHT">Старт: Снизу справа</option>
                  <option value="BOTTOM_LEFT">Старт: Снизу слева</option>
                </select>
                <select class="form-select form-select-sm" .value=${this.scanDir}
                        @change=${(e: Event) => (this.scanDir = (e.target as HTMLSelectElement).value as Dir)}>
                  <option value="HORIZONTAL">Ход: По строкам</option>
                  <option value="VERTICAL">Ход: По столбцам</option>
                </select>
                <select class="form-select form-select-sm" .value=${this.wiring}
                        @change=${(e: Event) => (this.wiring = (e.target as HTMLSelectElement).value as Wiring)}>
                  <option value="SERPENTINE">Тип: Змейка</option>
                  <option value="PROGRESSIVE">Тип: Построчно</option>
                </select>
              </div>
            </div>

            <div>
              <h6 class="text-uppercase text-muted small fw-bold mb-2">Действия</h6>
              <div class="d-grid gap-2">
                <button class="btn btn-outline-secondary btn-sm"
                        @click=${() => (this.grid = Array.from({ length: this.matrixSize }, () => Array(this.matrixSize).fill(this.selectedColor)))}>
                  Залить цветом
                </button>
                <button class="btn btn-outline-danger btn-sm" @click=${() => this.initGrid(this.matrixSize)}>Очистить</button>
              </div>
            </div>

            <div>
              <h6 class="text-uppercase text-muted small fw-bold mb-2">Примеры:</h6>
              <div class="d-grid gap-1">
                <button class="btn btn-outline-dark btn-sm" @click=${() => this.applyPreset('happy')}>😃 Веселый</button>
                <button class="btn btn-outline-dark btn-sm" @click=${() => this.applyPreset('neutral')}>😐 Нормальный</button>
                <button class="btn btn-outline-dark btn-sm" @click=${() => this.applyPreset('sad')}>☹️ Грустный</button>
              </div>
            </div>

            <div>
              <div class="d-grid gap-1" style="grid-template-columns: repeat(5, 1fr);">
                ${['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].map(n => html`
                  <button class="btn btn-outline-secondary btn-sm px-0"
                          @click=${() => this.applyPreset(n)}>${n}</button>
                `)}
              </div>
            </div>

            <div>
              <div class="input-group input-group-sm mb-2">
                <input type="text" maxlength="1" class="form-control text-center fw-bold"
                       placeholder="Буква..."
                       @input=${(e: Event) => {
                         const val = (e.target as HTMLInputElement).value;
                         if (val) this.applyChar(val);
                       }}>
                <select class="form-select"
                        @change=${(e: Event) => {
                          const val = (e.target as HTMLSelectElement).value;
                          if (val) this.applyChar(val);
                        }}>
                  <option value="">Выбрать...</option>
                  <optgroup label="Кириллица А-Я">
                    ${[...'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'].map(c => html`<option value=${c}>${c}</option>`)}
                  </optgroup>
                  <optgroup label="Кириллица а-я">
                    ${[...'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'].map(c => html`<option value=${c}>${c}</option>`)}
                  </optgroup>
                  <optgroup label="Латиница A-Z">
                    ${[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(c => html`<option value=${c}>${c}</option>`)}
                  </optgroup>
                  <optgroup label="Латиница a-z">
                    ${[...'abcdefghijklmnopqrstuvwxyz'].map(c => html`<option value=${c}>${c}</option>`)}
                  </optgroup>
                </select>
              </div>
            </div>

          </aside>

          <main class="col-12 col-md-9 col-xl-10 d-flex flex-column h-100">
            <header class="bg-white border-bottom p-2 px-3 d-flex flex-wrap align-items-center gap-3">
              <div class="d-flex align-items-center gap-2">
                <label class="form-label mb-0 small">Цвет:</label>
                <input type="color" class="form-control form-control-color" .value=${this.selectedColor}
                       @input=${(e: Event) => { this.selectedColor = (e.target as HTMLInputElement).value; this.tool = 'brush'; }}>
              </div>
              <div class="d-flex align-items-center gap-2">
                <label class="form-label mb-0 small">Размер:</label>
                <select class="form-select form-select-sm w-auto"
                        @change=${(e: Event) => this.initGrid(Number((e.target as HTMLSelectElement).value))}>
                  <option value="8" ?selected=${this.matrixSize === 8}>8x8</option>
                  <option value="16" ?selected=${this.matrixSize === 16}>16x16</option>
                  <option value="32" ?selected=${this.matrixSize === 32}>32x32</option>
                </select>
              </div>
              <!-- <span class="badge text-bg-success">0-й светодиод</span> -->
              <button class="btn btn-primary btn-sm ms-auto" @click=${this.exportToCArray}>Экспорт в C-array</button>
            </header>

            <section class="flex-grow-1 d-flex justify-content-center align-items-center bg-body-tertiary overflow-auto p-4">
              <svg width="420" height="420" viewBox="0 0 ${this.matrixSize} ${this.matrixSize}" class="matrix-board border rounded shadow">
                ${this.grid.map((row, r) => row.map((color, c) => svg`
                  <rect class="pixel ${this.isFirst(r, c) ? 'first-pixel' : ''}"
                        x=${c + 0.08} y=${r + 0.08} width="0.84" height="0.84" rx="0.18" fill=${color}
                        @mousedown=${(e: MouseEvent) => { e.preventDefault(); this.drawing = true; this.paint(r, c); }}
                        @mouseenter=${() => { if (this.drawing) this.paint(r, c); }} />
                `))}
              </svg>
            </section>

            ${this.renderFooter()}
          </main>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'led-matrix-design': LedMatrixDesign;
  }
}
