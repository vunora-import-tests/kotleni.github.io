import {useEffect} from 'react';
import {Panel} from '@/components/panel';
import {links, linksIntro} from '@/data/links';
import { fetchPage, useFields, useVunoraEditScope, VunoraSections, type VunoraSectionMap } from '../lib/vunora';

export function LinksPage() {
  const { data: cmsPage } = fetchPage('links');
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/LinksPage.tsx");
    useEffect(() => {
        document.title = 'kotleni — links and contact information for QA29';
    }, []);

    const sections: VunoraSectionMap = {
      header: (f) => (
        /* vunora-anchor: div[0]/header[0] */
        <header>
                <div className="docs-kicker">
                    <span className="docs-accent">{f.text_1 ?? 'links'}</span>
                </div>
                <h1 className="docs-page-title">{f.heading_1 ?? 'Links.'}</h1>
                <p className="docs-lead">{f.links_intro_1 ?? linksIntro}</p>
            </header>
      ),
      panel: (f) => (
        /* vunora-anchor: div[0]/panel[0] */
        <Panel title={f.panel_title_1 ?? 'links'}>
                <dl className="docs-fields">
                    {links.map(link => (
                        <div key={link.name} className="docs-field-row">
                            <dt className="docs-field-term">{link.name}</dt>
                            <dd className="docs-field-desc docs-truncate">
                                <a href={link.url} title={link.url}>
                                    {link.display}
                                </a>
                            </dd>
                        </div>
                    ))}
                </dl>
            </Panel>
      ),
    }
    return (
        <div>
            <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['header', 'panel']} />
        </div>
    );
}
