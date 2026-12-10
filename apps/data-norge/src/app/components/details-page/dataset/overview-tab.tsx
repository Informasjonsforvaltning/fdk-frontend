import React from "react";
import { type Localization, type LocaleCodes } from "@fdk-frontend/localization";
import { type DatasetWithIdentifier, type DataService, type SearchObject } from "@fellesdatakatalog/types";
import { type Profile } from "@fdk-frontend/types";
import { printLocaleValue } from "@fdk-frontend/utils";
import {
  BrandDivider,
  Article,
  ScrollShadows,
  ExpandableContent,
  PlaceholderBox,
  DatasetTable,
  ResourceNotAvailableNotice,
  ExternalLink,
} from "@fdk-frontend/ui";
import { Markdown } from "@fellesdatakatalog/ui";
import { Card, Heading } from "@digdir/designsystemet-react";
import Distributions from "./distributions";
import styles from "../page.module.scss";

type DatasetOverviewTabProps = {
  resource: DatasetWithIdentifier;
  apis?: DataService[];
  similarDatasets?: DatasetWithIdentifier[];
  internalRelatedDatasets?: DatasetWithIdentifier[];
  locale: LocaleCodes;
  dictionaries: {
    common: Localization;
    detailsPage: Localization;
  };
  resolvedDistributionDataServices?: SearchObject[];
  resolvedDistributionInformationModels?: SearchObject[];
  profile: Profile;
  baseUri: string;
  isAvailable: boolean;
  accessRequestDemo: boolean;
};

const DatasetOverviewTab = ({
  resource,
  apis,
  similarDatasets,
  internalRelatedDatasets,
  locale,
  dictionaries,
  resolvedDistributionDataServices,
  resolvedDistributionInformationModels,
  profile,
  baseUri,
  isAvailable,
  accessRequestDemo,
}: DatasetOverviewTabProps) => (
  <>
    <section className={styles.section}>
      <Heading
        level={2}
        data-size="xs"
      >
        {dictionaries.detailsPage.overview.description.title}
      </Heading>
      {resource.description ? (
        <Card>
          <ExpandableContent>
            <Article>
              <Markdown
                locale={locale}
                components={{
                  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
                    <ExternalLink
                      {...props}
                      locale={locale}
                      gateway
                    />
                  ),
                }}
              >
                {printLocaleValue(locale, resource.description)}
              </Markdown>
            </Article>
          </ExpandableContent>
        </Card>
      ) : (
        <PlaceholderBox>{dictionaries.detailsPage.overview.description.placeholder}</PlaceholderBox>
      )}
    </section>
    <section className={styles.section}>
      {!isAvailable && accessRequestDemo ? (
        <ResourceNotAvailableNotice
          kind="datasets"
          id={resource.id}
          dictionary={dictionaries.detailsPage}
          locale={locale}
        />
      ) : (
        <Distributions
          datasets={resource.distribution}
          exampleData={resource.sample}
          apis={apis}
          locale={locale}
          dictionaries={dictionaries}
          isRelatedToTransportportal={resource?.isRelatedToTransportportal}
          resolvedDistributionDataServices={resolvedDistributionDataServices}
          resolvedDistributionInformationModels={resolvedDistributionInformationModels}
          profile={profile}
          baseUri={baseUri}
        />
      )}
    </section>
    {((internalRelatedDatasets && internalRelatedDatasets.length > 0) ||
      (similarDatasets && similarDatasets.length > 0)) && <BrandDivider className={styles.divider} />}
    {internalRelatedDatasets && internalRelatedDatasets.length > 0 && (
      <section
        className={styles.section}
        style={{ marginBottom: "3rem" }}
      >
        <Heading
          level={2}
          data-size="xs"
        >
          {dictionaries.detailsPage.internalRelations}
        </Heading>
        <ScrollShadows>
          <DatasetTable
            datasets={internalRelatedDatasets}
            locale={locale}
            dictionary={dictionaries.detailsPage}
            profile={profile}
            baseUri={baseUri}
          />
        </ScrollShadows>
      </section>
    )}
    {similarDatasets && similarDatasets.length > 0 && (
      <section className={styles.section}>
        <Heading
          level={2}
          data-size="xs"
        >
          {dictionaries.detailsPage.similarDatasets}
        </Heading>
        <ScrollShadows>
          <DatasetTable
            datasets={similarDatasets}
            locale={locale}
            dictionary={dictionaries.detailsPage}
            profile={profile}
            baseUri={baseUri}
          />
        </ScrollShadows>
      </section>
    )}
  </>
);

export default DatasetOverviewTab;
