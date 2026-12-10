import React, { Fragment } from "react";
import { type Localization, type LocaleCodes } from "@fdk-frontend/localization";
import { type PublicService, type SearchObject } from "@fellesdatakatalog/types";
import { formatIsoDuration, getSlug, printLocaleValue } from "@fdk-frontend/utils";
import {
  PlaceholderBox,
  ExternalLink,
  PlaceholderText,
  Dlist,
  Hstack,
  InputWithCopyButton,
  SmartList,
  TagList,
} from "@fdk-frontend/ui";
import { Heading, Button, Link, Tag } from "@digdir/designsystemet-react";
import { EyeIcon, EyeSlashIcon } from "@navikt/aksel-icons";
import { AccordionList, type DetailsEntry, type ContentRow } from "../shared/accordion-list";
import styles from "./styles.module.scss";

type ServiceDetailsTabProps = {
  service: PublicService;
  locale: LocaleCodes;
  dictionaries: {
    detailsPage: Localization;
  };
  concepts: SearchObject[];
  referencedDatasets: SearchObject[];
  publisherId?: string;
  publisherLabel?: string;
  showEmptyRows: boolean;
  setShowEmptyRows: (show: boolean) => void;
};

const ServiceDetailsTab = ({
  service,
  locale,
  dictionaries,
  concepts,
  referencedDatasets,
  publisherId,
  publisherLabel,
  showEmptyRows,
  setShowEmptyRows,
}: ServiceDetailsTabProps) => {
  const renderIsPartOf = (uris: string[]) =>
    uris.map((uri, index) => {
      const dataset = referencedDatasets.find((hit) => hit.uri === uri);
      const label = printLocaleValue(locale, dataset?.title) || uri;
      return (
        <Fragment key={uri}>
          {index > 0 && ", "}
          {dataset?.id ? (
            <Link href={`/${locale}/datasets/${dataset.id}/${getSlug(dataset, locale)}`}>{label}</Link>
          ) : (
            label
          )}
        </Fragment>
      );
    });

  const requiredEvidenceList: DetailsEntry[] =
    service.hasInput?.map((evidence) => {
      const contents: ContentRow[] = [];
      if (!evidence.description?.[""] || showEmptyRows) {
        contents.push({
          label: dictionaries.detailsPage.details.requiredEvidence.description,
          value: printLocaleValue(locale, evidence.description),
        });
      }
      if (evidence.language?.length || showEmptyRows) {
        contents.push({
          label: dictionaries.detailsPage.details.requiredEvidence.language,
          value: evidence.language?.map((language) => printLocaleValue(locale, language.prefLabel)).join(", "),
        });
      }
      if (evidence.page?.length || showEmptyRows) {
        contents.push({
          label: dictionaries.detailsPage.details.requiredEvidence.page,
          value: evidence.page?.map((page) => printLocaleValue(locale, page)).join(", "),
        });
      }
      if (evidence.dctType?.length || showEmptyRows) {
        contents.push({
          label: dictionaries.detailsPage.details.requiredEvidence.dctType,
          value: evidence.dctType?.map((dctType) => printLocaleValue(locale, dctType.prefLabel)).join(", "),
        });
      }
      if (evidence.validityDuration || showEmptyRows) {
        contents.push({
          label: dictionaries.detailsPage.details.requiredEvidence.validityDuration,
          value: formatIsoDuration(evidence.validityDuration, locale),
        });
      }
      if (evidence.isPartOf?.length) {
        contents.push({
          label: dictionaries.detailsPage.details.requiredEvidence.isPartOf,
          value: renderIsPartOf(evidence.isPartOf),
        });
      }

      return {
        title: printLocaleValue(locale, evidence.name) || evidence.uri || evidence.identifier,
        content: contents,
      };
    }) || [];

  return (
    <>
            <Button
              className={styles.toggleButton}
              variant="tertiary"
              data-size="sm"
              onClick={() => setShowEmptyRows(!showEmptyRows)}
            >
              {showEmptyRows ? (
                <>
                  <EyeSlashIcon aria-hidden />
                  {dictionaries.detailsPage.details.hideEmptyRows}
                </>
              ) : (
                <>
                  <EyeIcon aria-hidden />
                  {dictionaries.detailsPage.details.showEmptyRows}
                </>
              )}
            </Button>
            {!service.contactPoint && !showEmptyRows ? null : (
              <>
                <Heading
                  level={2}
                  data-size="xs"
                  className={styles.heading}
                >
                  {dictionaries.detailsPage.details.contactPoint.title}
                </Heading>
                {service.contactPoint && service.contactPoint.length > 0 ? (
                  service.contactPoint.map((contactPoint, index) => (
                    <Dlist
                      className={styles.dlist}
                      key={index}
                    >
                      {!contactPoint.contactType && !showEmptyRows ? null : (
                        <>
                          <dt>{dictionaries.detailsPage.details.contactPoint.formattedName}:</dt>
                          <dd>
                            {contactPoint.contactType ? (
                              printLocaleValue(locale, contactPoint.contactType)
                            ) : (
                              <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                            )}
                          </dd>
                        </>
                      )}
                      {!contactPoint.contactPage && !showEmptyRows ? null : (
                        <>
                          <dt>{dictionaries.detailsPage.details.contactPoint.uri}:</dt>
                          <dd>
                            {contactPoint.contactPage ? (
                              <ExternalLink
                                href={contactPoint.contactPage}
                                locale={locale}
                                gateway
                              >
                                {contactPoint.contactPage}
                              </ExternalLink>
                            ) : (
                              <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                            )}
                          </dd>
                        </>
                      )}
                      {!contactPoint.email && !showEmptyRows ? null : (
                        <>
                          <dt>{dictionaries.detailsPage.details.contactPoint.email}:</dt>
                          <dd>
                            {contactPoint.email ? (
                              <Link href={`mailto:${contactPoint.email}`}>{contactPoint.email}</Link>
                            ) : (
                              <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                            )}
                          </dd>
                        </>
                      )}
                      {!contactPoint.telephone && !showEmptyRows ? null : (
                        <>
                          <dt>{dictionaries.detailsPage.details.contactPoint.telephone}:</dt>
                          <dd>
                            {contactPoint.telephone || (
                              <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                            )}
                          </dd>
                        </>
                      )}
                    </Dlist>
                  ))
                ) : (
                  <PlaceholderBox>{dictionaries.detailsPage.details.noData}</PlaceholderBox>
                )}
              </>
            )}
            {!service.hasInput?.length && !showEmptyRows ? null : (
              <>
                <Heading
                  level={2}
                  data-size="xs"
                  className={styles.heading}
                >
                  {dictionaries.detailsPage.details.requiredEvidence.title}
                </Heading>
                <AccordionList
                  entries={requiredEvidenceList}
                  noDataText={dictionaries.detailsPage.details.noData}
                />
              </>
            )}

            {!concepts.length && !showEmptyRows ? null : (
              <>
                <Heading
                  level={2}
                  data-size="xs"
                  className={styles.heading}
                >
                  {dictionaries.detailsPage.details.subject.title}
                </Heading>
                {concepts.length ? (
                  <Dlist className={styles.dlist}>
                    {concepts.map((concept) => (
                      <React.Fragment key={concept.uri}>
                        <dt>
                          <Link href={`/concepts/${concept.id}`}>
                            {printLocaleValue(locale, concept.title) || concept.uri}
                          </Link>
                        </dt>
                        <dd>{printLocaleValue(locale, concept.description)}</dd>
                      </React.Fragment>
                    ))}
                  </Dlist>
                ) : (
                  <PlaceholderBox>{dictionaries.detailsPage.details.noData}</PlaceholderBox>
                )}
              </>
            )}

            {!service.costs?.length && !showEmptyRows ? null : (
              <>
                <Heading
                  level={2}
                  data-size="xs"
                  className={styles.heading}
                >
                  {dictionaries.detailsPage.details.costs.title}
                </Heading>
                {service.costs && service.costs.length > 0 ? (
                  service.costs.map((cost, index) => (
                    <Dlist
                      className={styles.dlist}
                      key={index}
                    >
                      {!cost.hasValue && !showEmptyRows ? null : (
                        <>
                          <dt>{dictionaries.detailsPage.details.costs.value}:</dt>
                          <dd>
                            {cost.hasValue ? (
                              `${cost.hasValue} ${cost.currency?.code || cost.currency?.uri?.split("/").pop() || ""}`
                            ) : (
                              <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                            )}
                          </dd>
                        </>
                      )}
                      {!printLocaleValue(locale, cost.description) && !showEmptyRows ? null : (
                        <>
                          <dt>{dictionaries.detailsPage.details.costs.description}:</dt>
                          <dd>
                            {printLocaleValue(locale, cost.description) || (
                              <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                            )}
                          </dd>
                        </>
                      )}
                      {!cost.documentation?.length && !showEmptyRows ? null : (
                        <>
                          <dt>{dictionaries.detailsPage.details.costs.documentation}:</dt>
                          <dd>
                            {cost.documentation?.length ? (
                              <SmartList
                                items={cost.documentation}
                                renderItem={(url) => (
                                  <ExternalLink
                                    href={url}
                                    locale={locale}
                                    gateway
                                  >
                                    {url}
                                  </ExternalLink>
                                )}
                              />
                            ) : (
                              <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                            )}
                          </dd>
                        </>
                      )}
                    </Dlist>
                  ))
                ) : (
                  <PlaceholderBox>{dictionaries.detailsPage.details.noData}</PlaceholderBox>
                )}
              </>
            )}

            <Heading
              level={2}
              data-size="xs"
              className={styles.heading}
            >
              {dictionaries.detailsPage.details.general.serviceTitle}
            </Heading>
            <Dlist className={styles.dlist}>
              <dt>{dictionaries.detailsPage.details.general.publisher}:</dt>
              <dd>
                {publisherId ? (
                  <Link href={`/organizations/${publisherId}`}>
                    {publisherLabel || dictionaries.detailsPage.header.namelessOrganization}
                  </Link>
                ) : (
                  publisherLabel || <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                )}
              </dd>
              <dt>{dictionaries.detailsPage.details.general.firstHarvested}:</dt>
              <dd>
                {service.harvest?.firstHarvested ? (
                  new Date(service.harvest.firstHarvested).toLocaleString(locale, {
                    dateStyle: "long",
                  })
                ) : (
                  <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                )}
              </dd>
              <dt>
                <span>{dictionaries.detailsPage.details.general.modified}:</span>
              </dt>
              <dd>
                {service.harvest?.modified ? (
                  new Date(service.harvest.modified).toLocaleString(locale, {
                    dateStyle: "long",
                  })
                ) : (
                  <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                )}
              </dd>
              {!service.homepage && !showEmptyRows ? null : (
                <>
                  <dt>{dictionaries.detailsPage.details.general.homepage}:</dt>
                  <dd>
                    {service.homepage?.length ? (
                      <SmartList
                        items={service.homepage}
                        renderItem={(page) => (
                          <ExternalLink
                            href={page}
                            locale={locale}
                            gateway
                          >
                            {page}
                          </ExternalLink>
                        )}
                      />
                    ) : (
                      <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                    )}
                  </dd>
                </>
              )}
              {!service.spatial && !showEmptyRows ? null : (
                <>
                  <dt>{dictionaries.detailsPage.details.content.spatial}:</dt>
                  <dd className="article">
                    {service.spatial ? (
                      <SmartList
                        listType="ol"
                        items={service.spatial}
                        renderItem={(spatial) =>
                          spatial.uri ? (
                            <ExternalLink
                              href={spatial.uri}
                              locale={locale}
                              gateway
                            >
                              {spatial.prefLabel ? printLocaleValue(locale, spatial?.prefLabel) : spatial.uri}
                            </ExternalLink>
                          ) : (
                            printLocaleValue(locale, spatial?.prefLabel)
                          )
                        }
                      />
                    ) : (
                      <PlaceholderText>{dictionaries.detailsPage.details.noData}</PlaceholderText>
                    )}
                  </dd>
                </>
              )}
              <dt>URI:</dt>
              <dd>
                <Hstack>
                  <InputWithCopyButton
                    value={service.uri}
                    inputLabel="uri"
                    locale={locale}
                  />
                </Hstack>
              </dd>
            </Dlist>

            {!service.dctType?.length && !showEmptyRows ? null : (
              <>
                <Heading
                  level={2}
                  data-size="xs"
                  className={styles.heading}
                >
                  {dictionaries.detailsPage.details.dctType}
                </Heading>
                {service.dctType?.length ? (
                  <TagList>
                    {service.dctType.map((theme) => (
                      <Tag
                        key={theme.code}
                        data-size="sm"
                      >
                        {printLocaleValue(locale, theme.prefLabel) || theme.code}
                      </Tag>
                    ))}
                  </TagList>
                ) : (
                  <PlaceholderBox>{dictionaries.detailsPage.details.noData}</PlaceholderBox>
                )}
              </>
            )}

            {!service.eurovocThemes?.length && !service.losThemes?.length && !showEmptyRows ? null : (
              <>
                <Heading
                  level={2}
                  data-size="xs"
                  className={styles.heading}
                >
                  {dictionaries.detailsPage.details.thematicArea}
                </Heading>
                {service.eurovocThemes?.length || service.losThemes?.length ? (
                  <TagList>
                    {service.eurovocThemes?.map((theme) => (
                      <Tag
                        key={theme.code}
                        data-size="sm"
                      >
                        {printLocaleValue(locale, theme.label) || theme.code}
                      </Tag>
                    ))}

                    {service.losThemes?.map((theme) => (
                      <Tag
                        key={theme.uri}
                        data-size="sm"
                      >
                        {printLocaleValue(locale, theme.name) || theme.code}
                      </Tag>
                    ))}
                  </TagList>
                ) : (
                  <PlaceholderBox>{dictionaries.detailsPage.details.noData}</PlaceholderBox>
                )}
              </>
            )}
    </>
  );
};

export default ServiceDetailsTab;
