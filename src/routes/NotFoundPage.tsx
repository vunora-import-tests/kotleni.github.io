import {useEffect} from 'react';
import { fetchPage, useFields, useVunoraEditScope, VunoraSections, type VunoraSectionMap } from '../lib/vunora';

export function NotFoundPage() {
  const { data: cmsPage } = fetchPage('not-found-page');
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/NotFoundPage.tsx");
    useEffect(() => {
        document.title = 'kotleni — not found';
    }, []);

    const sections: VunoraSectionMap = {
      header: (f) => (
        /* vunora-anchor: div[0]/header[0] */
        <header>
                <div className="docs-kicker docs-accent">{f.text_1 ?? 'error 404'}</div>
                <h1 className="docs-page-title">{f.heading_1 ?? 'Post not found.'}</h1>
                <p className="docs-lead">
                    {f.para_1 ?? 'This one does not exist, or moved somewhere quieter.'}
                </p>
            </header>
      ),
    }
    return (
        <div>
            <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['header']} />
        </div>
    );
}
