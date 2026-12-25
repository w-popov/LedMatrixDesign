import { LitElement, css, html, unsafeCSS } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import bootstrapStyles from 'bootstrap/dist/css/bootstrap.min.css?inline';

/**
 * 
 *
 */
@customElement('led-matrix-design')
export class LedMatrixDesign extends LitElement {

  static styles = css`${unsafeCSS(bootstrapStyles)}`;
  
  @property({ type: Number })
  count = 0

   connectedCallback() {
    super.connectedCallback(); 
  }

  disconnectedCallback() {
    super.disconnectedCallback();
  }

  firstUpdated() {
    
  }

  render() {
    return html`
     <div class="card text-center">
      <div class="card-header">
        Featured
      </div>
      <div class="card-body">
        <h5 class="card-title">Special title treatment</h5>
        <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
        <a href="#" class="btn btn-primary">Go somewhere</a>
      </div>
      <div class="card-footer text-body-secondary">
        2 days ago
      </div>
    </div>
    `
  }

}

declare global {
  interface HTMLElementTagNameMap {
    'led-matrix-design': LedMatrixDesign
  }
}

