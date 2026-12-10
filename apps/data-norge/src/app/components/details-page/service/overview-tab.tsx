import React, { Fragment } from "react";
import { type Localization, type LocaleCodes } from "@fdk-frontend/localization";
import { type PublicService, type SearchObject } from "@fellesdatakatalog/types";
import { getSlug, printLocaleValue, sumArrayLengths } from "@fdk-frontend/utils";
import {
  Badge,
  Article,
  ExpandableContent,
  PlaceholderBox,
  ExternalLink,
  Dlist,
  Hstack,
} from "@fdk-frontend/ui";
import { Markdown } from "@fellesdatakatalog/ui";
import { Card, Heading, Link } from "@digdir/designsystemet-react";
import { AccordionList, type DetailsEntry, type ContentRow } from "../shared/accordion-list";
import styles from "./styles.module.scss";

type ServiceOverviewTabProps = {
  service: PublicService;
  locale: LocaleCodes;
  dictionaries: {
    detailsPage: Localization;
  };
  referencedDatasets: SearchObject[];
  showEmptyRows: boolean;
};

const ServiceOverviewTab = ({
  service,
  locale,
  dictionaries,
  referencedDatasets,
  showEmptyRows,
}: ServiceOverviewTabProps) => {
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

  const producesList: DetailsEntry[] =
    service.produces?.map((output) => {
      const contents: ContentRow[] = [];
      if (output.description || showEmptyRows) {
        contents.push({
          label: dictionaries.detailsPage.produces.description,
          value: printLocaleValue(locale, output.description),
        });
      }
      if (output.language?.length) {
        contents.push({
          label: dictionaries.detailsPage.produces.language,
          value: output.language
            ?.map((language) => printLocaleValue(locale, language.prefLabel))
            .filter(Boolean)
            .join(", "),
        });
      }
      if (output.isPartOf?.length) {
        contents.push({
          label: dictionaries.detailsPage.produces.isPartOf,
          value: renderIsPartOf(output.isPartOf),
        });
      }
      if (output.type?.length) {
        contents.push({
          label: dictionaries.detailsPage.produces.type,
          value: output.type
            ?.map((type) => printLocaleValue(locale, type.prefLabel))
            .filter(Boolean)
            .join(", "),
        });
      }

      return {
        title: printLocaleValue(locale, output.name) || dictionaries.detailsPage.produces.nameless,
        content: contents,
      };
    }) || [];

  return (
    <>
      <Heading
        level={2}
        data-size="xs"
        className={styles.heading}
      >
        {dictionaries.detailsPage.overview.description.title}
      </Heading>
      {service.description ? (
        <Card>
          <ExpandableContent>
            <Article>
              <Markdown
                locale={locale}
                components={{
                  a: (anchorProps: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
                    <ExternalLink
                      {...anchorProps}
                      locale={locale}
                      gateway
                    />
                  ),
                }}
              >
                {printLocaleValue(locale, service.description)}
              </Markdown>
            </Article>
          </ExpandableContent>
        </Card>
      ) : (
        <PlaceholderBox>{dictionaries.detailsPage.overview.description.placeholder}</PlaceholderBox>
      )}

      <Heading
        level={2}
        data-size="xs"
        className={styles.heading}
      >
        <Hstack>
          <span>{dictionaries.detailsPage.produces.title}</span>
          <Badge>{sumArrayLengths(service.produces)}</Badge>
        </Hstack>
      </Heading>
      {sumArrayLengths(service.produces) > 0 ? (
        <AccordionList
          entries={producesList}
          noDataText={dictionaries.detailsPage.details.noData}
        />
      ) : (
        <PlaceholderBox>{dictionaries.detailsPage.produces.placeholder}</PlaceholderBox>
      )}

      <Heading
        level={2}
        data-size="xs"
        className={styles.heading}
      >
        <Hstack>
          <span>{dictionaries.detailsPage.details.requires.title}</span>
          <Badge>{sumArrayLengths(service.requires)}</Badge>
        </Hstack>
      </Heading>
      {sumArrayLengths(service.requires) > 0 ? (
        <Dlist>
          {service.requires?.map((item) => (
            <Fragment key={item.id}>
              <dt>
                <Link href={`/${locale}/services/${item.id}/${getSlug(item, locale)}`}>
                  {printLocaleValue(locale, item.title) || dictionaries.detailsPage.header.namelessService}
                </Link>
              </dt>
              <dd>{printLocaleValue(locale, item.description)}</dd>
            </Fragment>
          ))}
        </Dlist>
      ) : (
        <PlaceholderBox>{dictionaries.detailsPage.details.requires.placeholder}</PlaceholderBox>
      )}
    </>
  );
};

export default ServiceOverviewTab;
