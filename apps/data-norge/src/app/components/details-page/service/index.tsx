"use client";

import { useState } from "react";
import { type Localization, type LocaleCodes } from "@fdk-frontend/localization";
import { type Organization, type CommunityTopic, type PublicService, type SearchObject } from "@fellesdatakatalog/types";
import { printLocaleValue } from "@fdk-frontend/utils";
import {
  Badge,
  Breadcrumbs,
  ScrollShadows,
  OrgButton,
  TagList,
  StatusTag,
  TagLink,
  UnpublishedTag,
} from "@fdk-frontend/ui";
import { Heading, Tabs, TabsList, TabsTab, TabsPanel } from "@digdir/designsystemet-react";
import MetadataTab from "../shared/metadata-tab";
import CommunityTab from "../shared/community-tab";
import ServiceOverviewTab from "./overview-tab";
import ServiceDetailsTab from "./details-tab";
import styles from "./styles.module.scss";
import ServiceStructuredData from "./structured-data";

export type ServiceDetailsPageType = {
  baseUri: string;
  communityTopics?: CommunityTopic[];
  communityBaseUri: string;
  concepts: SearchObject[];
  referencedDatasets: SearchObject[];
  defaultActiveTab?: string;
  dictionaries: {
    common: Localization;
    detailsPage: Localization;
  };
  locale: LocaleCodes;
  orgLogo?: string | null;
  publisher?: Partial<Organization>;
  service: PublicService;
};

export default function ServiceDetailsPage(props: ServiceDetailsPageType) {
  const {
    baseUri,
    communityTopics,
    communityBaseUri,
    concepts,
    referencedDatasets,
    defaultActiveTab,
    dictionaries,
    locale,
    orgLogo,
    publisher,
    service,
  } = props;
  const [activeTab, setActiveTab] = useState(defaultActiveTab);
  const [showEmptyRows, setShowEmptyRows] = useState<boolean>(true);

  const publisherId = publisher?.id || publisher?.identifier;
  const publisherLabel = printLocaleValue(locale, publisher?.prefLabel || publisher?.title || publisher?.name);

  const breadcrumbList = [
    {
      href: `/${locale}/search/services-and-events`,
      text: dictionaries.detailsPage.breadcrumbs.services,
    },
    {
      text: printLocaleValue(locale, service.title),
    },
  ];

  const updateUri = (tab: string) => {
    window.history.pushState(null, "", `?tab=${tab}`);
  };

  return (
    <div className={styles.detailsPage}>
      {!service.isRemovedFromFDK && (
        <ServiceStructuredData
          service={service}
          locale={locale}
          baseUri={baseUri}
        />
      )}
      <Breadcrumbs
        locale={locale}
        breadcrumbList={breadcrumbList}
      />
      <div className={styles.mainContent}>
        <div className={styles.header}>
          {publisherId && (
            <div>
              <OrgButton
                href={`/organizations/${publisherId}`}
                orgLogoSrc={orgLogo}
              >
                {publisherLabel}
              </OrgButton>
            </div>
          )}
          <Heading
            level={1}
            data-size="lg"
          >
            {printLocaleValue(locale, service.title) || dictionaries.detailsPage.header.namelessService}
          </Heading>
          <TagList>
            <TagLink
              data-color="info"
              data-size="md"
              href={`/${locale}/search/services-and-events`}
            >
              {dictionaries.detailsPage.header.servicesTagLink}
            </TagLink>
            {service.admsStatus && service.admsStatus && (
              <StatusTag
                locale={locale}
                status={service.admsStatus}
              />
            )}
            {service.isRemovedFromFDK && (
              <UnpublishedTag
                locale={locale}
                lastModified={service.harvest?.modified}
              />
            )}
          </TagList>
        </div>
        <Tabs
          className={styles.tabs}
          defaultValue="overview"
          data-size="sm"
          value={activeTab}
          onChange={setActiveTab}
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
            className={styles.tabsPanel}
            value="overview"
          >
            <ServiceOverviewTab
              service={service}
              locale={locale}
              dictionaries={dictionaries}
              referencedDatasets={referencedDatasets}
              showEmptyRows={showEmptyRows}
            />
          </TabsPanel>
          <TabsPanel
            className={styles.tabsPanel}
            value="details"
          >
            <ServiceDetailsTab
              service={service}
              locale={locale}
              dictionaries={dictionaries}
              concepts={concepts}
              referencedDatasets={referencedDatasets}
              publisherId={publisherId}
              publisherLabel={publisherLabel}
              showEmptyRows={showEmptyRows}
              setShowEmptyRows={setShowEmptyRows}
            />
          </TabsPanel>
          <TabsPanel
            className={styles.tabsPanel}
            value="community"
          >
            <CommunityTab
              topics={communityTopics}
              communityBaseUri={communityBaseUri}
              dictionary={dictionaries.detailsPage}
              locale={locale}
              baseUri={baseUri}
            />
          </TabsPanel>
          <TabsPanel
            className={styles.tabsPanel}
            value="rdf"
          >
            <MetadataTab
              uri={`${baseUri}/services/${service.id}`}
              dictionary={dictionaries.detailsPage}
              locale={locale}
              baseUri={baseUri}
            />
          </TabsPanel>
        </Tabs>
      </div>
    </div>
  );
}
