import { Button } from '@patternfly/react-core';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { DataSource, PacketLoss, RecordType } from '../../model/flow-query';
import { useOutsideClickEvent } from '../../utils/outside-hook';
import './query-options-dropdown.css';
import { QueryOptionsPanel } from './query-options-panel';

export interface QueryOptionsProps {
  recordType: RecordType;
  setRecordType: (recordType: RecordType) => void;
  dataSource: DataSource;
  setDataSource: (dataSource: DataSource) => void;
  allowLoki: boolean;
  allowProm: boolean;
  allowFlow: boolean;
  allowConnection: boolean;
  allowPktDrops: boolean;
  useTopK: boolean;
  limit: number;
  setLimit: (limit: number) => void;
  packetLoss: PacketLoss;
  setPacketLoss: (pl: PacketLoss) => void;
}

export const QueryOptionsDropdown: React.FC<QueryOptionsProps> = props => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const [isOpen, setOpen] = React.useState<boolean>(false);

  const ref = useOutsideClickEvent(() => setOpen(false));

  return (
    <div id="query-options-dropdown-container" data-test="query-options-dropdown-container" ref={ref}>
      <div>
        <Button variant="link" onClick={() => setOpen(!isOpen)} data-test="query-options-dropdown">
          {t('Query options')}
        </Button>
        {isOpen && (
          <div id="query-options-popper" className="pf-v6-c-menu" role="dialog">
            <QueryOptionsPanel {...props} />
          </div>
        )}
      </div>
    </div>
  );
};

export default QueryOptionsDropdown;
