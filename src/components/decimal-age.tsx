import {useEffect, useState} from 'react';
import { fetchSharedBlock, useSharedFields } from '../lib/vunora';
import { fetchPage, useVunoraEditScope } from '../lib/vunora';

interface DecimalAgeProps {
    birthDate: string;
}

export const DecimalAge = ({birthDate}: DecimalAgeProps) => {
  const { data: cmsPage } = fetchPage('root-page');
  useVunoraEditScope(cmsPage, "src/components/decimal-age.tsx");
  const sb = fetchSharedBlock('4fd7eee801f31fdd');
  const f = useSharedFields(sb.data);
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

    return <span title={f.span_title_1 ?? 'Detailed age as decimal number.'}>{age}</span>;
};
