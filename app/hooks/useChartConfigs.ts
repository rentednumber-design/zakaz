'use client';

import { useState, useEffect } from 'react';
import { getChartConfigs, getChartConfig, ChartConfig } from '@/app/actions/chartActions';

export function useChartConfigs() {
  const [configs, setConfigs] = useState<Record<string, ChartConfig>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadConfigs = async () => {
      try {
        const configsList = await getChartConfigs();
        const configMap = configsList.reduce((acc, config) => {
          acc[config.chart_type] = config;
          return acc;
        }, {} as Record<string, ChartConfig>);
        setConfigs(configMap);
      } catch (error) {
        console.error('Error loading chart configs:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadConfigs();
  }, []);

  const getConfig = async (chartType: string): Promise<ChartConfig | null> => {
    if (configs[chartType]) return configs[chartType];
    
    try {
      const config = await getChartConfig(chartType);
      if (config) {
        setConfigs(prev => ({
          ...prev,
          [chartType]: config
        }));
      }
      return config;
    } catch (error) {
      console.error(`Error getting config for ${chartType}:`, error);
      return null;
    }
  };

  return {
    configs,
    getConfig,
    isLoading
  };
}
