"use client";

import { useState } from "react";
import { type Localization, type LocaleCodes } from "@fdk-frontend/localization";
import DatasetStructuredData from "./structured-data";
import {
  type DatasetWithIdentifier,
  type DataService,
  type DatasetScore,
  type CommunityTopic,
  type SearchObject,
} from "@fellesdatakatalog/types";
import { type PopulatedDatasetReference, type Profile } from "@fdk-frontend/types";
import { sumArrayLengths, printLocaleValue } from "@fdk-frontend/utils";
import { Badge, Breadcrumbs, ScrollShadows, ResourceNotAvailableNotice } from "@fdk-frontend/ui";
import { accessRequestWhiteList } from "@fdk-frontend/utils/access-request";
import { Tabs, TabsList, TabsTab, TabsPanel } from "@digdir/designsystemet-react";
import Distributions from "./distributions";
import DatasetOverviewTab from "./overview-tab";
import DatasetDetailsTab from "./details-tab";
import MetadataTab from "../shared/metadata-tab";
import CommunityTab from "../shared/community-tab";
import DatasetHeader from "./header";
import styles from "../page.module.scss";

export type DatasetDetailsPageType = {
  baseUri: string;
  resource: DatasetWithIdentifier;
  apis?: DataService[];
  concepts?: SearchObject[];
  populatedReferences?: PopulatedDatasetReference[];
  similarDatasets?: DatasetWithIdentifier[];
  internalRelatedDatasets?: DatasetWithIdentifier[];
  orgDatasets?: DatasetWithIdentifier[];
  metadataScore?: DatasetScore;
  communityTopics?: CommunityTopic[];
  communityBaseUri: string;
  defaultActiveTab?: string;
  orgLogo?: string | null;
  locale: LocaleCodes;
  dictionaries: {
    common: Localization;
    detailsPage: Localization;
  };
  resolvedDistributionDataServices?: SearchObject[];
  resolvedDistributionInformationModels?: SearchObject[];
  profile: Profile;
};

export default function DatasetDetailsPage({
  baseUri,
  resource,
  apis,
  concepts,
  populatedReferences,
  similarDatasets,
  internalRelatedDatasets,
  orgDatasets,
  metadataScore,
  communityTopics,
  communityBaseUri,
  orgLogo,
  defaultActiveTab = "overview",
  locale,
  dictionaries,
  resolvedDistributionDataServices,
  resolvedDistributionInformationModels,
  profile,
}: DatasetDetailsPageType) {
  const [activeTab, setActiveTab] = useState(defaultActiveTab);
  const isAvailable = !!sumArrayLengths(resource.distribution, resource.sample, apis);
  const accessRequestDemo = accessRequestWhiteList.some((i) => i.id === resource.id);

  const breadcrumbList = [
    {
      href: `/${locale}/search/datasets`,
      text: dictionaries.detailsPage.breadcrumbs.datasets,
    },
    {
      text: printLocaleValue(locale, resource.title),
    },
  ];

  const updateUri = (tab: string) => {
    window.history.pushState(null, "", `?tab=${tab}`);
  };

  return (
    <div className={styles.detailsPage}>
      {!resource.isRemovedFromFDK && (
        <DatasetStructuredData
          dataset={resource}
          locale={locale}
          baseUri={baseUri}
        />
      )}
      <Breadcrumbs
        locale={locale}
        breadcrumbList={breadcrumbList}
      />
      <div className={styles.mainContent}>
        <DatasetHeader
          dataset={resource}
          apis={apis}
          dictionaries={dictionaries}
          locale={locale}
          profile={profile}
          baseUri={baseUri}
          orgLogo={orgLogo}
          accessRequestDemo={accessRequestDemo}
          isAvailable={isAvailable}
        />
        <Tabs
          className={styles.tabs}
          defaultValue="overview"
          data-size="sm"
          value={activeTab}
          onChange={(value) => {
            setActiveTab(value);
          }}
        >
          <ScrollShadows>
            <TabsList>
              <TabsTab
                value="overview"
                onClick={() => updateUri("overview")}
              >
                {dictionaries.detailsPage.tabs.overview}
              </TabsTab>
              <TabsTab
                value="distributions"
                onClick={() => updateUri("distributions")}
              >
                {dictionaries.detailsPage.tabs.distributions}&nbsp;
                <Badge>{sumArrayLengths(resource.distribution, resource.sample, apis)}</Badge>
              </TabsTab>
              <TabsTab
                value="details"
                onClick={() => updateUri("details")}
              >
                {dictionaries.detailsPage.tabs.details}
              </TabsTab>
              <TabsTab
                value="community"
                onClick={() => updateUri("community")}
              >
                {dictionaries.detailsPage.tabs.community}
                &nbsp;<Badge>{communityTopics?.length || 0}</Badge>
              </TabsTab>
              <TabsTab
                value="rdf"
                onClick={() => updateUri("rdf")}
              >
                {dictionaries.detailsPage.tabs.rdf}
              </TabsTab>
            </TabsList>
          </ScrollShadows>
          <TabsPanel
            className={styles.tabPanel}
            value="overview"
          >
            <DatasetOverviewTab
              resource={resource}
              apis={apis}
              similarDatasets={similarDatasets}
              internalRelatedDatasets={internalRelatedDatasets}
              locale={locale}
              dictionaries={dictionaries}
              resolvedDistributionDataServices={resolvedDistributionDataServices}
              resolvedDistributionInformationModels={resolvedDistributionInformationModels}
              profile={profile}
              baseUri={baseUri}
              isAvailable={isAvailable}
              accessRequestDemo={accessRequestDemo}
            />
          </TabsPanel>
          <TabsPanel
            className={styles.tabPanel}
            value="distributions"
          >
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
          </TabsPanel>
          <TabsPanel
            className={styles.tabPanel}
            value="details"
          >
            <DatasetDetailsTab
              dataset={resource}
              internalRelatedDatasets={internalRelatedDatasets}
              populatedReferences={populatedReferences}
              concepts={concepts}
              locale={locale}
              metadataScore={metadataScore}
              dictionary={dictionaries.detailsPage}
              resolvedInformationModels={resolvedDistributionInformationModels}
              profile={profile}
              baseUri={baseUri}
            />
          </TabsPanel>
          <TabsPanel
            className={styles.tabPanel}
            value="community"
          >
            <CommunityTab
              topics={communityTopics}
              communityBaseUri={communityBaseUri}
              dictionary={dictionaries.detailsPage}
              locale={locale}
              profile={profile}
              baseUri={baseUri}
            />
          </TabsPanel>
          <TabsPanel
            className={styles.tabPanel}
            value="rdf"
          >
            <MetadataTab
              uri={`${baseUri}/datasets/${resource.id}`}
              dictionary={dictionaries.detailsPage}
              locale={locale}
              profile={profile}
              baseUri={baseUri}
            />
          </TabsPanel>
        </Tabs>
      </div>
    </div>
  );
}
