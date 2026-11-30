import React, { useState } from 'react';
import { Flag, Loader2, ShieldAlert, X } from 'lucide-react';
import {
  MAX_REPORTS_BEFORE_AUTO_DELETE,
  REPORT_REASON_DEFAULT,
  REPORT_REASON_OPTIONS,
  UGC_SEO_SAFE_FOOTER_TEXT
} from '../data/communitySeeds';
import {
  useGlobalLanguage,
  TranslatedText,
  useTranslatedText
} from '../context/GlobalLanguageContext';

interface PostReportPanelProps {
  reportCount: number;
  isReporting?: boolean;
  isAdminModerator?: boolean;
  onSubmitReport: (reason: string) => Promise<void> | void;
  compactButton?: boolean;
}

const REPORT_OPTION_TRANS_MAP: Record<string, { hi: string; en: string }> = {
  'Chori Ka Hai / Ganda Hai / Copy Hai': {
    hi: 'चोरी का है / गंदा है / कॉपी है',
    en: 'Stolen / Inappropriate / Copied'
  },
  'Chori Ka Hai': {
    hi: 'चोरी का है',
    en: 'Stolen Content'
  },
  'Ganda Hai': {
    hi: 'गंदा है',
    en: 'Inappropriate'
  },
  'Copy Hai': {
    hi: 'कॉपी है',
    en: 'Copied Content'
  }
};

export const PostReportTriggerAndDrawer: React.FC<PostReportPanelProps> = ({
  reportCount,
  isReporting = false,
  isAdminModerator = false,
  onSubmitReport,
  compactButton = false
}) => {
  const { globalLanguage, isRtl } = useGlobalLanguage();
  const isHinglishMode = globalLanguage === 'default' || globalLanguage === 'hinglish';
  const [open, setOpen] = useState(false);
  const [selectedReason, setSelectedReason] = useState<string>(REPORT_REASON_DEFAULT);

  const safeCount = Math.max(0, Math.min(MAX_REPORTS_BEFORE_AUTO_DELETE, reportCount));
  const reportLabel = useTranslatedText('रिपोर्ट', 'Report');
  const adminReportLabel = useTranslatedText('एडमिन रिपोर्ट (1=हटाएँ)', 'Admin Report (1=Delete)');
  const reportReasonTitle = useTranslatedText(
    'रिपोर्ट का कारण: चोरी का है / गंदा है / कॉपी है',
    'Report Reason: Stolen / Inappropriate / Copied'
  );
  const submitReportLabel = useTranslatedText('रिपोर्ट भेजें', 'Submit Report');
  const adminDeleteLabel = useTranslatedText('1-रिपोर्ट ऑटो डिलीट', '1-Report Auto Delete');
  const reportTooltip = useTranslatedText(
    'कॉपी की गई या अनुचित पोस्ट की रिपोर्ट करें (3 रिपोर्ट = स्वतः डिलीट)',
    'Report copied or inappropriate post (3 Reports = Auto Delete)'
  );
  const adminTooltip = useTranslatedText(
    'एडमिन पावर: 1 रिपोर्ट = तुरंत स्वतः डिलीट',
    'Admin Power: 1 Report = Instant Auto Delete'
  );

  const handleConfirm = async () => {
    await onSubmitReport(selectedReason);
    setOpen(false);
  };

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="w-full">
      <div className="flex items-center justify-end">
        <button
          type="button"
          disabled={isReporting}
          onClick={() => setOpen((prev) => !prev)}
          title={
            isHinglishMode
              ? isAdminModerator
                ? 'Admin Power: 1 Report = Instant Auto Delete'
                : 'Report copied or inappropriate post (3 Reports = Auto Delete)'
              : isAdminModerator
                ? adminTooltip
                : reportTooltip
          }
          className={`${
            compactButton ? 'min-h-[42px] px-3 py-1.5 text-[14px]' : 'min-h-[46px] px-3.5 py-2 text-[15px]'
          } rounded-xl font-bold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap border ${
            open || safeCount > 0
              ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100'
              : 'bg-white text-slate-600 border-slate-200 hover:text-red-600 hover:border-red-200 hover:bg-red-50/60'
          } disabled:opacity-50`}
        >
          {isReporting ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" />
          ) : (
            <Flag className="w-4 h-4 shrink-0" />
          )}
          <span>
            {isAdminModerator
              ? isHinglishMode
                ? 'Admin Report (1=Delete)'
                : adminReportLabel
              : safeCount > 0
                ? `${isHinglishMode ? 'Report' : reportLabel} (${safeCount}/${MAX_REPORTS_BEFORE_AUTO_DELETE})`
                : isHinglishMode
                  ? 'Report'
                  : reportLabel}
          </span>
        </button>
      </div>

      {open && (
        <div className="mt-3 rounded-2xl bg-red-50/90 border border-red-200 p-3.5 sm:p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-red-800 font-extrabold text-[14px] sm:text-[15px]">
              <ShieldAlert className="w-4 h-4 shrink-0 text-red-600" />
              <span>
                {isHinglishMode ? `Report Reason: ${REPORT_REASON_DEFAULT}` : reportReasonTitle}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close report options"
              className="p-1 rounded-lg text-red-700 hover:bg-red-100 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {REPORT_REASON_OPTIONS.map((reason) => {
              const active = selectedReason === reason;
              const mapped = REPORT_OPTION_TRANS_MAP[reason];
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => setSelectedReason(reason)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl text-[13px] sm:text-[14px] font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-red-600 text-white border-red-600'
                      : 'bg-white text-slate-800 border-red-200 hover:border-red-400'
                  }`}
                >
                  {isHinglishMode || !mapped ? (
                    reason
                  ) : (
                    <TranslatedText text={mapped.hi} english={mapped.en} />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <span className="text-[12px] sm:text-[13px] font-semibold text-red-800">
              {isHinglishMode ? (
                isAdminModerator
                  ? 'Admin Mode Active: 1 Report karte hi post turant Auto-Delete ho jayegi.'
                  : `Current Reports: ${safeCount}/${MAX_REPORTS_BEFORE_AUTO_DELETE} · 3 Report aate hi post turant Auto-Delete!`
              ) : isAdminModerator ? (
                <TranslatedText
                  text="एडमिन मोड सक्रिय: 1 रिपोर्ट करते ही पोस्ट तुरंत स्वतः डिलीट हो जाएगी।"
                  english="Admin Mode Active: Post will auto-delete immediately upon 1 report."
                />
              ) : (
                <>
                  <TranslatedText
                    text={`वर्तमान रिपोर्ट: ${safeCount}/${MAX_REPORTS_BEFORE_AUTO_DELETE} · 3 रिपोर्ट पर पोस्ट तुरंत स्वतः डिलीट!`}
                    english={`Current Reports: ${safeCount}/${MAX_REPORTS_BEFORE_AUTO_DELETE} · Auto-deletes after 3 reports!`}
                  />
                </>
              )}
            </span>

            <button
              type="button"
              disabled={isReporting}
              onClick={handleConfirm}
              className="min-h-[40px] px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-[14px] font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {isReporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Flag className="w-4 h-4" />
              )}
              <span>
                {isAdminModerator
                  ? isHinglishMode
                    ? '1-Report Auto Delete'
                    : adminDeleteLabel
                  : isHinglishMode
                    ? 'Submit Report'
                    : submitReportLabel}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const UgcSeoSafeFooter: React.FC = () => {
  const { globalLanguage, isRtl } = useGlobalLanguage();
  const isHinglishMode = globalLanguage === 'default' || globalLanguage === 'hinglish';

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="px-4 sm:px-5 py-3 bg-slate-50 border-t border-slate-200/80 text-[12px] sm:text-[13px] leading-[1.6] text-slate-600 font-medium"
    >
      {isHinglishMode ? (
        UGC_SEO_SAFE_FOOTER_TEXT
      ) : (
        <TranslatedText
          text="अतिथि उपयोगकर्ता द्वारा साझा किया गया - उपयोगकर्ता की मौलिक सामग्री। यदि कॉपी हो तो कृपया रिपोर्ट करें, 3 रिपोर्ट के बाद स्वतः हटा दी जाएगी। DMCA के लिए संपर्क करें: support@zqfeelings.com"
          english={UGC_SEO_SAFE_FOOTER_TEXT}
        />
      )}
    </div>
  );
};
