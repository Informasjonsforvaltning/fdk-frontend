"use client";

import { useMemo, useState } from "react";
import { Paragraph } from "@digdir/designsystemet-react";
import { getLocalization, type LocaleCodes } from "@fdk-frontend/localization";

import Box from "../box";
import { FilterSearchInput, getTreeSearchState } from "./filter-search";
import FilterTree from "./filter-tree";
import {
  enrichAggregationWithSelection,
  formatOrgPathCheckboxLabel,
  formatOrgPathLabel,
  getOrgPathChildren,
  getOrgPathParent,
  MAX_ORG_PATH_DEPTH,
  useOrgPathLabels,
  useSyncedOrgPathSelection,
} from "./org-path";
import { type AggregationKeyCount } from "./types";
import styles from "./search-form.module.scss";

export type OrgFilterProps = {
  locale?: LocaleCodes;
  aggregation?: AggregationKeyCount[];
  value?: string[];
  onChange?: (value: string[]) => void;
};

const OrgFilter = ({ locale = "nb", aggregation = [], value, onChange }: OrgFilterProps) => {
  const { checkboxValue, onToggle } = useSyncedOrgPathSelection(value, onChange);
  const labels = useOrgPathLabels(locale);
  const { orgTypeFilter: orgTypes, filterSearch, filterTree } = getLocalization(locale).searchPage.searchForm;
  const [searchQuery, setSearchQuery] = useState("");
  const displayAggregation = useMemo(
    () => enrichAggregationWithSelection(aggregation, checkboxValue),
    [aggregation, checkboxValue],
  );
  const searchState = useMemo(
    () =>
      getTreeSearchState(
        displayAggregation.map(({ key }) => key),
        searchQuery,
        (key) => formatOrgPathLabel(key, labels, orgTypes),
        getOrgPathParent,
      ),
    [displayAggregation, searchQuery, labels, orgTypes],
  );

  if (displayAggregation.length === 0) return null;

  return (
    <>
      <FilterSearchInput
        label={filterSearch.organisation}
        value={searchQuery}
        onChange={setSearchQuery}
      />
      {searchState?.visible.size === 0 ? (
        <Paragraph data-size="sm">{filterSearch.noResults}</Paragraph>
      ) : (
        <Box className={styles.box}>
          <FilterTree
            aggregation={displayAggregation}
            selected={checkboxValue}
            maxDepth={MAX_ORG_PATH_DEPTH}
            getChildren={getOrgPathChildren}
            getParent={getOrgPathParent}
            getLabel={(key) => formatOrgPathLabel(key, labels, orgTypes)}
            getCheckboxLabel={(key, count) => formatOrgPathCheckboxLabel(key, count, checkboxValue, labels, orgTypes)}
            onToggle={onToggle}
            searchState={searchState}
            expandLabel={filterTree.expand}
            collapseLabel={filterTree.collapse}
          />
        </Box>
      )}
    </>
  );
};

export default OrgFilter;
