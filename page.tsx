
'use client'
import React, { useMemo, useState } from "react";
import Image from "next/image";

export default function NefasWhiteMENALanding() {
  const [lang, setLang] = useState<'ar' | 'en'>('en');

  const CANS_PER_CARTON = 120;
  const CARTONS_PER_PALLET = 72;
  const CANS_PER_PALLET = CANS_PER_CARTON * CARTONS_PER_PALLET;
  const MOQ_PER_FLAVOR = 2880;

  const USD_COST_PER_CAN = 2.5;
  const USD_TO_EGP = 48.36;
  const USD_TO_AED = 3.6725;
  const USD_TO_SAR = 3.75;

  const tiers = [
    { key: 'moq', labelEn: 'MOQ (2,880 per flavor)', labelAr: 'الحد الأدنى (٢٬٨٨٠ علبة لكل نكهة)', usdPerCan: 3.50 },
    { key: 'pallet', labelEn: '1 pallet (mix 3 flavors)', labelAr: 'طبلية واحدة (٣ نكهات)', usdPerCan: 3.25 },
    { key: 'pallet3', labelEn: '3+ pallets', labelAr: '٣ طبالي أو أكثر', usdPerCan: 3.10 },
    { key: 'pallet10', labelEn: '10+ pallets', labelAr: '١٠ طبالي أو أكثر', usdPerCan: 3.00 },
  ];

  const msrpEGP = [
    { tier: 'Standard', egp: 399 },
    { tier: 'Core', egp: 449 },
    { tier: 'Premium/Strong', egp: 499 },
  ];

  const CAN_IMG = {
    mint: '/cans/can_mint.png',
    ice: '/cans/can_ice.png',
    citrus: '/cans/can_citrus.png',
    berry: '/cans/can_berry.png',
    licorice: '/cans/can_licorice.png',
    apple: '/cans/can_apple.png',
    ginger: '/cans/can_ginger.png',
    tea: '/cans/can_tea.png',
  } as const;

  type P = { nEn:string; nAr:string; format:'Slim'|'Mini'; nic:string; net:string; cat: keyof typeof CAN_IMG; };

  const PRODUCTS: P[] = [
    { nEn:'Falketind Menthol S6', nAr:'فالكتيند منتول S6', format:'Slim', nic:'20 mg/g', net:'15.5 g', cat:'mint' },
    { nEn:'Folgefonna Peppermint S5', nAr:'فولجفونّا بيبرمنت S5', format:'Slim', nic:'16 mg/g', net:'15.5 g', cat:'ice' },
    { nEn:'Galdhøpiggen Mint S2', nAr:'جالهوبغن منت S2', format:'Slim', nic:'8 mg/g', net:'15.5 g', cat:'mint' },
    { nEn:'Hardanger Strawberry S3', nAr:'هاردانغر فراولة S3', format:'Slim', nic:'12 mg/g', net:'15.5 g', cat:'berry' },
    { nEn:'Preikestolen Apple & Ginger S5', nAr:'بريكستولن تفاح وزنجبيل S5', format:'Slim', nic:'16 mg/g', net:'15.5 g', cat:'ginger' },
    { nEn:'Solastranda Citrus & Chili S5', nAr:'سولسترندا حمضيات وفلفل S5', format:'Slim', nic:'16 mg/g', net:'15.5 g', cat:'citrus' },
    { nEn:'Saltstraumen Licorice S2', nAr:'سالتسترومن عرقسوس S2', format:'Slim', nic:'8 mg/g', net:'15.5 g', cat:'licorice' },
    { nEn:'Jomfruland Piña Colada S3', nAr:'يومفرولاند بينا كولادا S3', format:'Slim', nic:'12 mg/g', net:'15.5 g', cat:'berry' },
    { nEn:'Lyngen Lemon Ice Tea S4', nAr:'ليونغن شاي مثلج بالليمون S4', format:'Slim', nic:'14 mg/g', net:'15.5 g', cat:'tea' },
    { nEn:'Hvaler Peach S2', nAr:'هفالير خوخ S2', format:'Slim', nic:'8 mg/g', net:'15 g', cat:'berry' },
    { nEn:'Lillesand Rhubarb S3', nAr:'ليلّيساند راوند S3', format:'Slim', nic:'12 mg/g', net:'15 g', cat:'berry' },
    { nEn:'Glittertind Ice Mint S4', nAr:'غليتّرتيند آيس منت S4', format:'Slim', nic:'14 mg/g', net:'15.5 g', cat:'ice' },
    { nEn:'Glittertind Ice Mint S4', nAr:'غليتّرتيند آيس منت S4', format:'Mini', nic:'14 mg/g', net:'15 g', cat:'ice' },
    { nEn:'Hardanger Strawberry S3', nAr:'هاردانغر فراولة S3', format:'Mini', nic:'12 mg/g', net:'15 g', cat:'berry' },
    { nEn:'Galdhøpiggen Mint S2', nAr:'جالهوبغن منت S2', format:'Mini', nic:'8 mg/g', net:'15 g', cat:'mint' },
    { nEn:'Telemark Green Apple S3', nAr:'تيلمرك تفاح أخضر S3', format:'Mini', nic:'12 mg/g', net:'15 g', cat:'apple' },
    { nEn:'Frosta Spearmint S2', nAr:'فروستا سبيرمنت S2', format:'Mini', nic:'8 mg/g', net:'15 g', cat:'mint' },
    { nEn:'Telemark Green Apple S3', nAr:'تيلمرك تفاح أخضر S3', format:'Slim', nic:'12 mg/g', net:'15.5 g', cat:'apple' },
    { nEn:'Frosta Spearmint S2', nAr:'فروستا سبيرمنت S2', format:'Slim', nic:'8 mg/g', net:'15.5 g', cat:'mint' },
    { nEn:'Snøhetta Icy Mint S3', nAr:'سنوهِتّا آيسي منت S3', format:'Slim', nic:'12 mg/g', net:'15.5 g', cat:'ice' },
  ];

  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  const t = useMemo(()=> tr(lang), [lang]);

  return (
    <div dir={dir} className="min-h-screen bg-gradient-to-b from-[#eaf4ff] to-white text-neutral-900">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-blue-100">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="Nefas White Logo" width={40} height={40} className="rounded-full" />
            <div className="font-semibold">Nefas White — MENA Wholesale</div>
          </div>
          <div className="flex items-center gap-2">
            <LangToggle lang={lang} setLang={setLang} />
            <a href="#quote" className="rounded-2xl px-4 py-2 bg-[#2f80ed] text-white text-sm hover:bg-[#1c6add] transition">{t.ctaPrimary}</a>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pt-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">
              {lang==='ar' ? 'نَفَس وايت — أبيض كلياً، مصنوع في النرويج' : 'Nefas White — All‑White, Made in Norway'}
            </h1>
            <p className="mt-4 text-lg text-neutral-700">
              {lang==='ar' ? 'بديل خالٍ من الدخان للمدخنين — جودة نرويجية ونكهات واضحة ومنصة جملة للشرق الأوسط.' : 'A smoke‑free alternative for smokers — Norwegian quality, clear flavors, and a wholesale hub for the Middle East.'}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#quote" className="rounded-2xl px-5 py-3 bg-[#2f80ed] text-white text-sm font-medium hover:bg-[#1c6add] transition">{t.ctaPrimary}</a>
              <a href="#specs" className="rounded-2xl px-5 py-3 border border-blue-200 text-sm font-medium hover:bg-blue-50 transition">{t.ctaSecondary}</a>
            </div>
            <ul className="mt-6 text-sm text-neutral-700 space-y-2 list-disc ps-5">
              <li>{t.heroUSP1}</li>
              <li>{t.heroUSP2}</li>
              <li>{t.heroUSP3}</li>
            </ul>
          </div>
          <div className="h-64 lg:h-72 rounded-3xl bg-gradient-to-br from-blue-100 to-white grid place-content-center text-center p-6">
            <div className="text-6xl">🧊</div>
            <div className="mt-3 text-sm text-neutral-600">{t.heroBadge}</div>
          </div>
        </div>
      </section>

      <section id="why" className="bg-white border-y border-blue-100">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{t.whyTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            {t.whyPoints.map((p:string,i:number)=> (
              <div key={i} className="rounded-2xl border border-blue-100 bg-blue-50/50 p-5">
                <div className="font-semibold">{p.split('|')[0]}</div>
                <div className="mt-2 text-sm text-neutral-700">{p.split('|')[1]}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="specs" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{t.specsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <Card title={t.specsPalletTitle}>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>1 {t.pallet} = <b>{CANS_PER_PALLET.toLocaleString()}</b> {t.cans}</li>
                <li>= <b>{CARTONS_PER_PALLET}</b> {t.cartons} × <b>{CANS_PER_CARTON}</b> {t.cans}</li>
                <li>12 × 10‑pk sleeves per carton</li>
              </ul>
            </Card>
            <Card title={t.specsMOQTitle}>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>{t.moqFlavor}: <b>{MOQ_PER_FLAVOR.toLocaleString()}</b> {t.cans}</li>
                <li>{t.moqNote}</li>
              </ul>
            </Card>
            <Card title={t.specsIncoterms}>
              <ul className="space-y-2 text-sm text-neutral-700">
                <li>EXW • FOB • CIF • DDP</li>
                <li>{t.incotermsNote}</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section id="pricing" className="bg-gradient-to-b from-white to-blue-50/40">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{t.pricingTitle}</h2>
          <p className="mt-2 text-sm text-neutral-600">{t.pricingSub}</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {tiers.map((tier) => (
              <TierCard key={tier.key} title={lang==='ar' ? tier.labelAr : tier.labelEn} usd={tier.usdPerCan} usdToEGP={USD_TO_EGP} usdToAED={USD_TO_AED} usdToSAR={USD_TO_SAR} cansPerCarton={CANS_PER_CARTON} cansPerPallet={CANS_PER_PALLET} moqFlavor={MOQ_PER_FLAVOR} />
            ))}
          </div>
          <div className="mt-10 p-5 rounded-2xl border border-blue-100 bg-white">
            <h3 className="font-semibold">{t.msrpTitle}</h3>
            <p className="mt-2 text-sm text-neutral-700">{t.msrpNote}</p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {msrpEGP.map((m) => (
                <div key={m.tier} className="rounded-xl border border-blue-100 p-4 text-sm bg-blue-50/30">
                  <div className="font-medium">{m.tier}</div>
                  <div className="mt-1 text-2xl font-extrabold">EGP {m.egp.toLocaleString()}</div>
                  <div className="mt-1 text-neutral-600">≈ ${((m.egp/ USD_TO_EGP)).toFixed(2)} • ≈ {((m.egp/ USD_TO_EGP)*USD_TO_AED).toFixed(1)} AED • ≈ {((m.egp/ USD_TO_EGP)*USD_TO_SAR).toFixed(1)} SAR</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-neutral-500">{t.msrpDisclaimer}</p>
          </div>
        </div>
      </section>

      <section id="products" className="bg-white border-y border-blue-100">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{t.productsTitle}</h2>
          <p className="mt-2 text-sm text-neutral-700">{t.productsNote}</p>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS.map((p,i)=> (
              <div key={i} className="rounded-2xl border border-blue-100 p-4 bg-white">
                <div className="h-40 rounded-xl bg-white grid place-content-center text-center">
                  <img src={CAN_IMG[p.cat]} alt={p.nEn} className="h-36 mx-auto" />
                </div>
                <div className="mt-3 font-semibold">{lang==='ar'? p.nAr : p.nEn}</div>
                <div className="mt-1 text-sm text-neutral-600">{p.format} • {p.nic} • {p.net}</div>
                <div className="mt-2 text-xs text-neutral-500">{t.productsSKUFoot}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="compliance" className="bg-gradient-to-b from-blue-50/40 to-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{t.complianceTitle}</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card title={t.complianceEUBase}>
              <ol className="list-decimal ps-5 text-sm text-neutral-700 space-y-2">
                <li>{t.hw}</li>
                <li>{t.nicContent}</li>
                <li>{t.ingredients}</li>
                <li>{t.usage}</li>
                <li>{t.age18}</li>
              </ol>
            </Card>
            <Card title={t.complianceEG}>
              <ul className="list-disc ps-5 text-sm text-neutral-700 space-y-2">
                <li>{t.egLabel1}</li>
                <li>{t.egLabel2}</li>
                <li>{t.egLabel3}</li>
                <li>{t.egLabel4}</li>
                <li>{t.egLabel5}</li>
              </ul>
              <div className="mt-4 rounded-xl bg-white p-3 border border-blue-100 text-xs text-neutral-600">
                <div className="font-medium mb-2">{t.sampleWarnings}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <div className="font-semibold">AR</div>
                    <p>هذا المنتج يحتوي على النيكوتين. النيكوتين مادة تسبب الإدمان. للاستخدام الفموي فقط. يُباع لمن هم فوق 18 عاماً.</p>
                  </div>
                  <div>
                    <div className="font-semibold">EN</div>
                    <p>This product contains nicotine. Nicotine is an addictive chemical. For oral use only. Not for sale to persons under 18.</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section id="buyers" className="bg-white border-y border-blue-100">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{t.buyersTitle}</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <BuyerCard name="Carrefour Egypt" note={t.buyerCarrefour} link="https://www.carrefouregypt.com/" />
            <BuyerCard name="Spinneys Egypt" note={t.buyerSpinneys} link="https://spinneys-egypt.com/" />
            <BuyerCard name="Metro Markets" note={t.buyerMetro} link="https://www.metro-markets.com/" />
            <BuyerCard name="El-Ezaby Pharmacies" note={t.buyerEzaby} link="https://www.elezabypharmacy.com/" />
            <BuyerCard name="SnusBuzz" note={t.buyerSnusBuzz} link="https://snusbuzzeg.com/" />
            <BuyerCard name="Snus Central EG" note={t.buyerSnusCentral} link="https://www.snuscentraleg.shop/" />
          </div>
        </div>
      </section>

      <section id="quote" className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{t.formTitle}</h2>
          <p className="mt-2 text-sm text-neutral-600">{t.formNote}</p>
          <form onSubmit={(e)=>{e.preventDefault(); alert(lang==='ar' ? 'تم الإرسال — سنتواصل قريباً.' : 'Submitted — we will contact you shortly.')}} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label={t.fCompany} required />
            <Input label={t.fCountry} required />
            <Input label={t.fContact} required />
            <Input label={t.fEmail} type="email" required />
            <Input label={t.fWhatsApp} />
            <Input label={t.fVolume} placeholder={lang==='ar' ? 'عدد الطبالي / ٣ نكهات' : 'Pallets / 3 flavors'} />
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-1">{t.fMessage}</label>
              <textarea className="w-full rounded-xl border border-blue-200 p-3 outline-none focus:ring-2 ring-blue-200 min-h-[120px]" placeholder={t.fMessagePH}></textarea>
            </div>
            <div className="md:col-span-2 flex gap-3 items-center">
              <button className="rounded-2xl px-5 py-3 bg-[#2f80ed] text-white text-sm font-medium hover:bg-[#1c6add] transition">{t.ctaPrimary}</button>
              <span className="text-xs text-neutral-500">{t.formGDPR}</span>
            </div>
          </form>
        </div>
      </section>

      <footer className="bg-[#2f80ed] text-white">
        <div className="mx-auto max-w-6xl px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="font-semibold">Nefas White — MENA Wholesale</div>
            <p className="mt-2 text-sm text-blue-100">{t.footerBlurb}</p>
          </div>
          <div className="text-sm">
            <div className="font-semibold mb-2">{t.footerCompany}</div>
            <ul className="space-y-1 text-blue-100">
              <li>Email: nefaswhite@gmail.com</li>
            </ul>
          </div>
          <div className="text-sm">
            <div className="font-semibold mb-2">{t.footerLegal}</div>
            <ul className="space-y-1 text-blue-100">
              <li>18+ • {t.legal18}</li>
              <li>{t.legalWarning}</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LangToggle({ lang, setLang }: { lang:'ar'|'en'; setLang:(l:'ar'|'en')=>void }){
  return (
    <div className="inline-flex rounded-xl border border-blue-200 overflow-hidden">
      <button onClick={()=>setLang('ar')} className={`px-3 py-1.5 text-sm ${lang==='ar'? 'bg-[#2f80ed] text-white':'bg-white'}`}>AR</button>
      <button onClick={()=>setLang('en')} className={`px-3 py-1.5 text-sm ${lang==='en'? 'bg-[#2f80ed] text-white':'bg-white'}`}>EN</button>
    </div>
  )
}

function Card({ title, children }:{ title:string; children:React.ReactNode }){
  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-5">
      <div className="font-semibold">{title}</div>
      <div className="mt-3">{children}</div>
    </div>
  )
}

function TierCard({ title, usd, usdToEGP, usdToAED, usdToSAR, cansPerCarton, cansPerPallet, moqFlavor }:
{ title:string; usd:number; usdToEGP:number; usdToAED:number; usdToSAR:number; cansPerCarton:number; cansPerPallet:number; moqFlavor:number; }){
  const egp = Math.round(usd * usdToEGP);
  const aed = (usd * usdToAED).toFixed(2);
  const sar = (usd * usdToSAR).toFixed(2);
  const cartonUsd = usd * cansPerCarton;
  const palletUsd = usd * cansPerPallet;
  const moqUsd = usd * moqFlavor;
  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-5">
      <div className="font-semibold min-h-[3rem]">{title}</div>
      <div className="mt-3 text-3xl font-extrabold">${usd.toFixed(2)} <span className="text-sm font-medium text-neutral-500">/ can</span></div>
      <div className="mt-1 text-sm text-neutral-600">≈ {egp} EGP • {aed} AED • {sar} SAR</div>
      <div className="mt-3 border-t border-blue-100 pt-3 text-sm space-y-1">
        <div>Carton (120): <b>${cartonUsd.toLocaleString(undefined,{maximumFractionDigits:0})}</b></div>
        <div>MOQ (2,880): <b>${moqUsd.toLocaleString(undefined,{maximumFractionDigits:0})}</b></div>
        <div>Pallet (8,640): <b>${palletUsd.toLocaleString(undefined,{maximumFractionDigits:0})}</b></div>
      </div>
    </div>
  )
}

function BuyerCard({ name, note, link }:{ name:string; note:string; link:string }){
  return (
    <a href={link} target="_blank" rel="noreferrer" className="rounded-2xl border border-blue-100 p-5 hover:bg-blue-50/40 transition block">
      <div className="font-semibold">{name}</div>
      <div className="mt-1 text-sm text-neutral-700">{note}</div>
      <div className="mt-2 text-xs text-neutral-500">{link}</div>
    </a>
  )
}

function Input({ label, type='text', required=false, placeholder='' }:{ label:string; type?:string; required?:boolean; placeholder?:string }){
  return (
    <label className="block text-sm">
      <span className="font-medium">{label}{required && ' *'}</span>
      <input type={type} required={required} placeholder={placeholder} className="mt-1 w-full rounded-xl border border-blue-200 p-3 outline-none focus:ring-2 ring-blue-200" />
    </label>
  )
}

function tr(lang:'ar'|'en'){
  if(lang==='ar') return {
    ctaPrimary: 'اطلب تسعيرة الجملة',
    ctaSecondary: 'المواصفات',
    heroUSP1: 'أبيض كليًا (نيكوتين باوتش)، صنع في النرويج',
    heroUSP2: 'جاهز للطبلية: ٨٬٦٤٠ علبة لكل طبلية',
    heroUSP3: 'دعم الجملة ومصفوفة شحن لكل دولة',
    heroBadge: 'للموزعين والمتاجر وشبكات الجملة',

    whyTitle: 'لماذا التحول من السجائر إلى نَفَس وايت؟',
    whyPoints: [
      'بدون دخان ولا رائحة|بديل نظيف يمكن استخدامه في أماكن كثيرة.',
      'تحكم بالنيكوتين|تراكيز ثابتة (٨/١٢/١٤/١٦/٢٠ ملغم/غرام).',
      'طعم منعش|نكهات منتول/نعناع أساسية + تشكيلات فاكهية.',
    ],

    specsTitle: 'المواصفات اللوجستية',
    specsPalletTitle: 'تركيب الطبلية',
    pallet: 'طبلية', cartons: 'كرتون', cans:'علبة',
    specsMOQTitle: 'الحد الأدنى للطلب',
    moqFlavor: 'لكل نكهة',
    moqNote: 'يمكن مزج ٣ نكهات في طبلية واحدة (٢٬٨٨٠ علبة لكل نكهة).',
    specsIncoterms: 'شروط الشحن (Incoterms)',
    incotermsNote: 'نوصي بالبدء بـ CIF إلى مصر، وDDP حيث تتوفر خدمة 3PL.',

    pricingTitle: 'أسعار الجملة المقترحة (استرشادية)',
    pricingSub: 'مبنية على تكلفة شراء 2.5$ لكل علبة. قابلة للتعديل حسب الضرائب والرسوم المحلية.',
    msrpTitle: 'سعر التجزئة المقترح في مصر (MSRP)',
    msrpNote: 'مقارنة بالسوق المحلي (المنافسون ~EGP 350–550).',
    msrpDisclaimer: 'تم استخدام 48.36 جنيه لكل دولار. عدّل حسب سعر الصرف والضريبة.',

    productsTitle: 'المنتجات (قابلة للتأكيد)',
    productsNote: 'قائمة أولية — سنستبدلها بالـSKU النهائي والمكونات AR/EN.',
    productsSKUFoot: 'SKU النهائي وEAN والمكوّنات تُضاف عند الاعتماد.',

    complianceTitle: 'الامتثال وعلامات التحذير',
    complianceEUBase: 'مرجعية الاتحاد الأوروبي (مثال اليونان)',
    hw: 'تحذيرات صحية واضحة.',
    nicContent: 'النيكوتين لكل باوتش بدقة.',
    ingredients: 'قائمة مكونات كاملة.',
    usage: 'تعليمات استخدام آمن (للاستخدام الفموي فقط).',
    age18: 'عدم البيع لمن هم دون 18 سنة.',
    complianceEG: 'تطبيق نفس المتطلبات في مصر (ثنائي AR/EN)',
    egLabel1: 'تحذير صحي ثنائي اللغة.',
    egLabel2: 'المكوّنات + المستورد/الموزع داخل مصر.',
    egLabel3: 'رقم التشغيلة/تاريخ الانتهاء + خدمة العملاء.',
    egLabel4: 'ذكر التركيز (ملغم/باوتش) بشكل واضح.',
    egLabel5: '\"للاستخدام الفموي فقط\" و\"+18\".',
    sampleWarnings: 'نصوص تحذير جاهزة',

    buyersTitle: 'جهات شراء أولوية في مصر',
    buyerCarrefour: 'انتشار واسع في التجارة الحديثة — مثالي للطرح الوطني.',
    buyerSpinneys: 'سلسلة حضرية قابلة للتوسع.',
    buyerMetro: 'انتشار مديني متعدد.',
    buyerEzaby: 'أكبر سلسلة صيدليات — ثقة ومشورة.',
    buyerSnusBuzz: 'تجارة إلكترونية رائدة — مناسبة لتجربة سريعة.',
    buyerSnusCentral: 'منصّة سنوس مع مسار جملة — شريك تجريبي جيد.',

    formTitle: 'طلب عرض سعر',
    formNote: 'أرسل التفاصيل لنشارك أسعار الطبلية/النكهات.',
    fCompany: 'اسم الشركة', fCountry: 'الدولة', fContact: 'اسم المسؤول', fEmail: 'البريد الإلكتروني', fWhatsApp: 'واتساب', fVolume: 'الكمية المتوقعة', fMessage: 'ملاحظات إضافية', fMessagePH: 'مواصفات الطلبيّة، النكهات، شروط التسليم…',
    formGDPR: 'بإرسال هذا النموذج، توافق على التواصل لأغراض تجارية.',

    footerBlurb: 'بوابة جملة إقليمية لعلامة نَفَس وايت — للتجارة فقط.',
    footerCompany: 'التواصل', footerLegal: 'قانوني', legal18: 'البيع +18 فقط', legalWarning: 'هذا المنتج يحتوي على النيكوتين — مادة تسبب الإدمان.',
  } as const

  return {
    ctaPrimary: 'Request a Quote',
    ctaSecondary: 'Specs',
    heroUSP1: 'All‑white (nicotine pouches), made in Norway',
    heroUSP2: 'Pallet‑ready: 8,640 cans per pallet',
    heroUSP3: 'Wholesale support with country shipping matrix',
    heroBadge: 'For distributors, retailers, and wholesalers',

    whyTitle: 'Why switch from cigarettes to Nefas White?',
    whyPoints: [
      'Smoke‑free & discreet|No smoke, no smell — suitable for many environments.',
      'Controlled nicotine|Consistent strengths (8/12/14/16/20 mg/g) to manage cravings.',
      'Refreshing flavors|Menthol/mint core with fruit & exotic options for broader appeal.',
    ],

    specsTitle: 'Logistics Specs',
    specsPalletTitle: 'Pallet Composition',
    pallet: 'pallet', cartons: 'cartons', cans:'cans',
    specsMOQTitle: 'Minimum Order Quantity',
    moqFlavor: 'per flavor',
    moqNote: 'Mix 3 flavors on one pallet (2,880 cans each).',
    specsIncoterms: 'Incoterms',
    incotermsNote: 'Start with CIF to Egypt; use DDP where a 3PL is available.',

    pricingTitle: 'Suggested Wholesale Ladder (indicative)',
    pricingSub: 'Based on $2.50 purchase cost per can. Adjust for local taxes & duties.',
    msrpTitle: 'Suggested Retail in Egypt (MSRP)',
    msrpNote: 'Benchmarked vs local market (~EGP 350–550).',
    msrpDisclaimer: 'USD ≈ 48.36 EGP used here. Recalculate with live FX and actual tax.',

    productsTitle: 'Products (to be finalized)',
    productsNote: 'Full list based on your NOR variants. Will be replaced with official SKU/EAN & ingredients AR/EN.',
    productsSKUFoot: 'Final SKU, EAN and ingredients will be added on approval.',

    complianceTitle: 'Compliance & Warning Labels',
    complianceEUBase: 'EU Baseline (Greece example)',
    hw: 'Prominent health warnings.',
    nicContent: 'Exact nicotine per pouch.',
    ingredients: 'Full ingredients list.',
    usage: 'Safe‑use instructions (oral use only).',
    age18: 'Not for sale to minors (18+).',
    complianceEG: 'Apply EU‑style labels in Egypt (bilingual AR/EN)',
    egLabel1: 'Bilingual health warning (AR/EN).',
    egLabel2: 'Ingredients + importer/distributor in Egypt.',
    egLabel3: 'Batch/expiry and customer care contact.',
    egLabel4: 'Nicotine strength (mg/pouch) displayed clearly.',
    egLabel5: '“For oral use only” and “18+”.',
    sampleWarnings: 'Ready‑to‑use warning snippets',

    buyersTitle: 'Priority Buyers in Egypt',
    buyerCarrefour: 'Wide modern trade footprint — ideal for national roll‑out.',
    buyerSpinneys: 'Urban chain with expansion potential.',
    buyerMetro: 'City coverage across governorates.',
    buyerEzaby: 'Largest pharmacy chain — RRP trust & advice.',
    buyerSnusBuzz: 'Leading e‑commerce for nicotine products — great for pilot.',
    buyerSnusCentral: 'Snus marketplace with a wholesale path — solid test partner.',

    formTitle: 'Request a Quote',
    formNote: 'Tell us your details and we’ll share pallet/flavor pricing.',
    fCompany: 'Company', fCountry: 'Country', fContact: 'Contact name', fEmail: 'Email', fWhatsApp: 'WhatsApp', fVolume: 'Expected volume', fMessage: 'Additional notes', fMessagePH: 'Order specs, flavors, delivery terms…',
    formGDPR: 'By submitting, you agree to be contacted for business purposes.',

    footerBlurb: 'Regional wholesale gateway for Nefas White — for trade only.',
    footerCompany: 'Company', footerLegal: 'Legal', legal18: 'sales strictly 18+', legalWarning: 'This product contains nicotine — an addictive chemical.',
  } as const
}
