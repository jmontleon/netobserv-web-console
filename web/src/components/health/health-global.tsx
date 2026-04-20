import {
  Bullseye,
  EmptyState,
  Grid,
  GridItem,
  Content,
  ContentVariants
} from '@patternfly/react-core';
import { CheckCircleIcon } from '@patternfly/react-icons';
import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { HealthCard } from './health-card';
import { getAllHealthItems, HealthStat } from './health-helper';
import { RuleDetails } from './rule-details';

export interface HealthGlobalProps {
  info: HealthStat;
  isDark: boolean;
}

export const HealthGlobal: React.FC<HealthGlobalProps> = ({ info, isDark }) => {
  const { t } = useTranslation('plugin__netobserv-plugin');
  const all = getAllHealthItems(info);

  return (
    <>
      <Content>
        <Content component={ContentVariants.h3}>{t('Global rule violations')}</Content>
      </Content>
      {all.length === 0 ? (
        <Bullseye>
          <EmptyState  headingLevel="h2" icon={CheckCircleIcon}  titleText={t('No violations found')}>
            </EmptyState>
        </Bullseye>
      ) : (
        <Grid hasGutter>
          {/* Unified card row */}
          <GridItem span={12}>
            <HealthCard isDark={isDark} resourceHealth={info} isSelected={false} />
          </GridItem>
          {/* Table row */}
          <GridItem span={12}>
            <RuleDetails kind={'Global'} resourceHealth={info} />
          </GridItem>
        </Grid>
      )}
    </>
  );
};
