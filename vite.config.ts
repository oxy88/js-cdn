import react from "@vitejs/plugin-react";
import { globSync } from "glob";
import { extname, relative, resolve } from "node:path";
import { defineConfig } from "vite";

const files = globSync("src/components/**/*.{ts,tsx}");

const entries = Object.fromEntries(
	files.map((file) => {
		const name = relative(
			"src/components",
			file.slice(0, -extname(file).length),
		);

		return [name, resolve(__dirname, file)];
	}),
);

// https://vite.dev/config/
export default defineConfig({
	plugins: [react()],
	build: {
		lib: {
			entry: entries,
			formats: ["es"],
		},
		rollupOptions: {
			external: ["react", "react/jsx-runtime"],
			output: {
				entryFileNames: "[name].js",
				dir: "dist",
				globals: {
					react: "React",
					"react/jsx-runtime": "ReactJSXRuntime",
				},
			},
		},
	},
});
