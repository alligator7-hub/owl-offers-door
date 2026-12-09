import { register, registerHooks } from "node:module";

const relativeSpecifier = /^\.{1,2}\//;
const hasExtension = /\.[a-zA-Z0-9]+$/;

const hooks = {
  resolve(specifier, context, nextResolve) {
    if (relativeSpecifier.test(specifier) && !hasExtension.test(specifier)) {
      return nextResolve(`${specifier}.ts`, context);
    }
    return nextResolve(specifier, context);
  },
};

if (typeof registerHooks === "function") {
  registerHooks(hooks);
} else {
  register("./ts-extension-loader.mjs", import.meta.url);
}
