/**
 * Official Site Configuration for APPEEREO MARKETING
 * Centralized brand constants, endpoints, social profiles, and integration metadata.
 */

export const SITE_CONFIG = {
  brandName: 'APPEEREO MARKETING',
  tagline: 'Make your brand impossible to ignore.',
  description:
    'Appeereo Marketing is a premier digital marketing agency specializing in Search Engine Optimization (SEO), Social Media Marketing, High-Speed Website Development, Graphic Design & Branding, Digital Advertising, and Content Marketing.',

  // Official Communication Channels
  phone: {
    display: '+91 81071 90955',
    tel: '+918107190955',
  },
  whatsapp: {
    number: '918107190955',
    display: '+91 81071 90955',
    defaultMessage:
      'Hello Appeereo Marketing! I visited your website and would like to enquire about growing my brand.',
  },
  email: {
    address: 'sakshamffdl@gmail.com',
    display: 'sakshamffdl@gmail.com',
  },

  // Official Business Location Configuration (Clearly labelled placeholder & operations base)
  location: {
    title: 'Appeereo Marketing Operational Studio',
    subtitle: 'Strategic Digital Operations & Creative Lab',
    addressLine1: 'Appeereo Creative & Growth Hub',
    addressLine2: 'Rajasthan / Delhi NCR Operations Hub, India',
    country: 'India',
    isConfigured: true,
    // Embed map coordinate query for safe responsive display
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113911.23237197072!2d75.7196024467554!3d26.885141695420956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1709299400000!5m2!1sen!2sin',
    directMapUrl: 'https://maps.google.com/?q=Jaipur+Rajasthan+India',
  },

  // Official Social Media Profiles (Active links & configuration placeholders)
  socialLinks: [
    {
      name: 'LinkedIn',
      handle: '@appeereo-marketing',
      url: 'https://www.linkedin.com/company/appeereo-marketing',
      isPlaceholder: false,
    },
    {
      name: 'Instagram',
      handle: '@appeereo.marketing',
      url: 'https://www.instagram.com/appeereo.marketing',
      isPlaceholder: false,
    },
    {
      name: 'Facebook',
      handle: 'Appeereo Marketing Official',
      url: 'https://www.facebook.com/appeereomarketing',
      isPlaceholder: false,
    },
    {
      name: 'X (Twitter)',
      handle: '@appeereo',
      url: 'https://x.com/appeereo',
      isPlaceholder: false,
    },
    {
      name: 'YouTube',
      handle: '@appeereomarketing',
      url: 'https://youtube.com/@appeereomarketing',
      isPlaceholder: false,
    },
  ],

  // Google Sheets Apps Script Web App Integration
  googleSheets: {
    webAppUrl:
      'https://script.google.com/macros/s/AKfycbzS4xucC4aP471j7quEx_OQz6L8IhIDGCIGOISrrqdaeEAJOAvKiMBNoXfzI0zazGMA/exec',
    scriptCode: `/**
 * Appeereo Marketing - Google Apps Script Web App Handler
 * Paste this in script.google.com associated with your Google Sheet.
 * Deploy as Web App -> Execute as 'Me' -> Who has access: 'Anyone'.
 */
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Auto-create header if empty
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Timestamp",
        "Full Name",
        "Email Address",
        "Mobile Number",
        "Service Needed",
        "Estimated Budget",
        "Website URL",
        "Project Message / Scope",
        "Submission Source"
      ]);
      sheet.getRange(1, 1, 1, 9)
        .setFontWeight("bold")
        .setBackground("#0870D5")
        .setFontColor("#FFFFFF");
      sheet.setFrozenRows(1);
    }
    
    var params = e.parameter || {};
    var timestamp = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
    
    sheet.appendRow([
      timestamp,
      params.name || "",
      params.email || "",
      params.mobile || params.phone || "",
      params.service || "",
      params.budget || "Not specified",
      params.website || params.websiteUrl || "Not specified",
      params.message || "",
      params.source || "Website Form"
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      result: "success",
      message: "Lead recorded in Google Sheets successfully"
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      result: "error",
      error: err.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}`,
  },
};
