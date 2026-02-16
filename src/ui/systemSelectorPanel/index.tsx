import { Container, Dropdown } from '@/ui';

import styles from './style.module.scss';

type SystemSelectorPanelProps = {
  system: string;
  setSystem: (value: string) => void;
};

export const SystemSelectorPanel = ({
  system,
  setSystem,
}: SystemSelectorPanelProps) => {
  return (
    <Container>
      <div className={styles.systemSelectorPanel}>
        <label>System</label>
        <Dropdown
          value={system}
          onChange={setSystem}
          options={[
            { value: '2/3', label: '2 from 3' },
            { value: '3/4', label: '3 from 4' },
            { value: '4/5', label: '4 from 5' },
          ]}
        />
      </div>
    </Container>
  );
};
