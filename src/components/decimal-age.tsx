import {useEffect, useState} from 'react';
import { fetchPage, useFields, useVunoraEditScope } from '../lib/vunora';

interface DecimalAgeProps {
    birthDate: string;
}

export const DecimalAge = ({birthDate}: DecimalAgeProps) => {
  const { data: cmsPage } = fetchPage('root-page');
  const f = useFields(cmsPage);
  useVunoraEditScope(cmsPage, "src/components/decimal-age.tsx");
    const [age, setAge] = useState<string | null>(null);

    useEffect(() => {
        const ONE_YEAR_IN_MS = 31556952000;

        const calculateAge = () => {
            const now = new Date().getTime();
            const birth = new Date(birthDate).getTime();
            const diff = now - birth;

            const exactAge = diff / ONE_YEAR_IN_MS;
            setAge(exactAge.toFixed(9));
        };

        calculateAge();

        const intervalId = setInterval(calculateAge, 1000);

        return () => clearInterval(intervalId);
    }, [birthDate]);

    if (!age) return null;

    return <span title={f.decimal_age_span_title_1 ?? 'Detailed age as decimal number.'}>{age}</span>;
};
