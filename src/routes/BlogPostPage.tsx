import {useParams} from 'react-router-dom';
import {posts} from '@/data/blog-posts';
import {useEffect, useState} from 'react';
import {NotFoundPage} from '@/routes/NotFoundPage';
import {Panel} from '@/components/panel';
import { fetchPage, useFields, useVunoraEditScope, VunoraSections, type VunoraSectionMap } from '../lib/vunora';

const postModules = import.meta.glob<{default: string}>('../markdown/*.md');

const dateFormatter = new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
});

export function BlogPostPage() {
  const { data: cmsPage } = fetchPage('blog-post-page');
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/BlogPostPage.tsx");
    const {slug} = useParams();
    const post = posts.find(item => item.url === slug);
    const [html, setHtml] = useState<string | undefined>(undefined);
    const [prevSlug, setPrevSlug] = useState(slug);

    if (slug !== prevSlug) {
        setPrevSlug(slug);
        setHtml(undefined);
    }

    const loader = slug ? postModules[`../markdown/${slug}.md`] : undefined;

    useEffect(() => {
        if (!slug) return;
        const current = postModules[`../markdown/${slug}.md`];
        if (!current) return;

        let cancelled = false;
        current().then(mod => {
            if (!cancelled) setHtml(mod.default);
        });
        return () => {
            cancelled = true;
        };
    }, [slug]);

    useEffect(() => {
        document.title = post ? `kotleni — ${post.title}` : 'kotleni';
    }, [post]);

    if (!post || !loader) {
        return <NotFoundPage />;
    }

    if (html === undefined) {
        return <div className="docs-dim">{f.text_1 ?? 'loading...'}</div>;
    }

    const sections: VunoraSectionMap = {
      section: (_f) => (
        /* vunora-anchor: div[1]/div[0] */
        <div className="docs-post-meta">
                <span />
                <time dateTime={post.publishedAt} className="docs-dim">
                    {dateFormatter.format(new Date(post.publishedAt))}
                </time>
            </div>
      ),
      panel: (_f) => (
        /* vunora-anchor: div[1]/panel[0] */
        <Panel title={post.url}>
                <div
                    className="docs-prose"
                    dangerouslySetInnerHTML={{__html: html}}
                />
            </Panel>
      ),
    }
    return (
        <div>
            <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['section', 'panel']} />
        </div>
    );
}
