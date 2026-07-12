import { useState, useRef, useMemo } from "react";
import { useApp } from "@/lib/AppContext";
import { getCategoryIcon } from "@/lib/categoryIcons";
import { currencies, FREE_MONTHLY_LIMIT } from "@/lib/types";
import { generateAnalysis, getDemoReport } from "@/lib/analysisEngine";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Sparkles, Camera, Upload, X, Crown, GitCompare } from "lucide-react";

export function InputScreen() {
  const { t, lang, navigate, setCurrentReport, isPremium, scansUsed, incrementScans, showToast, history } = useApp();
  const [product, setProduct] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("EGP");
  const [notes, setNotes] = useState("");
  const [purpose, setPurpose] = useState("personal");
  const [duration, setDuration] = useState("oneToTwoYears");
  const [specs, setSpecs] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const Icon = useMemo(() => getCategoryIcon(product), [product]);

  const remaining = Math.max(0, FREE_MONTHLY_LIMIT - scansUsed);
  const quotaExceeded = !isPremium && remaining <= 0;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
    e.target.value = "";
  };

  const handleSubmit = async () => {
    if (!product.trim() || !price.trim()) {
      showToast(lang === "ar" ? "اكتب اسم المنتج والسعر" : "Enter product name and price");
      return;
    }
    if (quotaExceeded) {
      navigate("upgrade");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const result = generateAnalysis(product.trim(), parseFloat(price), currency, isPremium);
    setCurrentReport(result);
    incrementScans();
    setLoading(false);
    navigate("report");
  };

  const handleDemo = () => {
    setCurrentReport(getDemoReport());
    navigate("report");
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Hero */}
      <div className="mb-6 text-center">
        <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-xl shadow-amber-500/20">
          <Sparkles className="h-8 w-8 text-[#0B0B0F]" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-amber-400">{t("appName")}</h1>
        <p className="mt-1 text-sm text-zinc-400">{t("tagline")}</p>
      </div>

      {/* Form Card */}
      <div className="rounded-2xl border border-amber-500/15 bg-gradient-to-b from-zinc-900/80 to-[#0B0B0F] p-6 shadow-2xl">
        <div className="space-y-5">
          {/* Product Name with Live Icon */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-zinc-300">{t("productName")}</Label>
            <div className="flex items-center gap-3">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-black shadow-md ring-1 ring-amber-500/20">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-transparent to-transparent" />
                <Icon className="relative h-6 w-6 text-amber-400/90" strokeWidth={1.5} />
              </div>
              <Input
                value={product}
                onChange={(e) => setProduct(e.target.value)}
                placeholder={t("productNamePlaceholder")}
                className="flex-1 border-zinc-700 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50"
              />
            </div>
          </div>

          {/* Price + Currency */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-zinc-300">{t("offeredPrice")}</Label>
              <Input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="0"
                className="border-zinc-700 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-zinc-300">{t("currency")}</Label>
              <Select value={currency} onValueChange={setCurrency}>
                <SelectTrigger className="border-zinc-700 bg-zinc-800/50 text-zinc-100 focus:border-amber-500/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-zinc-700 bg-zinc-800 text-zinc-100">
                  {currencies.map((c) => (
                    <SelectItem key={c.code} value={c.code} className="focus:bg-amber-500/20 focus:text-amber-400">
                      {lang === "ar" ? `${c.arName} (${c.arShort})` : `${c.enName} (${c.enShort})`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-zinc-300">{t("notes")}</Label>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t("notesPlaceholder")}
              className="min-h-[60px] border-zinc-700 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50"
            />
          </div>

          {/* Usage Profile */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-zinc-300">{t("purposeOfUse")}</Label>
              <Select value={purpose} onValueChange={setPurpose}>
                <SelectTrigger className="border-zinc-700 bg-zinc-800/50 text-zinc-100 focus:border-amber-500/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-zinc-700 bg-zinc-800 text-zinc-100">
                  <SelectItem value="personal" className="focus:bg-amber-500/20 focus:text-amber-400">{t("personal")}</SelectItem>
                  <SelectItem value="gift" className="focus:bg-amber-500/20 focus:text-amber-400">{t("gift")}</SelectItem>
                  <SelectItem value="work" className="focus:bg-amber-500/20 focus:text-amber-400">{t("work")}</SelectItem>
                  <SelectItem value="gaming" className="focus:bg-amber-500/20 focus:text-amber-400">{t("gaming")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-zinc-300">{t("expectedDuration")}</Label>
              <Select value={duration} onValueChange={setDuration}>
                <SelectTrigger className="border-zinc-700 bg-zinc-800/50 text-zinc-100 focus:border-amber-500/50">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="border-zinc-700 bg-zinc-800 text-zinc-100">
                  <SelectItem value="lessThanYear" className="focus:bg-amber-500/20 focus:text-amber-400">{t("lessThanYear")}</SelectItem>
                  <SelectItem value="oneToTwoYears" className="focus:bg-amber-500/20 focus:text-amber-400">{t("oneToTwoYears")}</SelectItem>
                  <SelectItem value="threePlusYears" className="focus:bg-amber-500/20 focus:text-amber-400">{t("threePlusYears")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Other Specs */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-zinc-300">{t("otherSpecs")}</Label>
            <Input
              value={specs}
              onChange={(e) => setSpecs(e.target.value)}
              placeholder={lang === "ar" ? "اللون، السعة، المميزات..." : "Color, storage, features..."}
              className="border-zinc-700 bg-zinc-800/50 text-zinc-100 placeholder:text-zinc-600 focus:border-amber-500/50"
            />
          </div>

          {/* Photo Upload */}
          <div className="space-y-2">
            <Label className="text-sm font-medium text-zinc-300">{t("uploadPhoto")}</Label>
            <div className="flex gap-2">
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
              <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleFileSelect} className="hidden" />
              <Button
                onClick={() => fileInputRef.current?.click()}
                variant="outline"
                className="flex-1 border-zinc-700 bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 hover:text-amber-400"
              >
                <Upload className="h-4 w-4" /> {t("uploadPhoto")}
              </Button>
              <Button
                onClick={() => cameraInputRef.current?.click()}
                variant="outline"
                className="flex-1 border-zinc-700 bg-zinc-800/50 text-zinc-300 hover:bg-zinc-800 hover:text-amber-400"
              >
                <Camera className="h-4 w-4" /> {t("takePhoto")}
              </Button>
            </div>
            {photo && (
              <div className="relative inline-block">
                <img src={photo} alt="product" className="h-20 w-20 rounded-lg border border-amber-500/20 object-cover" />
                <button
                  onClick={() => setPhoto(null)}
                  className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white shadow-lg"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            )}
            <p className="text-xs text-zinc-500">{t("photoHelper")}</p>
          </div>

          {/* Scan Counter */}
          <div className="text-center text-sm">
            {isPremium ? (
              <span className="font-bold text-amber-400">{t("unlimitedScans")}</span>
            ) : (
              <span className="text-zinc-400">
                {t("scansLeft", { remaining, max: FREE_MONTHLY_LIMIT })}
              </span>
            )}
          </div>

          {/* Submit */}
          <Button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-gradient-to-r from-amber-400 to-amber-600 text-[#0B0B0F] font-bold hover:from-amber-300 hover:to-amber-500 disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#0B0B0F] border-t-transparent" />
                {lang === "ar" ? "جاري التحليل..." : "Analyzing..."}
              </span>
            ) : quotaExceeded ? (
              <><Crown className="h-4 w-4" /> {t("upgrade")}</>
            ) : (
              <><Sparkles className="h-4 w-4" /> {t("analyzeDecision")}</>
            )}
          </Button>

          {/* Compare Button */}
          <Button
            onClick={() => navigate("compare")}
            variant="outline"
            className="w-full border-amber-500/30 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10"
          >
            <GitCompare className="h-4 w-4" /> {t("compareProducts")}
            {!isPremium && <Crown className="ml-1 h-3 w-3" />}
          </Button>

          {/* Demo Report */}
          {history.length === 0 && (
            <button
              onClick={handleDemo}
              className="w-full text-center text-xs text-zinc-500 underline hover:text-amber-400"
            >
              {lang === "ar" ? "شوف مثال لتحليل توضيحي" : "See an example analysis"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}