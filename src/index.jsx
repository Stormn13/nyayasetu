import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/tailwind.css";
import "./styles/index.css";

const container = document.getElementById("root");
const root = createRoot(container);

// Inject external Rocket scripts only in production builds
if (process.env.NODE_ENV === 'production') {
	try {
		const script1 = document.createElement('script');
		script1.type = 'module';
		script1.src = 'https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fnyaysetu7768back.builtwithrocket.new&_be=https%3A%2F%2Fapplication.rocket.new&_v=0.1.9';
		document.head.appendChild(script1);

		const script2 = document.createElement('script');
		script2.type = 'module';
		script2.src = 'https://static.rocket.new/rocket-shot.js?v=0.0.1';
		document.head.appendChild(script2);
	} catch (e) {
		// ignore injection errors in unusual environments
		// (we don't want dev to crash if injection fails)
		// eslint-disable-next-line no-console
		console.warn('Failed to inject external Rocket scripts', e);
	}
}

root.render(<App />);
