const isOrgPathDescendant = (key: string, ancestor: string): boolean => key.startsWith(`${ancestor}/`);

export const minimizeOrgPathSelection = (keys: string[]): string[] =>
  keys.filter((key) => !keys.some((other) => other !== key && isOrgPathDescendant(key, other)));

export const hasSelectedOrgPathDescendant = (key: string, selected: string[]): boolean =>
  selected.some((path) => isOrgPathDescendant(path, key));

export const computeNextOrgPathSelection = (currentSelected: string[], key: string, checked: boolean): string[] => {
  if (!checked) {
    return currentSelected.filter((path) => path !== key);
  }

  const withoutDescendants = currentSelected.filter((path) => !isOrgPathDescendant(path, key));
  return withoutDescendants.includes(key) ? withoutDescendants : [...withoutDescendants, key];
};
