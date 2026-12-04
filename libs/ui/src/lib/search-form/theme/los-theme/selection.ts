const isLosThemeDescendant = (key: string, ancestor: string): boolean => key.startsWith(`${ancestor}/`);

export const minimizeLosThemeSelection = (keys: string[]): string[] =>
  keys.filter((key) => !keys.some((other) => other !== key && isLosThemeDescendant(key, other)));

export const hasSelectedLosThemeDescendant = (key: string, selected: string[]): boolean =>
  selected.some((path) => isLosThemeDescendant(path, key));

export const computeNextLosThemeSelection = (currentSelected: string[], key: string, checked: boolean): string[] => {
  if (!checked) {
    return currentSelected.filter((path) => path !== key);
  }

  const withoutDescendants = currentSelected.filter((path) => !isLosThemeDescendant(path, key));
  return withoutDescendants.includes(key) ? withoutDescendants : [...withoutDescendants, key];
};
