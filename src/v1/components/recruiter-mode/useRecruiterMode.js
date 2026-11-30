import { useState, useEffect } from 'react';
import { directEmail } from '../../../data/contact';
import { updateDocumentMetadata, generateRecruiterSchema } from '../../../utils/seo';
import { siteConfig } from '../../../config/site';

export const useRecruiterMode = (language) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Dynamic SEO metadata on route mount
  useEffect(() => {
    const isId = language === 'id';
    const title = isId
      ? `Mode Rekruter & Ringkasan Eksekutif | ${siteConfig.name}`
      : `Recruiter Mode & Executive Summary | ${siteConfig.name}`;
    const description = isId
      ? `Ringkasan profesional profil rekayasa perangkat lunak, riwayat pendidikan formal, pengalaman kerja terverifikasi (PT. AMA Salam Indonesia), keahlian teknis, dan proyek unggulan ${siteConfig.name}.`
      : `A concise professional overview of software engineering qualifications, formal education, verified work experience (PT. AMA Salam Indonesia), technical skills, and selected projects by ${siteConfig.name}.`;

    updateDocumentMetadata({
      title,
      description,
      canonicalPath: '/recruiter',
      ogTitle: title,
      ogDescription: description,
      ogImage: '/portfolio.png',
      ogType: 'profile',
      schemaData: generateRecruiterSchema(language),
      lang: language,
    });
  }, [language]);

  const copyEmailToClipboard = () => {
    if (!navigator?.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(directEmail)
      .then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2200);
      })
      .catch(() => {});
  };

  return {
    copiedEmail,
    copyEmailToClipboard,
  };
};
