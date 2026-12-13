import { fetchSharedBlock, useSharedFields } from '../lib/vunora';
interface JourneyCardProps {
    title: string;
    companyTitle: string | undefined;
    companyUrl: string | undefined;
    workingDates: string;
    description: string;
}

export function JourneyCard(props: JourneyCardProps) {
  const sb = fetchSharedBlock('2ffbb2d89756642f');
  const f = useSharedFields(sb.data);
    return (
        <article>
            <b>{props.title}</b>
            <div className="docs-journey-date">
                {props.workingDates}
                {props.companyTitle && (
                    <>
                        {' '}
                        {f.text_1 ?? 'at'}{' '}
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
