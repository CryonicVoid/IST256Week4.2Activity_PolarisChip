import { LitElement, html, css } from "lit";
import "@haxtheweb/meme-maker/meme-maker.js";
/**
 * Now it's your turn. Here's what we need to try and do:
 * 1. Get you HTML from your card working in here
 * 2. Get your CSS rescoped as needed to work here
 */

export class MyCard extends LitElement {

  
  static get tag() {
    return "my-card";
  }

  constructor() {
    super();
    this.title = "My card";
    this.image = `https://cdn2.steamgriddb.com/icon/403ea2e851b9ab04a996beab4a480a30.png`;
    this.description =
      "This is a Magic Circle which serves as an icon from the game Bayonetta.This is a Magic Circle which serves as an icon from the game Bayonetta.This is a Magic Circle which serves as an icon from the game Bayonetta.This is a Magic Circle which serves as an icon from the game Bayonetta.This is a Magic Circle which serves as an icon from the game Bayonetta.This is a Magic Circle which serves as an icon from the game Bayonetta.This is a Magic Circle which serves as an icon from the game Bayonetta.";
    this.backgroundColor ??=
      "linear-gradient(#4c7dff, 80%, #3b63c9, 95%, #2e4fa3)";
    this.upperCornerImage =
      "https://i.pinimg.com/originals/b8/65/ca/b865ca6dc3dae85d1d0d61e4a37a2925.gif";
    this.lowerCornerImage =
      "https://img.freepik.com/premium-photo/png-butterfly-border-transparent-background_53876-991635.jpg";
    this.frontgroundColor = "#243b7a";
    this.buttonLink = "psu.edu";
    this.buttonText = "Details";
    this.fontColor = "#ffffff";
    this.fancy = false;
  }

  static get styles() {
    return css`
      :host {
        display: inline-block;
        font-size: 16px;
        --font-color: #ffffff;
         vertical-align: top;
      }
      :host([fancy]) {
        background-color: pink;
        border: 2px solid fuchsia;
        box-shadow: 10px 5px 5px red;
      }
      * {
        -webkit-font-smoothing: antialiased;
        box-sizing: border-box;
      }
      /* a blue color as a generic focus style */
      button:focus-visible {
        outline: 2px solid #4a90e2 !important;
        outline: -webkit-focus-ring-color auto 5px !important;
      }
      a {
        text-decoration: none;
      }

      .card {
        width: 300px;
        height: 450px;
        margin: 25px;
      }

      .rectangle {
        position: relative;
        border: 2px solid rgba(0, 0, 0, 0.5);
        width: 300px;
        height: 85%;
        top: 15%;
        background-image: linear-gradient(#4c7dff, 80%, #3b63c9, 95%, #2e4fa3);
        border-radius: 15px 5px 15px 15px;
        box-shadow: -4px 4px 9px #1e3a5f;
      }
      .rectangle2 {
        position: relative;
        border: 2px solid rgba(0, 0, 0, 0.5);
        width: 300px;
        height: 85%;
        top: 15%;
        background-image: linear-gradient(#ff0000, 80%, #3b63c9, 95%, #2e4fa3);
        border-radius: 15px 5px 15px 15px;
        box-shadow: -4px 4px 9px #1e3a5f;
      }
      .upperCornerImage {
        pointer-events: none;
        position: relative;
        top: -45%;
        left: 45%;
        transform: scaleX(-1) rotate(15deg);
        background-size: cover;
        background-image: url(https://i.pinimg.com/originals/b8/65/ca/b865ca6dc3dae85d1d0d61e4a37a2925.gif);
        height: 225px;
      }

      @keyframes button_anim {
        0% {
          border: 2px black solid;
        }
        95% {
          border: 0px grey solid;
        }
        100% {
          border: none;
        }
      }

      @media (min-width: 800px) {
        .buttonbg {
          display: none;
        }
      }

      @media (max-width: 1500px) {
        .buttonbg {
          display: block;
        }
      }

      @media (min-width: 500px) {
        .box .rectangle {
          height: 85%;
        }

        .buttonbg {
          position: relative;
          left: 25%;
          top: -150%;
          width: 50%;
          height: 12.5%;
          background-color: #243b7a;
          border: none;
          border-radius: 17.5px;
          border-color: #243b7a;
          box-shadow: 0px 4px 4px #00000040;
          align-items: center;
          justify-content: center;
          font-family: "Gaegu", Helvetica, sans-serif;
          animation-name: button_anim;
          font-weight: 400;
          color: var(--font-color);
          font-size: 1.5em;
          text-align: center;
          letter-spacing: 0;
          line-height: normal;
          border: 2px solid rgba(0, 0, 0, 0.5);
        }
        .buttonbg:focus {
          border: 2px black solid;
        }
      }

      .textbox {
        padding: 5px;
        text-align: center;
        overflow-wrap: break-word;
        align-items: center;
        justify-content: center;
        font-family: "Gaegu", Helvetica, sans-serif;
        animation-name: button_anim;
        font-weight: 400;
        color: var(--font-color);
        font-size: 1.4075em;
        text-align: center;
        letter-spacing: 0;
        line-height: normal;
      }
      .textbox2 {
        text-align: center;
        overflow-wrap: break-word;
        align-items: center;
        justify-content: center;
        font-family: "Gaegu", Helvetica, sans-serif;
        animation-name: button_anim;
        font-weight: 400;
        color: var(--font-color);
         font-size: clamp(12px, 3.3vw, 32px);
        white-space: normal;
        letter-spacing: 0;
        line-height: normal;
      }
      .subrec {
        position: relative;
        background-color: #243b7a;
        box-shadow: 0px 4px 4px #00000040;
        border: 2px solid rgba(0, 0, 0, 0.5);
        top: -152.5%;
        left: 12.5%;
        width: 75%;
        height: 40%;
        border-radius: 17.5px;
        overflow-y: auto;

        scrollbar-width: thin;
      }
      .subrec::-webkit-scrollbar-thumb {
  background-color: transparent;
}
      .subrec::-webkit-scrollbar-track {
        background: transparent;
      }
      .subrec:hover::-webkit-scrollbar-thumb {
  background-color: rgba(255,255,255,0.3);
}
   

      .imag  {
        pointer-events: none;
        position: relative;
        background-image: url("https://cdn2.steamgriddb.com/icon/403ea2e851b9ab04a996beab4a480a30.png");
       
        top: -157.5%;
        left: 27.5%;
        border-radius: 65.5px;
        border: 2px solid rgba(0, 0, 0, 0.5);
        width: 45%;
        height: 35%;
        background-size: contain;
background-repeat: no-repeat;
background-position: center;

      }
      .lowerCornerImage {
        position: relative;
        mix-blend-mode: multiply;
        top: -40%;
        left: 0%;
        width: 100%;
        height: 80%;
        background-size: cover;
        background-image: url("https://img.freepik.com/premium-photo/png-butterfly-border-transparent-background_53876-991635.jpg");
      }
      .title {
        position: relative;
        left: 25%;
        top: -155.5%;
        width: 50%;
        height: 12.5%;
        border-radius: 15px;
        border: 2px solid black;
        background-color: #243b7a;
        box-shadow: 0px 4px 4px #00000040;
      }
      .para {
        position: relative;
        left: 12.5%;
        border-radius: 15px;
        width: 75%;
      }
    `;
  }
  // put this anywhere on the MyCard class; just above render() is probably good
  openChanged(e) {
    console.log(e);
    if (e.target.getAttribute("open") !== null) {
      this.fancy = true;
    } else {
      this.fancy = false;
    }
  }

  render() {
    return html`
      
        <div class="card"  style="--font-color: ${this.fontColor};">
          <div class="rectangle" style="background: ${this.backgroundColor}">
            <div
              class="upperCornerImage"
              style="background-image: url(${this.upperCornerImage})"
            ></div>

            <div
              class="lowerCornerImage"
              style="background-image: url(${this.lowerCornerImage})"
            ></div>

            <div
              class="imag"
            >
            <meme-maker
            image-url="${this.image}"
            top-text="${this.title}"
            >

            </meme-maker>
          </div>

            <div
              class="title textbox2"
              style="background: ${this.frontgroundColor}"
            >
              <slot>${this.title}</slot>
            </div>

            <div
              class="para textbox subrec"
              style="background: ${this.frontgroundColor}"
            >
              <details ?open="${this.fancy}" @toggle="${this.openChanged}">
                <summary>Description</summary>
                <div>
                  <slot>${this.description}</slot>
                </div>
              </details>
            </div>

            <button
              class="buttonbg"
              @click=${() => (window.location.href = this.buttonLink)}
              style="background: ${this.frontgroundColor}"
            >
              ${this.buttonText}
            </button>
          </div>
        </div>

    `;
  }

  static get properties() {
    return {
      fancy: { type: Boolean, reflect: true },
      image: { type: String }, // "url('psu.edu')"
      title: { type: String },
      description: { type: String },

      backgroundColor: { type: String }, // "lineargradient(gyats)"
      lowerCornerImage: { type: String }, // "url(img.png)"
      upperCornerImage: { type: String }, // "url(img.png)"
      frontgroundColor: { type: String }, // "#02983f"
      fontColor: { type: String },

      buttonLink: { type: String },
    };
  }
}

globalThis.customElements.define(MyCard.tag, MyCard);
