import { createCn } from "cn/config";

/*
 * Class-name merging (clsx + tailwind-merge behaviour) taught the project's
 * custom tokens from src/app/globals.css. Without this, custom font sizes
 * such as `text-h3` are read as text colours and silently dropped when a
 * colour class like `text-foreground` follows them, and custom spacing or
 * width tokens never override their defaults. Keep these lists in step with
 * the `--text-*`, `--spacing-*` and `--container-*` tokens in @theme.
 */
export const cn = createCn({
  extend: {
    theme: {
      spacing: ["page-padding", "gutter", "section", "section-compact"],
      container: ["page", "prose-width"],
    },
    classGroups: {
      "font-size": [
        { text: ["display", "h1", "h2", "h3", "h4", "body", "caption", "button"] },
      ],
    },
  },
});
