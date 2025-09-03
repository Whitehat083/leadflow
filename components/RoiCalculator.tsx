import React, { useState, useMemo } from 'react';
import { Lead } from '../types';
import LeadForm from './LeadForm';
import Input from './common/Input';
import Card from './common/Card';
import { useLanguage } from '../contexts/LanguageContext';

interface RoiCalculatorProps {
    onLeadSubmit: (lead: Omit<Lead, 'id' | 'source' | 'createdAt'>, source: string) => Promise<boolean>;
}

const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onLeadSubmit }) => {
  const [investment, setInvestment] = useState('5000');
  const [leads, setLeads] = useState('100');
  const [conversionRate, setConversionRate] = useState('10');
  const [avgSaleValue, setAvgSaleValue] = useState('2000');
  const { t } = useLanguage();

  const { roi, profit, revenue } = useMemo(() => {
    const numInvestment = parseFloat(investment) || 0;
    const numLeads = parseInt(leads, 10) || 0;
    const numConversionRate = parseFloat(conversionRate) / 100 || 0;
    const numAvgSaleValue = parseFloat(avgSaleValue) || 0;

    if (numInvestment === 0) return { roi: 0, profit: 0, revenue: 0 };

    const numCustomers = numLeads * numConversionRate;
    const totalRevenue = numCustomers * numAvgSaleValue;
    const totalProfit = totalRevenue - numInvestment;
    const calculatedRoi = (totalProfit / numInvestment) * 100;

    return {
      roi: isNaN(calculatedRoi) ? 0 : calculatedRoi,
      profit: isNaN(totalProfit) ? 0 : totalProfit,
      revenue: isNaN(totalRevenue) ? 0 : totalRevenue
    };
  }, [investment, leads, conversionRate, avgSaleValue]);

  const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <Card title={t('roi_card_title')} description={t('roi_card_description')}>
            <div className="space-y-4">
                <Input name="investment" label={t('roi_label_investment')} type="number" value={investment} onChange={e => setInvestment(e.target.value)} placeholder="e.g., 5000" />
                <Input name="leads" label={t('roi_label_leads')} type="number" value={leads} onChange={e => setLeads(e.target.value)} placeholder="e.g., 100" />
                <Input name="conversionRate" label={t('roi_label_conversion')} type="number" value={conversionRate} onChange={e => setConversionRate(e.target.value)} placeholder="e.g., 10" />
                <Input name="avgSaleValue" label={t('roi_label_sale_value')} type="number" value={avgSaleValue} onChange={e => setAvgSaleValue(e.target.value)} placeholder="e.g., 2000" />
            </div>
        </Card>
      
      <div>
        <div className="bg-gradient-to-br from-primary-dark to-background p-8 rounded-xl shadow-lg border border-white/10 space-y-6">
            <h3 className="text-2xl font-bold text-center text-white">{t('roi_results_title')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                <div>
                    <p className="text-lg text-neutral-300">{t('roi_results_revenue')}</p>
                    <p className="text-4xl font-extrabold text-white">{formatCurrency(revenue)}</p>
                </div>
                <div>
                    <p className="text-lg text-neutral-300">{t('roi_results_profit')}</p>
                    <p className="text-4xl font-extrabold text-white">{formatCurrency(profit)}</p>
                </div>
            </div>
            <div className="text-center pt-4">
                <p className="text-xl text-neutral-300">{t('roi_results_roi')}</p>
                <p className={`text-6xl font-extrabold ${roi >= 0 ? 'text-accent' : 'text-red-400'}`} style={{textShadow: roi >= 0 ? '0 0 15px #00FFFF' : '0 0 15px #FF0000' }}>
                    {roi.toFixed(1)}%
                </p>
            </div>
        </div>
      </div>
      
      <div className="lg:col-span-2 mt-8">
        <LeadForm 
            source="ROI Calculator"
            onLeadSubmit={onLeadSubmit}
            title={t('roi_form_title')}
            description={t('roi_form_description')}
        />
      </div>
    </div>
  );
};

export default RoiCalculator;