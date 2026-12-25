const ROOT_TITLE = "tiguila";

export function setPageTitle(pageTitle: string) {
  document.title = `${pageTitle} | ${ROOT_TITLE}`;
}