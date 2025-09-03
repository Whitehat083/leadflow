import React from 'react';
import { Lead } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import { useLanguage } from '../contexts/LanguageContext';

interface AdminDashboardProps {
  leads: Lead[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ leads }) => {
  const { t } = useLanguage();
  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">{t('admin_title')}</h2>
          <p className="text-neutral-400">
            {t('admin_lead_count', { count: leads.length })}
          </p>
        </div>
        <Button disabled={leads.length === 0}>{t('admin_export_button')}</Button>
      </div>

      {leads.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-neutral-300">
            <thead className="text-xs text-primary-light uppercase bg-white/5">
              <tr>
                <th scope="col" className="px-6 py-3">{t('admin_table_date')}</th>
                <th scope="col" className="px-6 py-3">{t('admin_table_name')}</th>
                <th scope="col" className="px-6 py-3">{t('admin_table_contact')}</th>
                <th scope="col" className="px-6 py-3">{t('admin_table_company')}</th>
                <th scope="col" className="px-6 py-3">{t('admin_table_interest')}</th>
                <th scope="col" className="px-6 py-3">{t('admin_table_source')}</th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id} className="border-b border-white/10 hover:bg-white/5">
                  <td className="px-6 py-4">{lead.createdAt.toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-medium text-white">{lead.name}</td>
                  <td className="px-6 py-4">
                    <div>{lead.email}</div>
                    <div>{lead.whatsapp}</div>
                  </td>
                  <td className="px-6 py-4">{lead.company}</td>
                  <td className="px-6 py-4">{lead.interest}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium text-accent bg-accent/20 rounded-full">
                      {lead.source}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 border-2 border-dashed border-white/20 rounded-lg">
          <svg className="mx-auto h-12 w-12 text-neutral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2z" />
          </svg>
          <h3 className="mt-2 text-sm font-medium text-white">{t('admin_empty_title')}</h3>
          <p className="mt-1 text-sm text-neutral-400">{t('admin_empty_subtitle')}</p>
        </div>
      )}
    </Card>
  );
};

export default AdminDashboard;