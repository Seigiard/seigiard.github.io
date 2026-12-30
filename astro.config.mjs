import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
    site: "https://seigiard.com",
    compressHTML: false,
    markdown: { processor: unified() },
});
