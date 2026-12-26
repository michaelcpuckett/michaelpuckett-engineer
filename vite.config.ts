import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import {
  defineConfig,
  runnerImport,
  type Plugin,
  type ViteDevServer,
} from "vite";

type Renderer = typeof import("./src/renderStatic");

// NativeWind's web runtime imports React Native internally.
const webConfig = {
  resolve: {
    alias: [{ find: /^react-native$/, replacement: "react-native-web" }],
    noExternal: ["nativewind", "react-native-css"],
  },
};

function staticHtmlPlugin(): Plugin {
  let server: ViteDevServer | undefined;

  return {
    name: "static-html-generation",
    configureServer(viteServer) {
      server = viteServer;
    },
    async transformIndexHtml(html) {
      const entry = "/src/renderStatic.tsx";
      const renderer = server
        ? ((await server.ssrLoadModule(entry)) as Renderer)
        : (await runnerImport<Renderer>(entry, webConfig)).module;
      const { head, body } = renderer.renderStaticPage();

      return html
        .replace("<!--app-head-->", head)
        .replace("<!--app-body-->", body);
    },
  };
}

export default defineConfig({
  ...webConfig,
  publicDir: "dist",
  plugins: [react(), tailwindcss(), staticHtmlPlugin()],
  build: {
    copyPublicDir: false,
    emptyOutDir: false,
    outDir: "dist",
    rollupOptions: {
      output: {
        assetFileNames(assetInfo) {
          return assetInfo.name?.endsWith(".css")
            ? "styles.css"
            : "[name][extname]";
        },
      },
    },
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
  },
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
});
