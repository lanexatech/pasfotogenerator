import React, { useState, useCallback, useEffect, useRef } from 'react';

type Gender = 'pria' | 'wanita';
type SkinTone = 'Sangat Cerah' | 'Cerah' | 'Sawo Matang' | 'Gelap';
type AspectRatio = '2:3' | '3:4';

const skinToneOptions: SkinTone[] = ['Sangat Cerah', 'Cerah', 'Sawo Matang', 'Gelap'];
const aspectRatioOptions: AspectRatio[] = ['2:3', '3:4'];

const clothingMaleOptions: string[] = [
  'Baju Adat Jawa (Beskap)',
  'Baju Adat Melayu (Baju Melayu Cekak Musang)',
  'Baju Koko Putih Rapi',
  'Baju Sadariah (Pakaian Adat Betawi)',
  'Batik Lengan Panjang Formal',
  'Blazer Cokelat dengan Kaos Polos',
  'Cardigan Rajut Warna Netral',
  'Jaket Bomber Polos',
  'Jaket Kulit Hitam dengan Kaos Putih',
  'Jas Abu-abu Tua dengan Kemeja Putih',
  'Jas Biru Dongker (Navy) dengan Kemeja Putih',
  'Jas Hitam dengan Kemeja Putih & Dasi Hitam',
  'Jas Pengantin Pria Modern',
  'Jas Tweed (Bahan Wol Kasar)',
  'Kaos Berkerah Lengan Panjang (Longsleeve Polo)',
  'Kemeja Biru Muda Polos Berkerah',
  'Kemeja Denim Lengan Panjang',
  'Kemeja Flanel Lengan Panjang Rapi',
  'Kemeja Hitam Polos Berkerah',
  'Kemeja Kotak-kotak (Gingham) Rapi',
  'Kemeja Lengan Pendek Motif Garis Vertikal',
  'Kemeja Putih dengan Dasi Kupu-kupu Hitam',
  'Kemeja Putih Polos Berkerah',
  'Kemeja Sutra Mengkilap',
  'Kemeja Warna Burgundy Polos',
  'Kemeja Warna Hijau Army Polos',
  'Pakaian Korpri Lengan Panjang',
  'Polo Shirt Berkerah (Warna Netral)',
  'Rompi Jas (Vest) di atas Kemeja',
  'Seragam Almamater Universitas',
  'Seragam Dokter (Jas Lab Putih)',
  'Seragam Pemadam Kebakaran',
  'Seragam Pilot Putih',
  'Seragam PNS (PDH Cokelat)',
  'Seragam Polisi (PDH)',
  'Seragam Pramuka Lengkap',
  'Seragam Safari Lengan Pendek',
  'Seragam Tentara (PDH)',
  'Sweater V-neck dengan Kemeja di Dalam',
  'Turtleneck Hitam Polos',
].sort();
const clothingFemaleOptions: string[] = [
    'Baju Adat Jawa (Kebaya Kutubaru)',
    'Baju Adat Minang (Baju Kurung Basiba)',
    'Baju Bodo Modern (Sulawesi Selatan)',
    'Baju Cheongsam Sederhana',
    'Baju Kurung Modern',
    'Blazer Hitam dengan Kemeja Putih',
    'Blazer Motif Kotak-kotak (Plaid Blazer)',
    'Blazer Navy dengan Blus Putih',
    'Blazer Warna Pink Pucat',
    'Blus Batik Formal',
    'Blus dengan Aksen Pita di Leher (Pussy Bow Blouse)',
    'Blus Lengan Balon (Balloon Sleeve Blouse)',
    'Blus Peplum (Model Mengembang di Pinggang)',
    'Blus Sutra Warna Pastel',
    'Blus Warna Netral (Tanpa Motif)',
    'Cardigan Panjang dengan Blus di Dalam',
    'Dress Formal Selutut Lengan Panjang',
    'Gaun Pesta Sederhana Elegan',
    'Hijab dan Tunik Set Formal',
    'Jaket Kulit Wanita dengan Blus',
    'Kaftan Modern Polos',
    'Kebaya Encim (Betawi)',
    'Kebaya Modern Sederhana (Warna Kalem)',
    'Kemeja Denim Wanita',
    'Kemeja Putih dengan Manset Unik',
    'Kemeja Putih Polos Berkerah',
    'Outerwear Kimono Motif Floral',
    'Pakaian Hitam Polos Berkerah',
    'Pakaian Korpri Wanita',
    'Rompi Rajut (Sweater Vest) di atas Kemeja',
    'Seragam Almamater Universitas',
    'Seragam Dokter Wanita (Jas Lab Putih)',
    'Seragam Guru (Batik PGRI)',
    'Seragam Kowad (Korps Wanita Angkatan Darat)',
    'Seragam Perawat Putih',
    'Seragam PNS (PDH Cokelat)',
    'Seragam Polwan (Polisi Wanita)',
    'Seragam Pramugari',
    'Tunik Batik Lengan Panjang',
    'Turtleneck Wanita Warna Krem',
].sort();
const hairStyleMaleOptions: string[] = [
  'Afro Pendek Rapi',
  'Belah Samping (Classic Side Part)',
  'Belah Tengah (Curtain Haircut)',
  'Botak Plontos',
  'Bowl Cut Modern',
  'Brush Cut (Sedikit lebih panjang dari Buzz Cut)',
  'Caesar Cut',
  'Cepak (Buzz Cut)',
  'Comma Hair (Gaya Korea Rapi)',
  'Crew Cut (Potongan Militer)',
  'Fade Taper (Gradasi Tipis di Samping)',
  'Faux Hawk Rapi',
  'French Crop Tekstur',
  'Gaya Pompadour Klasik',
  'Gaya Rambut Disisir ke Depan (Fringe Up)',
  'Gaya Rambut Wet Look (Tampak Basah)',
  'Hard Part (Garis Belahan Tegas)',
  'High and Tight (Gaya Militer)',
  'Ikal Pendek Alami Tertata',
  'Ivy League Cut',
  'Man Bun Rapi (Cepol Pria)',
  'Mohawk Tipis (Fohawk)',
  'Mullet Modern Rapi',
  'Potongan Asimetris Pendek',
  'Potongan Rambut Klasik Tahun 50-an',
  'Quiff Modern (Jambul ke Atas)',
  'Rambut Agak Gondrong Sebahu Diikat Rapi',
  'Rambut Bergelombang Sebahu',
  'Rambut Berponi Depan Rata',
  'Rambut Dreads/Gimbal Diikat Rapi ke Belakang',
  'Rambut Ikal Alami Panjang Sedang',
  'Rambut Keriting Pendek Tertata (Short Curly)',
  'Rambut Lurus Panjang Diikat Ekor Kuda',
  'Rapi Pendek Disisir ke Samping',
  'Shaggy Pendek Modern',
  'Side Swept Undercut',
  'Slicked Back (Rambut Klimis ke Belakang)',
  'Spiky Hair Pendek (Tidak Berlebihan)',
  'Tekstur Crop Top',
  'Two Block Rapi',
  'Undercut Rapi',
].sort();
const hairStyleFemaleOptions: string[] = [
  'Bergelombang Sebahu Alami',
  'Bob Asimetris',
  'Bob dengan Poni Samping',
  'Bob Pendek Elegan',
  'Braids atau Cornrows Rapi',
  'Chignon Rapi di Belakang Leher',
  'Finger Waves (Gaya Vintage 20-an)',
  'Gaya Rambut Top Knot (Cepol di Atas)',
  'Gaya Rambut Wet Look Sebahu',
  'Hijab Formal Sederhana (Warna Netral)',
  'Hijab Pashmina Gaya Kasual Rapi',
  'Hijab Segi Empat Polos Gaya Formal',
  'Hijab Syar\'i Rapi',
  'Hijab Turban Modern',
  'Hijab dengan Inner Ciput Terlihat Rapi',
  'Hime Cut (Potongan Putri Jepang)',
  'Ikat Ekor Kuda Rapi (Ponytail)',
  'Kepang Mahkota (Crown Braid)',
  'Kepang Perancis (French Braid)',
  'Kepang Samping (Side Braid)',
  'Lob (Long Bob) Bergelombang',
  'Model Rambut Layer Panjang',
  'Panjang Lurus Terurai Rapi di Belakang Bahu',
  'Pixie Cut Rapi',
  'Poni Depan Rata (Blunt Bangs)',
  'Poni Tirai (Curtain Bangs)',
  'Potongan Wolf Cut Rapi',
  'Rambut Di-blow Volume',
  'Rambut Dikepang Satu ke Belakang',
  'Rambut Keriting Alami Terurai (Afro)',
  'Rambut Keriting Spiral Terdefinisi',
  'Rambut Lurus dengan Belahan Tengah',
  'Rambut Pendek dengan Undercut di Samping',
  'Rambut Sebahu Rapi Lurus',
  'Rambut Setengah Diikat (Half-up, Half-down)',
  'Rambut Super Panjang Lurus',
  'Rambut keriting diikat nanas (Pineapple Updo)',
  'Sanggul Cepol Tinggi (High Bun)',
  'Sanggul Modern Rapi (Low Bun)',
  'Shaggy Panjang dengan Poni',
].sort();


const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2V8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const EyeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
);

const EyeSlashIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243L6.228 6.228" />
    </svg>
);

const OptionButton: React.FC<{
  label: string;
  isSelected: boolean;
  onClick: () => void;
  selectedClassName: string;
  defaultClassName?: string;
}> = ({ label, isSelected, onClick, selectedClassName, defaultClassName = 'bg-white/10 hover:bg-white/20 border border-white/20 text-white' }) => (
  <button
    onClick={onClick}
    className={`w-full p-3 rounded-md text-sm text-center font-medium transition-all duration-200 ${isSelected ? selectedClassName : defaultClassName}`}
    aria-pressed={isSelected}
    type="button"
  >
    {label}
  </button>
);

const AnimatedLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center p-4 relative overflow-x-hidden">
      <div className="absolute -top-16 -left-20 w-60 h-60 bg-white/15 rounded-full animate-[float_6s_ease-in-out_infinite]"></div>
      <div className="absolute -bottom-20 -right-16 w-52 h-52 bg-white/15 rounded-full" style={{ animation: 'float 7s ease-in-out infinite 0.5s' }}></div>
      <div className="relative z-10 w-full flex items-center justify-center">
        {children}
      </div>
    </div>
);

const TitleScreen: React.FC<{ onFinished: () => void }> = ({ onFinished }) => {
    const [showButton, setShowButton] = useState(false);
    const [isEnteringPassword, setIsEnteringPassword] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const passwordInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
      const timer = setTimeout(() => {
        setShowButton(true);
      }, 5000);
      return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isEnteringPassword) {
            passwordInputRef.current?.focus();
        }
    }, [isEnteringPassword]);

    useEffect(() => {
        if (password.length > 0) {
            setError('');
        }
        if (password === 'larenva') {
            onFinished();
        } else if (password.length >= 'larenva'.length) {
            setError('Password salah.');
            setTimeout(() => {
                setPassword('');
            }, 800);
        }
    }, [password, onFinished]);
  
    const handleEnterClick = () => {
        setIsEnteringPassword(true);
    };

    return (
        <div className="text-center w-full max-w-lg">
          <div className="flex flex-wrap items-baseline justify-center gap-x-2 sm:gap-x-4">
            <h1 style={{ animation: 'scaleIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards' }} className="text-4xl sm:text-5xl font-bold tracking-tight opacity-0 text-white">
              Generator Prompt
            </h1>
            <h2 style={{ animation: 'scaleIn 1.5s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.2s' }} className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200 opacity-0">
              Pas Foto
            </h2>
          </div>
          
          <div className="mt-12 h-20 flex flex-col items-center justify-center">
             {showButton && !isEnteringPassword && (
                <div style={{animation: 'fadeIn 1s ease-in forwards'}} className="opacity-0 w-full">
                     <button
                        onClick={handleEnterClick}
                        className="px-8 py-3 bg-white/20 hover:bg-white/30 text-white font-bold rounded-full backdrop-blur-sm transition-all duration-300 shadow-lg transform hover:scale-105"
                    >
                        Masuk
                    </button>
                </div>
              )}
              {isEnteringPassword && (
                <div style={{animation: 'fadeIn 1s ease-in forwards'}} className="opacity-0 w-full px-4">
                    <div className="relative">
                        <input
                        ref={passwordInputRef}
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Masukkan Password"
                        className="w-full bg-white/20 border border-white/30 rounded-full p-3 pr-10 text-white placeholder-blue-100/70 focus:ring-2 focus:ring-white/50 focus:border-white/50 outline-none transition-shadow backdrop-blur-sm"
                        />
                        <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 flex items-center pr-3"
                        aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                        >
                        {showPassword ? (
                            <EyeSlashIcon className="h-5 w-5 text-blue-100/70" />
                        ) : (
                            <EyeIcon className="h-5 w-5 text-blue-100/70" />
                        )}
                        </button>
                    </div>
                    {error && <p className="text-white font-bold text-sm text-center mt-2">{error}</p>}
                </div>
              )}
          </div>
        </div>
    );
};

const TermsScreen: React.FC<{ onAccept: () => void }> = ({ onAccept }) => {
    const [isChecked, setIsChecked] = useState(false);
  
    return (
        <div className="w-full max-w-3xl mx-auto">
          <div className="bg-black/20 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-lg text-white">
            <div className="text-center mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-white">
                Syarat, Kebijakan, dan Larangan Penggunaan
              </h1>
              <p className="text-gray-300 mt-2">
                Harap baca dan setujui ketentuan berikut sebelum melanjutkan.
              </p>
            </div>
  
            <div className="space-y-6 text-sm text-gray-300 max-h-[50vh] overflow-y-auto pr-4">
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-white">Deskripsi Aplikasi</h2>
                <p>
                  Aplikasi ini adalah alat bantu untuk membuat deskripsi teks (prompt) yang detail untuk digunakan pada model AI generator gambar. Tujuannya adalah untuk mempermudah pembuatan gambar pas foto formal yang sesuai dengan standar umum di Indonesia (latar belakang merah/biru).
                </p>
              </div>
  
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-white">Syarat & Kebijakan Penggunaan</h2>
                <ul className="list-decimal list-inside space-y-1">
                  <li><strong>Usia Pengguna:</strong> Anda harus berusia 18 tahun atau lebih untuk menggunakan aplikasi ini.</li>
                  <li><strong>Tanggung Jawab:</strong> Anda bertanggung jawab penuh atas cara Anda menggunakan prompt yang dihasilkan dan gambar yang dibuat darinya. Pengembang tidak bertanggung jawab atas penyalahgunaan apa pun.</li>
                  <li><strong>Tujuan Penggunaan:</strong> Aplikasi ini ditujukan untuk penggunaan pribadi, eksperimental, dan non-komersial.</li>
                  <li><strong>Akurasi:</strong> Hasil gambar dari prompt yang dibuat sangat bergantung pada model AI yang Anda gunakan. Kami tidak menjamin akurasi atau kesempurnaan hasil akhir.</li>
                </ul>
              </div>
  
              <div className="space-y-2">
                <h2 className="text-lg font-semibold text-red-400">Larangan Keras</h2>
                <p>Pengguna dilarang keras menggunakan prompt yang dihasilkan untuk tujuan ilegal atau tidak etis, termasuk tetapi tidak terbatas pada:</p>
                <ul className="list-decimal list-inside space-y-1">
                  <li><strong>Pemalsuan Dokumen:</strong> Membuat KTP, SIM, paspor, ijazah, atau dokumen identitas resmi lainnya yang palsu.</li>
                  <li><strong>Peniruan Identitas (Impersonasi):</strong> Membuat gambar untuk meniru atau memfitnah orang lain.</li>
                  <li><strong>Konten Negatif:</strong> Membuat konten yang bersifat pornografi, kekerasan, ujaran kebencian, diskriminatif, atau melecehkan.</li>
                  <li><strong>Pelanggaran Hukum:</strong> Melakukan aktivitas penipuan (scamming), penyebaran misinformasi (hoax), atau aktivitas lain yang melanggar hukum yang berlaku.</li>
                </ul>
              </div>
              
              <div className="pt-4 text-center">
                <p className="font-semibold text-white">
                  Terima Kasih Telah Mematuhi Peraturan Untuk Penggunaan Aplikasi Ini
                </p>
                <p className="mt-1 text-sm text-gray-400">- Salam Hormat LANEXA -</p>
              </div>

            </div>
  
            <div className="mt-6 pt-6 border-t border-white/20">
              <div className="flex items-center">
                <input
                  id="terms-checkbox"
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => setIsChecked(!isChecked)}
                  className="h-4 w-4 text-blue-500 bg-gray-700 border-gray-600 rounded focus:ring-blue-600 focus:ring-offset-gray-800"
                />
                <label htmlFor="terms-checkbox" className="ml-3 block text-sm text-gray-200">
                  Saya telah membaca, memahami, dan setuju dengan semua syarat, kebijakan, dan larangan yang disebutkan.
                </label>
              </div>
  
              <button
                onClick={onAccept}
                disabled={!isChecked}
                className="mt-6 w-full bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 hover:scale-105"
              >
                Lanjutkan
              </button>
            </div>
            <footer className="text-center mt-6">
                <p className="text-sm text-blue-100">
                    Dibuat oleh LANEXA
                </p>
            </footer>
          </div>
        </div>
    );
  };


const App: React.FC = () => {
  type Screen = 'title' | 'terms' | 'app';
  const [currentScreen, setCurrentScreen] = useState<Screen>('title');
  
  const [birthYear, setBirthYear] = useState<string>('');
  const [gender, setGender] = useState<Gender>('pria');
  const [skinTone, setSkinTone] = useState<SkinTone>('Sawo Matang');
  const [clothing, setClothing] = useState<string>(clothingMaleOptions[0]);
  const [hairStyle, setHairStyle] = useState<string>(hairStyleMaleOptions[0]);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('3:4');
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  
  useEffect(() => {
    if (gender === 'pria') {
      setClothing(clothingMaleOptions[0]);
      setHairStyle(hairStyleMaleOptions[0]);
    } else {
      setClothing(clothingFemaleOptions[0]);
      setHairStyle(hairStyleFemaleOptions[0]);
    }
  }, [gender]);


  const handleGeneratePrompt = useCallback(() => {
    setError(null);
    setGeneratedPrompt('');

    const yearNum = parseInt(birthYear, 10);
    const currentYear = new Date().getFullYear();

    if (!birthYear || isNaN(yearNum)) {
      setError('Masukkan tahun lahir yang valid (contoh: 1998).');
      return;
    }

    const ageNum = currentYear - yearNum;

    if (ageNum < 18 || ageNum > 80) {
      setError('Usia yang dihitung harus antara 18 dan 80 tahun.');
      return;
    }

    const backgroundColor = yearNum % 2 !== 0 ? 'merah' : 'biru';
    const genderText = gender === 'pria' ? 'pria' : 'wanita';

    const prompt = `Pas foto close-up, setengah badan seorang ${genderText} Indonesia usia ${ageNum} tahun dengan warna kulit ${skinTone}, rambut gaya ${hairStyle}, wajah menghadap lurus ke depan, ekspresi netral, mata terbuka dan menatap kamera, tidak tersenyum. Mengenakan ${clothing} yang rapi. Latar belakang polos warna ${backgroundColor} solid, tanpa gradien atau tekstur. Pencahayaan studio profesional yang lembut dan merata, menghilangkan bayangan tajam di wajah. Kualitas foto sangat tinggi, photorealistic, detail tajam, resolusi 4K. Framing foto KTP standar dengan rasio aspek ${aspectRatio}. --no senyum, kacamata, topi, perhiasan, rambut menutupi wajah, bayangan, filter, blur, artistik, kartun, watermark`;

    setGeneratedPrompt(prompt);

  }, [birthYear, gender, skinTone, clothing, hairStyle, aspectRatio]);
  
  const handleCopyToClipboard = useCallback(() => {
    if (!generatedPrompt) return;

    navigator.clipboard.writeText(generatedPrompt).then(() => {
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    });
  }, [generatedPrompt]);

  if (currentScreen === 'title') {
    return <AnimatedLayout><TitleScreen onFinished={() => setCurrentScreen('terms')} /></AnimatedLayout>;
  }
  
  if (currentScreen === 'terms') {
    return <AnimatedLayout><TermsScreen onAccept={() => setCurrentScreen('app')} /></AnimatedLayout>;
  }

  const inputStyle = "w-full bg-white/10 border border-white/20 rounded-md p-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-white/50 focus:border-white/30 outline-none transition-shadow";

  return (
    <AnimatedLayout>
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-black/20 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-lg">
          <div className="text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">
              Generator Prompt Pas Foto
            </h1>
            <p className="text-gray-300 mt-2 mx-auto">
              Buat prompt untuk pas foto sesuai aturan KTP Indonesia.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 items-start">
            {/* --- Kolom Kiri: Input --- */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Jenis Kelamin</label>
                  <div className="grid grid-cols-2 gap-4">
                    <OptionButton
                      label="Pria"
                      isSelected={gender === 'pria'}
                      onClick={() => setGender('pria')}
                      selectedClassName="bg-white text-blue-600 shadow-md"
                    />
                    <OptionButton
                      label="Wanita"
                      isSelected={gender === 'wanita'}
                      onClick={() => setGender('wanita')}
                      selectedClassName="bg-white text-blue-600 shadow-md"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="birthYear" className="block text-sm font-medium text-gray-300 mb-2">
                    Tahun Lahir
                  </label>
                  <input
                    id="birthYear"
                    type="number"
                    value={birthYear}
                    onChange={(e) => setBirthYear(e.target.value)}
                    placeholder="Contoh: 1998"
                    className={inputStyle}
                  />
                </div>
              </div>

              <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Aspek Rasio</label>
                  <div className="grid grid-cols-2 gap-4">
                    {aspectRatioOptions.map((ratio) => (
                        <OptionButton
                            key={ratio}
                            label={ratio}
                            isSelected={aspectRatio === ratio}
                            onClick={() => setAspectRatio(ratio)}
                            selectedClassName="bg-white text-blue-600 shadow-md"
                        />
                    ))}
                  </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Warna Kulit</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {skinToneOptions.map((tone) => (
                    <OptionButton
                      key={tone}
                      label={tone}
                      isSelected={skinTone === tone}
                      onClick={() => setSkinTone(tone)}
                      selectedClassName="bg-white text-blue-600 shadow-md"
                    />
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="clothing" className="block text-sm font-medium text-gray-300 mb-2">Pakaian</label>
                <select
                  id="clothing"
                  value={clothing}
                  onChange={(e) => setClothing(e.target.value)}
                  className={inputStyle}
                >
                  {(gender === 'pria' ? clothingMaleOptions : clothingFemaleOptions).map((item) => (
                    <option key={item} value={item} className="text-black">{item}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label htmlFor="hairStyle" className="block text-sm font-medium text-gray-300 mb-2">Gaya Rambut</label>
                 <select
                  id="hairStyle"
                  value={hairStyle}
                  onChange={(e) => setHairStyle(e.target.value)}
                  className={inputStyle}
                >
                  {(gender === 'pria' ? hairStyleMaleOptions : hairStyleFemaleOptions).map((style) => (
                    <option key={style} value={style} className="text-black">{style}</option>
                  ))}
                </select>
              </div>

              {error && <p className="text-white font-bold text-sm text-center pt-2">{error}</p>}

              <button
                onClick={handleGeneratePrompt}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
              >
                Buat Prompt
              </button>
            </div>

            {/* --- Kolom Kanan: Hasil --- */}
            <div className="sticky top-8">
            {generatedPrompt ? (
                <div className="mt-8 pt-6 border-t border-white/20 lg:mt-0 lg:pt-0 lg:border-t-0 space-y-6">
                    <div>
                    <h2 className="text-lg font-semibold text-white mb-2">Prompt yang Dihasilkan:</h2>
                    <div className="relative bg-black/20 p-4 rounded-lg border border-white/20">
                        <p className="text-gray-200 text-sm leading-relaxed pr-12">{generatedPrompt}</p>
                        <button
                            onClick={handleCopyToClipboard}
                            className="absolute top-3 right-3 p-2 bg-white/20 hover:bg-white/30 rounded-md transition-colors"
                            aria-label="Salin prompt"
                        >
                        {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <CopyIcon className="w-5 h-5 text-gray-300" />}
                        </button>
                    </div>
                    {isCopied && <p className="text-green-400 text-sm text-center mt-2 animate-pulse">Prompt berhasil disalin!</p>}
                    </div>
                </div>
            ) : (
                <div className="hidden lg:flex items-center justify-center h-full min-h-[300px] bg-black/20 rounded-lg border-2 border-dashed border-white/20 p-4">
                    <p className="text-gray-400 text-center">Prompt Anda akan muncul di sini.</p>
                </div>
            )}
            </div>
          </div>
          <footer className="text-center mt-8 pt-4 border-t border-white/20">
            <p className="text-sm text-blue-100">
                Dibuat oleh LANEXA
            </p>
          </footer>
        </div>
      </div>
    </AnimatedLayout>
  );
};

export default App;