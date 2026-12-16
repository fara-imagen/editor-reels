export let asset = (n: string) => n;
export const setAsset = (f: (n: string) => string) => { asset = f; };
export let isPreview = false;
export const setPreview = (v: boolean) => { isPreview = v; };
