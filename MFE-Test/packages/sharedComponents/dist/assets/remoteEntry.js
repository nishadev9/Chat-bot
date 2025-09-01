const currentImports = {};
      const exportSet = new Set(['Module', '__esModule', 'default', '_export_sfc']);
      let moduleMap = {
"./AssayForm":()=>{
      dynamicLoadingCss(["style-C92_bz2w.css"], false, './AssayForm');
      return __federation_import('./__federation_expose_AssayForm-l0sNRNKZ.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},
"./AssayRegistrationProvider":()=>{
      dynamicLoadingCss(["style-C92_bz2w.css"], false, './AssayRegistrationProvider');
      return __federation_import('./__federation_expose_AssayRegistrationProvider-DH2B3FqI.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},
"./useAssayRegistration":()=>{
      dynamicLoadingCss(["style-C92_bz2w.css"], false, './useAssayRegistration');
      return __federation_import('./__federation_expose_UseAssayRegistration-Cguer_pG.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},
"./Input":()=>{
      dynamicLoadingCss(["style-C92_bz2w.css"], false, './Input');
      return __federation_import('./__federation_expose_Input-OtP-c3ef.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},
"./Select":()=>{
      dynamicLoadingCss(["style-C92_bz2w.css"], false, './Select');
      return __federation_import('./__federation_expose_Select-BwwvDCfX.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},
"./TextArea":()=>{
      dynamicLoadingCss(["style-C92_bz2w.css"], false, './TextArea');
      return __federation_import('./__federation_expose_TextArea-D0zljjxD.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},
"./Button":()=>{
      dynamicLoadingCss(["style-C92_bz2w.css"], false, './Button');
      return __federation_import('./__federation_expose_Button-D-agIIAq.js').then(module =>Object.keys(module).every(item => exportSet.has(item)) ? () => module.default : () => module)},};
    const seen = {};
    const dynamicLoadingCss = (cssFilePaths, dontAppendStylesToHead, exposeItemName) => {
      const metaUrl = import.meta.url;
      if (typeof metaUrl == 'undefined') {
        console.warn('The remote style takes effect only when the build.target option in the vite.config.ts file is higher than that of "es2020".');
        return
      }
      const curUrl = metaUrl.substring(0, metaUrl.lastIndexOf('remoteEntry.js'));

      cssFilePaths.forEach(cssFilePath => {
        const href = curUrl + cssFilePath;
        if (href in seen) return
        seen[href] = true;
        if (dontAppendStylesToHead) {
          const key = 'css__application1__' + exposeItemName;
          if (window[key] == null) window[key] = [];
          window[key].push(href);
        } else {
          const element = document.head.appendChild(document.createElement('link'));
          element.href = href;
          element.rel = 'stylesheet';
        }
      });
    };
    async function __federation_import(name) {
        currentImports[name] ??= import(name);
        return currentImports[name]
    }    const get =(module) => {
      if(!moduleMap[module]) throw new Error('Can not find remote module ' + module)
      return moduleMap[module]();
    };
    const init =(shareScope) => {
      globalThis.__federation_shared__= globalThis.__federation_shared__|| {};
      Object.entries(shareScope).forEach(([key, value]) => {
        const versionKey = Object.keys(value)[0];
        const versionValue = Object.values(value)[0];
        const scope = versionValue.scope || 'default';
        globalThis.__federation_shared__[scope] = globalThis.__federation_shared__[scope] || {};
        const shared= globalThis.__federation_shared__[scope];
        (shared[key] = shared[key]||{})[versionKey] = versionValue;
      });
    };

export { dynamicLoadingCss, get, init };
