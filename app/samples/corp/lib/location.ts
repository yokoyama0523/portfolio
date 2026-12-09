const trimSlash = (path: string) => path.replace(/\/+$/, "");

export const isWithin = (pathname: string, section: string) => {
  const here = trimSlash(pathname);
  const base = trimSlash(section);
  return here === base || here.startsWith(`${base}/`);
};
