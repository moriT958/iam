import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist", "dist-ssr", "src/components/ui/**"] },
  ...tseslint.configs.recommended,
);
