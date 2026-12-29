import { fetchPage, useFields, useVunoraEditScope } from '../lib/vunora';
interface JourneyCardProps {
    title: string;
    companyTitle: string | undefined;
    companyUrl: string | undefined;
    workingDates: string;
    description: string;
}

export function JourneyCard(props: JourneyCardProps) {
  const { data: cmsPage } = fetchPage('root-page');
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/components/journey-card.tsx");
    return (
        <article>
            <b>{props.title}</b>
            <div className="docs-journey-date">
                {props.workingDates}
                {props.companyTitle && (
                    <>
                        {' '}
                        {f.journey_card_text_1 ?? 'at'}{' '}
                        {props.companyUrl ? (
                            <a href={props.companyUrl}>{props.companyTitle}</a>
                        ) : (
                            props.companyTitle
                        )}
                    </>
                )}
            </div>
            <p>{props.description}</p>
        </article>
    );
}
