import React, { useState } from 'react';
import { HEARTFELT_PRAYERS, HeartfeltPrayer } from '../data/heartfeltPrayersData';
import { 
  Heart, 
  Sparkles, 
  Copy, 
  Check, 
  Share2, 
  Volume2, 
  Flower2, 
  CheckCircle2, 
  ChevronRight,
  Sun,
  Smile
} from 'lucide-react';
import { BabyFaceIcon } from './BabyIllustrations';

interface HeartfeltPrayersSectionProps {
  justFinishedBreathing?: boolean;
}

export const HeartfeltPrayersSection: React.FC<HeartfeltPrayersSectionProps> = ({
  justFinishedBreathing = false
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'promil' | 'mengandung'>('mengandung');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedPrayerId, setSelectedPrayerId] = useState<string>('doa-hamil-1');
  
  // Stored state for "Aamiin" interactions
  const [aamiinCounts, setAamiinCounts] = useState<{ [id: string]: number }>(() => {
    try {
      const saved = localStorage.getItem('ezplan_prayer_aamiin_counts');
      return saved ? JSON.parse(saved) : {
        'doa-promil-1': 148,
        'doa-promil-2': 112,
        'doa-promil-3': 95,
        'doa-hamil-1': 234,
        'doa-hamil-2': 187,
        'doa-hamil-3': 312,
        'doa-hamil-4': 143,
      };
    } catch {
      return {
        'doa-promil-1': 148,
        'doa-promil-2': 112,
        'doa-promil-3': 95,
        'doa-hamil-1': 234,
        'doa-hamil-2': 187,
        'doa-hamil-3': 312,
        'doa-hamil-4': 143,
      };
    }
  });

  const [hasAamiinList, setHasAamiinList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ezplan_prayer_user_aamiin');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const handleAamiin = (id: string) => {
    if (hasAamiinList.includes(id)) {
      // already aamiin
      return;
    }
    const updatedList = [...hasAamiinList, id];
    setHasAamiinList(updatedList);
    const updatedCounts = {
      ...aamiinCounts,
      [id]: (aamiinCounts[id] || 100) + 1
    };
    setAamiinCounts(updatedCounts);
    try {
      localStorage.setItem('ezplan_prayer_user_aamiin', JSON.stringify(updatedList));
      localStorage.setItem('ezplan_prayer_aamiin_counts', JSON.stringify(updatedCounts));
    } catch (e) {
      console.error(e);
    }
  };

  const handleCopyPrayer = (prayer: HeartfeltPrayer) => {
    const textToCopy = `🕊️ *${prayer.title.toUpperCase()}*\n_${prayer.audienceLabel}_\n\n${prayer.prayerText}\n\n💡 *Pesan Penyejuk:* ${prayer.whisperTip}\n\n— Dari Playbook Teman Kehamilan`;
    
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(textToCopy)
        .then(() => {
          setCopiedId(prayer.id);
          setTimeout(() => setCopiedId(null), 2500);
        })
        .catch(() => {
          setCopiedId(prayer.id);
          setTimeout(() => setCopiedId(null), 2500);
        });
    } else {
      setCopiedId(prayer.id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  const currentCategoryPrayers = HEARTFELT_PRAYERS.filter(
    (p) => p.category === selectedCategory
  );

  const activePrayer = 
    currentCategoryPrayers.find((p) => p.id === selectedPrayerId) || 
    currentCategoryPrayers[0];

  const handleSwitchCategory = (cat: 'promil' | 'mengandung') => {
    setSelectedCategory(cat);
    const firstOfCat = HEARTFELT_PRAYERS.find((p) => p.category === cat);
    if (firstOfCat) {
      setSelectedPrayerId(firstOfCat.id);
    }
  };

  return (
    <section id="doa-menyentuh-hati" className="space-y-6 pt-2">
      {/* Post-Breathing Serene Banner */}
      {justFinishedBreathing && (
        <div className="bg-gradient-to-r from-[#F4F8F3] via-[#E7EFE4] to-[#F4F8F3] p-4 sm:p-5 rounded-2xl border-2 border-[#D2E4CE] shadow-xs flex items-center gap-3 animate-fadeIn">
          <div className="w-10 h-10 rounded-full bg-[#3D5C37] text-white flex items-center justify-center shrink-0 shadow-2xs">
            <Sparkles className="w-5 h-5" />
          </div>
          <div className="space-y-0.5">
            <h4 className="text-xs sm:text-sm font-black text-[#1A1112]">
              Napasmu Kini Terasa Lebih Ringan dan Hening...
            </h4>
            <p className="text-xs text-[#3D5C37] font-medium leading-relaxed">
              Duduklah santai, letakkan telapak tanganmu di atas dada atau perut, lalu resapilah untaian doa hangat di bawah ini dengan segenap cinta.
            </p>
          </div>
        </div>
      )}

      {/* Main Container */}
      <div className="bg-gradient-to-br from-[#FFFDFD] via-[#FFF9F6] to-[#FAF4EF] p-6 sm:p-8 md:p-10 rounded-3xl border-2 border-[#EADDDD] shadow-sm space-y-8 relative overflow-hidden">
        {/* Soft Background Accents */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#F8E3E5]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E7EFE4]/40 rounded-full blur-3xl pointer-events-none" />

        {/* Header Title Section */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#EADDDD]/80 pb-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF0F2] text-[#9B414C] text-[11px] font-black uppercase tracking-wider border border-[#F8D2D6]">
              <Heart className="w-3.5 h-3.5 fill-[#9B414C] text-[#9B414C]" />
              <span>DOA & PELUK HANGAT SETELAH BERNAPAS</span>
            </div>
            <h3 className="ad-title text-2xl sm:text-3xl font-black text-[#1A1112] tracking-tight">
              Pesan Doa Menyentuh Hati
            </h3>
            <p className="text-xs sm:text-sm text-[#524446] font-medium leading-relaxed">
              Ditulis dengan bahasa yang tulus dan mengalir dari lubuk hati terdalam—untuk menemani jiwa yang sedang berikhtiar menanti buah hati maupun yang sedang menjaga janin agar tumbuh sehat dan persalinan diberi kelancaran.
            </p>
          </div>

          {/* Category Switcher Pill Tabs */}
          <div className="bg-white/90 p-1.5 rounded-2xl border-2 border-[#EADDDD] flex items-center gap-1 shrink-0 self-start md:self-auto shadow-2xs">
            <button
              onClick={() => handleSwitchCategory('promil')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                selectedCategory === 'promil'
                  ? 'bg-[#703565] text-white shadow-xs'
                  : 'text-[#703565] hover:bg-[#FAF2F9]'
              }`}
            >
              <span>🌱</span>
              <span>Sedang Promil</span>
            </button>
            <button
              onClick={() => handleSwitchCategory('mengandung')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 cursor-pointer ${
                selectedCategory === 'mengandung'
                  ? 'bg-[#9B414C] text-white shadow-xs'
                  : 'text-[#9B414C] hover:bg-[#FFF0F2]'
              }`}
            >
              <span>🤰</span>
              <span>Sedang Mengandung</span>
            </button>
          </div>
        </div>

        {/* Content Layout: Prayer Selection Sidebar + Active Prayer Reader Card */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: List of Prayers in this Category */}
          <div className="lg:col-span-4 space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-black uppercase tracking-wider text-[#776B6D]">
                Pilihan Untaian Doa ({currentCategoryPrayers.length})
              </span>
              <span className="text-[11px] text-[#9B414C] font-bold">
                {selectedCategory === 'promil' ? 'Fase Promil Bahagia' : 'Fase Hamil & Lahir'}
              </span>
            </div>

            <div className="space-y-2">
              {currentCategoryPrayers.map((prayer, idx) => {
                const isSelected = prayer.id === activePrayer.id;
                const isAamiin = hasAamiinList.includes(prayer.id);
                return (
                  <button
                    key={prayer.id}
                    onClick={() => setSelectedPrayerId(prayer.id)}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-white border-[#B9626D] shadow-sm ring-2 ring-[#F8E3E5]'
                        : 'bg-white/80 border-[#EADDDD] hover:bg-white hover:border-[#D9828B]'
                    }`}
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-[#FAF4EF] text-[#8C633D]">
                          Doa #{idx + 1}
                        </span>
                        <span className="text-[11px] font-bold text-[#776B6D] line-clamp-1">
                          {prayer.audienceLabel}
                        </span>
                      </div>
                      <h4 className={`text-xs sm:text-sm font-black leading-snug line-clamp-2 ${
                        isSelected ? 'text-[#9B414C]' : 'text-[#1A1112]'
                      }`}>
                        {prayer.title}
                      </h4>
                      {isAamiin && (
                        <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#3D5C37] pt-0.5">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Sudah Diaminkan</span>
                        </div>
                      )}
                    </div>

                    <ChevronRight className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                      isSelected ? 'text-[#9B414C] translate-x-0.5' : 'text-[#A09395]'
                    }`} />
                  </button>
                );
              })}
            </div>

            {/* Comforting Thought Quote */}
            <div className="p-4 rounded-2xl bg-[#FFF9F0] border border-[#F5E3CE] space-y-1.5 text-xs text-[#524446]">
              <div className="flex items-center gap-1.5 font-black text-[#8C5828]">
                <Sun className="w-3.5 h-3.5" />
                <span>Bisikan Pengingat Diri</span>
              </div>
              <p className="font-medium leading-relaxed italic">
                {selectedCategory === 'promil' 
                  ? '“Nikmati setiap tawa dan momen berdua hari ini—hati yang tenang dan bahagia adalah tempat ternyaman untuk menyambut hadiah terindah.”'
                  : '“Setiap rasa mual dan pegal yang kamu rasakan adalah bukti cinta yang sedang bekerja membangun kehidupan.”'}
              </p>
            </div>
          </div>

          {/* Right Column: Active Prayer Display Card */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border-2 border-[#EADDDD] shadow-sm space-y-6 relative">
            
            {/* Prayer Badge & Audience Title */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E4E4] pb-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span 
                    className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: activePrayer.themeColor.badgeBg, color: activePrayer.themeColor.badgeText }}
                  >
                    {activePrayer.audienceLabel}
                  </span>
                  <span className="text-xs text-[#776B6D] font-medium hidden sm:inline">
                    • Untaian Doa Hati
                  </span>
                </div>
                <h3 className="ad-title text-xl sm:text-2xl font-black text-[#1A1112]">
                  {activePrayer.title}
                </h3>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyPrayer(activePrayer)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFF5F6] hover:bg-[#F8E3E5] text-[#9B414C] text-xs font-black border border-[#F8D2D6] transition-all cursor-pointer"
                  title="Salin doa ini ke clipboard"
                >
                  {copiedId === activePrayer.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-700" />
                      <span className="text-green-700">Doa Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Doa</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Whisper / Physical Gesture Suggestion */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-[#FAF4EF] border border-[#E8D9C8] flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8C633D] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                <Flower2 className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 text-xs">
                <span className="font-black text-[#8C633D] uppercase tracking-wider text-[10px]">
                  Gestur Hening Saat Membaca:
                </span>
                <p className="text-[#524446] font-semibold leading-relaxed">
                  {activePrayer.whisperTip}
                </p>
              </div>
            </div>

            {/* Main Prayer Text Box */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#FFFDFD] border border-[#F3E2E2] shadow-2xs relative">
              <div className="text-sm sm:text-base md:text-lg text-[#2C1819] font-medium leading-loose whitespace-pre-line font-sans tracking-wide">
                {activePrayer.prayerText}
              </div>
            </div>

            {/* Interactive "Aamiin-kan" Footer Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F0E4E4]">
              <div className="flex items-center gap-2.5 text-xs text-[#524446] font-semibold">
                <div className="flex items-center -space-x-1.5">
                  <span className="w-6 h-6 rounded-full bg-[#F8E3E5] border border-white text-[10px] flex items-center justify-center">🌸</span>
                  <span className="w-6 h-6 rounded-full bg-[#E7EFE4] border border-white text-[10px] flex items-center justify-center">🤲</span>
                  <span className="w-6 h-6 rounded-full bg-[#FFF0F2] border border-white text-[10px] flex items-center justify-center">❤️</span>
                </div>
                <span>
                  <strong>{aamiinCounts[activePrayer.id] || 120} orang</strong> telah mengaminkan doa ini bersama-sama
                </span>
              </div>

              <button
                onClick={() => handleAamiin(activePrayer.id)}
                className={`w-full sm:w-auto px-6 py-2.5 rounded-full text-xs font-black transition-all flex items-center justify-center gap-2 border shadow-xs cursor-pointer ${
                  hasAamiinList.includes(activePrayer.id)
                    ? 'bg-[#E7EFE4] text-[#3D5C37] border-[#D2E4CE]'
                    : 'bg-[#9B414C] hover:bg-[#B9626D] text-white border-[#9B414C] hover:scale-102 active:scale-98'
                }`}
              >
                <Heart className={`w-4 h-4 ${
                  hasAamiinList.includes(activePrayer.id)
                    ? 'fill-[#3D5C37] text-[#3D5C37]'
                    : 'fill-white text-white'
                }`} />
                <span>
                  {hasAamiinList.includes(activePrayer.id)
                    ? 'Sudah Mengaminkan (Aamiin)'
                    : 'Aamiin-kan Doa Ini'}
                </span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
