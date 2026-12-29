import type {ReactNode} from 'react';
import {useEffect} from 'react';
import {DecimalAge} from '@/components/decimal-age';
import {JourneyCard} from '@/components/journey-card';
import {Panel} from '@/components/panel';
import {getKyivTimeZoneInfo} from '@/lib/utils';
import { fetchPage, useFields, useVunoraEditScope, VunoraSections, type VunoraSectionMap } from '../lib/vunora';

type DetailResolver = () => ReactNode;

interface Detail {
    title: string;
    resolver: DetailResolver;
}

interface Language {
    name: string;
    levelName: string;
}

interface Bio {
    fullName: string;
    description: string;
    details: Detail[];
    additional: string[];
    languages: Language[];
}

class BioBuilder {
    private data: Bio = {
        fullName: '',
        description: '',
        details: [],
        additional: [],
        languages: [],
    };

    base(fullName: string, description: string): this {
        this.data.fullName = fullName;
        this.data.description = description;
        return this;
    }

    detail(title: string, resolver: DetailResolver): this {
        this.data.details.push({title, resolver});
        return this;
    }

    language(name: string, levelName: string): this {
        this.data.languages.push({name, levelName});
        return this;
    }

    build(): Bio {
        return this.data;
    }
}

const bio = new BioBuilder()
    .base(
        'Viktor Varenik',
        `I like simple, efficient, open-source software, reverse engineering, and networking. Previously worked on native Android and iOS apps.`,
    )
    // .detail('Position', () => 'Open Source Contributor')
    .detail('Location', () => 'Kremenchuk, Ukraine')
    .detail('Timezone', () => getKyivTimeZoneInfo().utcOffset ?? '?')
    .detail('Age', () => <DecimalAge birthDate="2002-09-02" />)
    .detail('Devices', () => 'PC with AMD Ryzen 7 5700X, MacBook Air M1')
    .detail('OS', () => 'Arch Linux on PC, Fedora Laptop and Servers')
    .language('English', 'Upper-Intermediate (B2)')
    .language('Ukrainian', 'Native')
    .language('Russian', 'Native')
    .build();

export function RootPage() {
  const { data: cmsPage } = fetchPage('root-page');
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/routes/RootPage.tsx");
    useEffect(() => {
        document.title = 'kotleni — about';
    }, []);

    const sections: VunoraSectionMap = {
      header: (f) => (
        /* vunora-anchor: div[0]/header[0] */
        <header>
                <div className="docs-kicker">
                    <span className="docs-accent">{f.text_1 ?? 'software engineer'}</span>{' '}
                    <span>{f.text_2 ?? '@kotleni'}</span>
                </div>
                <h1 className="docs-page-title">{bio.fullName}</h1>
                <p className="docs-lead">{bio.description}</p>
            </header>
      ),
      panel: (f) => (
        /* vunora-anchor: div[0]/panel[0] */
        <Panel title={f.panel_title_1 ?? 'verbose'}>
                <dl className="docs-fields">
                    {bio.details.map(detail => (
                        <div key={detail.title} className="docs-field-row">
                            <dt className="docs-field-term">{detail.title}</dt>
                            <dd className="docs-field-desc">
                                {detail.resolver()}
                            </dd>
                        </div>
                    ))}
                </dl>
            </Panel>
      ),
      panel_2: (f) => (
        /* vunora-anchor: div[0]/panel[1] */
        <Panel title={f.panel_title_2 ?? 'languages'}>
                <div>
                    {bio.languages.map(language => (
                        <span key={language.name} className="docs-chip">
                            <b>{language.name}</b>
                            <span className="docs-dim">
                                {' :: '}
                                {language.levelName}
                            </span>
                        </span>
                    ))}
                </div>
            </Panel>
      ),
      panel_3: (f) => (
        /* vunora-anchor: div[0]/panel[2] */
        <Panel title={f.panel_title_3 ?? 'journey'}>
                <div className="docs-list">
                    <JourneyCard
                        title={f.journeycard_title_1 ?? 'Android&iOS Developer'}
                        companyTitle={f.journeycard_company_title_1 ?? 'AppLead Pro & VIPAPP & Gravity'}
                        companyUrl={undefined}
                        workingDates={f.journeycard_working_dates_1 ?? 'jan 2019 - dec 2024'}
                        description={f.journeycard_description_1 ?? 'For more than four years, I was deeply immersed in native mobile development. This foundational chapter of my career was spent building, launching, and maintaining robust applications for both Android (Kotlin) and iOS (Swift).'}
                    />
                    <JourneyCard
                        title={f.journeycard_title_2 ?? 'Full-stack Developer'}
                        companyTitle={f.journeycard_company_title_2 ?? 'Freelance'}
                        companyUrl={undefined}
                        workingDates={f.journeycard_working_dates_2 ?? 'nov 2024 - now'}
                        description={f.journeycard_description_2 ?? 'As a freelance developer, I take full ownership of building modern web applications. I use a powerful stack including React, Node.js, and TypeScript to deliver production-ready code for my clients.'}
                    />
                    <JourneyCard
                        title={f.journeycard_title_3 ?? 'React Developer'}
                        companyTitle={f.journeycard_company_title_3 ?? 'Intetics Team'}
                        companyUrl="https://intetics.com/"
                        workingDates={f.journeycard_working_dates_3 ?? 'nov 2024 - now'}
                        description={f.journeycard_description_3 ?? 'Developing responsive web applications for various clients using React and Next.js. Focused mostly on front-end (mobile-first), integration with APIs, state management, and performance optimization.'}
                    />
                </div>
            </Panel>
      ),
    }
    return (
        <div>
            <VunoraSections page={cmsPage} fields={f} sections={sections} fallback={['header', 'panel', 'panel_2', 'panel_3']} />
        </div>
    );
}
