import { render } from "preact";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cinzel/wght.css";
import "@fontsource-variable/playfair-display/wght.css";
import "./index.css";
import { App } from "./app.tsx";

render(<App />, document.getElementById("app")!);
