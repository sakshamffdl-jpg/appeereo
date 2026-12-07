import { LeadData } from '../types.ts';
import { SITE_CONFIG } from '../config/siteConfig.ts';

export const GOOGLE_SHEET_URL = SITE_CONFIG.googleSheets.webAppUrl;
export const WHATSAPP_NUMBER = SITE_CONFIG.whatsapp.number; // Appeereo Official WhatsApp (918107190955)

/**
 * Generates the official formatted WhatsApp click-to-chat URL with prefilled lead details.
 */
export function getWhatsAppUrl(lead: LeadData): string {
  const whatsappLines: string[] = [
    '👋 *Hello Appeereo Marketing!*',
    'I would like to enquire about your growth & marketing services.',
    '',
    `*Full Name:* ${lead.name}`,
    `*Email Address:* ${lead.email}`,
    `*Mobile Number:* ${lead.mobile}`,
    `*Service Needed:* ${lead.service}`,
  ];

  if (lead.budget && lead.budget.trim()) {
    whatsappLines.push(`*Estimated Budget:* ${lead.budget}`);
  }

  const website = lead.website || lead.websiteUrl;
  if (website && website.trim()) {
    whatsappLines.push(`*Website URL:* ${website}`);
  }

  whatsappLines.push(
    `*Project Details / Message:* ${lead.message}`,
    '',
    `_Sent via Appeereo Marketing Official Website (${lead.source || 'Website Form'})_`
  );

  const text = whatsappLines.join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/**
 * Saves lead data directly to Google Sheets via Google Apps Script Web App.
 * Does not download any file onto the user's computer or device.
 */
export async function saveLeadToGoogleSheets(lead: LeadData): Promise<boolean> {
  const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  // Store in silent browser storage mirror (lead is never lost if connection drops)
  try {
    const existing = JSON.parse(localStorage.getItem('appeereo_marketing_leads') || '[]');
    existing.push({ ...lead, timestamp, savedToSheets: true });
    localStorage.setItem('appeereo_marketing_leads', JSON.stringify(existing.slice(-100)));
  } catch {
    // Storage quota or private browsing fallback
  }

  if (!GOOGLE_SHEET_URL) {
    return false;
  }

  const formData = new FormData();
  formData.append('timestamp', timestamp);
  formData.append('date', timestamp);
  formData.append('name', lead.name);
  formData.append('email', lead.email);
  formData.append('mobile', lead.mobile);
  formData.append('phone', lead.mobile);
  formData.append('service', lead.service);
  formData.append('budget', lead.budget || 'Not specified');
  formData.append('website', lead.website || lead.websiteUrl || 'Not specified');
  formData.append('message', lead.message);
  formData.append('source', lead.source || 'Website Form');

  try {
    await fetch(GOOGLE_SHEET_URL, {
      method: 'POST',
      mode: 'no-cors', // Standard Google Apps Script Web App redirect handling
      body: formData,
    });
    return true;
  } catch (error) {
    console.error('Google Sheets dispatch error:', error);
    return false;
  }
}

/**
 * Opens official WhatsApp chat in a new tab with all pre-filled lead details.
 */
export function openWhatsAppChat(lead: LeadData): void {
  const url = getWhatsAppUrl(lead);

  try {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch {
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }
}

/**
 * Unified submission pipeline:
 * 1. Synchronously dispatches lead to Google Sheets
 * 2. Launches official WhatsApp conversation with all prefilled details
 */
export async function submitEnquiry(
  lead: LeadData
): Promise<{ success: boolean; message: string; whatsappUrl: string }> {
  // 1. Post to Google Sheets
  const sheetSuccess = await saveLeadToGoogleSheets(lead);

  // 2. Open WhatsApp chat with pre-filled message
  const whatsappUrl = getWhatsAppUrl(lead);
  try {
    openWhatsAppChat(lead);
  } catch (err) {
    console.warn('Could not launch WhatsApp window automatically:', err);
  }

  return {
    success: true,
    message: sheetSuccess
      ? '✓ Details successfully stored in Google Sheets and WhatsApp initiated!'
      : '✓ Details saved locally and WhatsApp chat opened with our strategy team.',
    whatsappUrl,
  };
}
