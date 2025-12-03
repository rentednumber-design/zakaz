'use server';

import { supabase } from '@/app/lib/SupabaseClient';
import { supabaseAdmin } from '@/app/lib/SupabaseAdminClient';

export interface ChartData {
  lineData: Array<{ name: string; value: number }>;
  barData: Array<{ name: string; value: number }>;
}

export interface ChartConfig {
  id?: string;
  chart_type: string;
  display_name: string;
  description?: string;
  website_name?: string;
  website_logo_url?: string;
  created_at?: string;
  updated_at?: string;
}

interface ChartDataDB {
  id: string;
  chart_type: 'line' | 'bar';
  name: string;
  value: number;
  created_at: string;
  updated_at: string;
}

const defaultChartData: ChartData = {
  lineData: [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 900 },
  ],
  barData: [
    { name: 'Product A', value: 400 },
    { name: 'Product B', value: 300 },
    { name: 'Product C', value: 600 },
    { name: 'Product D', value: 200 },
    { name: 'Product E', value: 500 },
  ]
};

export async function getChartData(): Promise<ChartData> {
  try {
    // Fetch all chart data from Supabase
    const { data, error } = await supabase
      .from('chart_data')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;

    // If no data exists, return default data
    if (!data || data.length === 0) {
      // Save default data to Supabase
      await saveDefaultChartData();
      return defaultChartData;
    }

    // Transform the data into the expected format
    const result: ChartData = {
      lineData: [],
      barData: []
    };

    data.forEach((item: ChartDataDB) => {
      if (item.chart_type === 'line') {
        result.lineData.push({
          name: item.name,
          value: item.value
        });
      } else if (item.chart_type === 'bar') {
        result.barData.push({
          name: item.name,
          value: item.value
        });
      }
    });

    return result;
  } catch (error) {
    console.error('Error fetching chart data:', error);
    return defaultChartData;
  }
}

async function saveDefaultChartData() {
  const allData = [
    ...defaultChartData.lineData.map(item => ({
      chart_type: 'line' as const,
      name: item.name,
      value: item.value
    })),
    ...defaultChartData.barData.map(item => ({
      chart_type: 'bar' as const,
      name: item.name,
      value: item.value
    }))
  ];

  const { error } = await supabase
    .from('chart_data')
    .insert(allData);

  if (error) {
    console.error('Error saving default chart data:', error);
  }
}

// Chart Configurations
export async function getChartConfigs(): Promise<ChartConfig[]> {
  try {
    const { data, error } = await supabase
      .from('chart_configs')
      .select('*')
      .order('chart_type', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching chart configs:', error);
    return [];
  }
}

export async function getChartConfig(chartType: string): Promise<ChartConfig | null> {
  try {
    const { data, error } = await supabase
      .from('chart_configs')
      .select('*')
      .eq('chart_type', chartType)
      .single();

    if (error) {
      if (error.code === 'PGRST116') { // No rows returned
        return null;
      }
      throw error;
    }
    return data;
  } catch (error) {
    console.error(`Error fetching config for chart type ${chartType}:`, error);
    return null;
  }
}

export async function saveChartConfig(config: Omit<ChartConfig, 'id' | 'created_at' | 'updated_at'>): Promise<ChartConfig | null> {
  try {
    const { data, error } = await supabaseAdmin
      .from('chart_configs')
      .upsert({
        ...config,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error saving chart config:', error);
    return null;
  }
}

export async function updateChartData(newData: ChartData): Promise<{ success: boolean }> {
  try {
    // Delete existing records by chart type to avoid UUID constraint issues
    const { error: deleteLineError } = await supabaseAdmin
      .from('chart_data')
      .delete()
      .eq('chart_type', 'line');

    if (deleteLineError) throw deleteLineError;

    const { error: deleteBarError } = await supabaseAdmin
      .from('chart_data')
      .delete()
      .eq('chart_type', 'bar');

    if (deleteBarError) throw deleteBarError;

    // Prepare data for insertion
    const allData = [
      ...newData.lineData.map(item => ({
        chart_type: 'line' as const,
        name: item.name,
        value: item.value
      })),
      ...newData.barData.map(item => ({
        chart_type: 'bar' as const,
        name: item.name,
        value: item.value
      }))
    ];

    // Insert new data using admin client
    const { error: insertError } = await supabaseAdmin
      .from('chart_data')
      .insert(allData);

    if (insertError) throw insertError;

    return { success: true };
  } catch (error) {
    console.error('Error updating chart data:', error);
    return { success: false };
  }
}
