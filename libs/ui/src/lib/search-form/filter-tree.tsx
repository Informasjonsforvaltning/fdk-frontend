"use client";

import { useState } from "react";
import { Button, Checkbox } from "@digdir/designsystemet-react";
import { ChevronDownIcon, ChevronUpIcon } from "@navikt/aksel-icons";

import { type TreeSearchState } from "./filter-search";
import { type AggregationKeyCount } from "./types";
import styles from "./search-form.module.scss";

export type FilterTreeProps = {
  aggregation: AggregationKeyCount[];
  selected: string[];
  maxDepth: number;
  getChildren: (aggregation: AggregationKeyCount[], parentKey: string, depth: number) => AggregationKeyCount[];
  getParent: (key: string) => string | undefined;
  getLabel: (key: string) => string;
  getCheckboxLabel: (key: string, count: number) => string;
  onToggle: (key: string, checked: boolean) => void;
  searchState?: TreeSearchState;
  expandLabel: string;
  collapseLabel: string;
};

type FilterTreeContext = FilterTreeProps & {
  isExpanded: (key: string) => boolean;
  toggleExpanded: (key: string) => void;
  isCoveredByAncestor: (key: string) => boolean;
};

const getAncestors = (key: string, getParent: (key: string) => string | undefined): string[] => {
  const ancestors: string[] = [];
  let parent = getParent(key);
  while (parent !== undefined) {
    ancestors.push(parent);
    parent = getParent(parent);
  }
  return ancestors;
};

const getVisibleChildren = (tree: FilterTreeContext, parentKey: string, depth: number): AggregationKeyCount[] => {
  if (depth > tree.maxDepth) return [];
  return tree
    .getChildren(tree.aggregation, parentKey, depth)
    .filter(({ key }) => !tree.searchState || tree.searchState.visible.has(key));
};

type FilterTreeLevelProps = {
  tree: FilterTreeContext;
  parentKey: string;
  depth: number;
};

const FilterTreeLevel = ({ tree, parentKey, depth }: FilterTreeLevelProps) => {
  const children = getVisibleChildren(tree, parentKey, depth);
  if (children.length === 0) return null;

  return (
    <div className={depth > 1 ? styles.filterTreeNested : styles.filterTreeLevel}>
      {children.map(({ key, count }) => {
        const hasChildren = getVisibleChildren(tree, key, depth + 1).length > 0;
        const expanded = hasChildren && tree.isExpanded(key);
        const covered = tree.isCoveredByAncestor(key);
        const toggleLabel = `${expanded ? tree.collapseLabel : tree.expandLabel}: ${tree.getLabel(key)}`;

        return (
          <div
            key={key}
            className={styles.filterTreeItem}
          >
            <div className={styles.filterTreeRow}>
              <Checkbox
                label={tree.getCheckboxLabel(key, count)}
                checked={covered || tree.selected.includes(key)}
                disabled={covered}
                onChange={(e) => tree.onToggle(key, e.target.checked)}
              />
              {hasChildren && (
                <Button
                  className={styles.filterTreeToggle}
                  variant="tertiary"
                  data-size="sm"
                  icon
                  aria-expanded={expanded}
                  aria-label={toggleLabel}
                  onClick={() => tree.toggleExpanded(key)}
                >
                  {expanded ? <ChevronUpIcon aria-hidden /> : <ChevronDownIcon aria-hidden />}
                </Button>
              )}
            </div>
            {expanded && (
              <FilterTreeLevel
                tree={tree}
                parentKey={key}
                depth={depth + 1}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

const FilterTree = (props: FilterTreeProps) => {
  const { selected, getParent, searchState } = props;
  const [initiallyExpanded] = useState(() => new Set(selected.flatMap((key) => getAncestors(key, getParent))));
  const [expandedOverrides, setExpandedOverrides] = useState<Record<string, boolean>>({});

  const isExpanded = (key: string): boolean =>
    expandedOverrides[key] ?? (initiallyExpanded.has(key) || (searchState?.expanded.has(key) ?? false));

  const tree: FilterTreeContext = {
    ...props,
    isExpanded,
    toggleExpanded: (key) => setExpandedOverrides((current) => ({ ...current, [key]: !isExpanded(key) })),
    isCoveredByAncestor: (key) => getAncestors(key, getParent).some((ancestor) => selected.includes(ancestor)),
  };

  return (
    <FilterTreeLevel
      tree={tree}
      parentKey=""
      depth={1}
    />
  );
};

export default FilterTree;
