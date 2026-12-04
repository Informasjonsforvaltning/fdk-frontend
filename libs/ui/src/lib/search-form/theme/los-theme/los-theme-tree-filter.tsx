"use client";

import { useMemo } from "react";
import { Paragraph } from "@digdir/designsystemet-react";
import { getLocalization, type LocaleCodes } from "@fdk-frontend/localization";

import Box from "../../../box";
import { getTreeSearchState } from "../../filter-search";
import FilterTree from "../../filter-tree";
import { type AggregationKeyCount } from "../../types";
import styles from "../../search-form.module.scss";
import { formatLosThemeCheckboxLabel, formatLosThemeLabel } from "./labels";
import { MAX_LOS_THEME_DEPTH } from "./types";
import { enrichLosThemeAggregationWithSelection, getLosThemeChildren, getLosThemeParent } from "./tree";
import { useSyncedLosThemeSelection } from "./use-synced-selection";
import { useLosThemeLabels } from "./use-los-theme-labels";

export type LosThemeTreeFilterProps = {
  locale?: LocaleCodes;
  aggregation?: AggregationKeyCount[];
  value?: string[];
  onChange?: (value: string[]) => void;
  searchQuery?: string;
};

const LosThemeTreeFilter = ({
  locale = "nb",
  aggregation = [],
  value,
  onChange,
  searchQuery = "",
}: LosThemeTreeFilterProps) => {
  const { checkboxValue, onToggle } = useSyncedLosThemeSelection(value, onChange);
  const labels = useLosThemeLabels(locale);
  const { filterSearch, filterTree } = getLocalization(locale).searchPage.searchForm;
  const displayAggregation = useMemo(
    () => enrichLosThemeAggregationWithSelection(aggregation, checkboxValue),
    [aggregation, checkboxValue],
  );
  const searchState = useMemo(
    () =>
      getTreeSearchState(
        displayAggregation.map(({ key }) => key),
        searchQuery,
        (key) => formatLosThemeLabel(key, labels),
        getLosThemeParent,
      ),
    [displayAggregation, searchQuery, labels],
  );

  if (displayAggregation.length === 0) return null;

  if (searchState?.visible.size === 0) {
    return <Paragraph data-size="sm">{filterSearch.noResults}</Paragraph>;
  }

  return (
    <Box className={styles.box}>
      <FilterTree
        aggregation={displayAggregation}
        selected={checkboxValue}
        maxDepth={MAX_LOS_THEME_DEPTH}
        getChildren={getLosThemeChildren}
        getParent={getLosThemeParent}
        getLabel={(key) => formatLosThemeLabel(key, labels)}
        getCheckboxLabel={(key, count) => formatLosThemeCheckboxLabel(key, count, checkboxValue, labels)}
        onToggle={onToggle}
        searchState={searchState}
        expandLabel={filterTree.expand}
        collapseLabel={filterTree.collapse}
      />
    </Box>
  );
};

export default LosThemeTreeFilter;
