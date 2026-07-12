import { useApp } from "@/lib/AppContext";
import { Button } from "@/components/ui/button";
import { Sparkles, History, Crown, ChevronLeft, TrendingUp, Shield, MessageCircle } from "lucide-react";

export function HomeScreen() {
  const { t, lang, dir, navigate, user, isPremium } = useApp();

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      {/* Hero */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-xl shadow-amber-500/20">
          <Sparkles className="h-8 w-8 text-[#0B0B0F]" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-amber-400">{t("appName")}</h1>
        <p className="mt-2 text-sm text-zinc-400">{t("tagline")}</p>
      </div>

      {/* Stats Banner */}
      {user && (
        <div className="mb-6 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-amber-500/15 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-500">{t("plan")}</p>
            <div className="mt-1 flex items-center gap-1.5">
              {isPremium ? (
                <>
                  <Crown className="h-4 w-4 text-amber-400" />
                  <span className="font-bold text-amber-400">{t("premium")}</span>
                </>
              ) : (
                <span className="font-bold text-zinc-300">{t("free")}</span>
              )}
            </div>
          </div>
          <div className="rounded-xl border border-amber-500/15 bg-zinc-900/60 p-4">
            <p className="text-xs text-zinc-500">{t("scansUsed")}</p>
            <p className="mt-1 font-bold text-zinc-300">{user.scansUsed} / {isPremium ? "∞" : "5"}</p>
          </div>
        </div>
      )}

      {/* Main CTA */}
      <Button
        onClick={() => navigate("input")}
        className="mb-4 h-14 w-full bg-gradient-to-r from-amber-400 to-amber-600 text-lg font-bold text-[#0B0B0F] hover:from-amber-300 hover:to-amber-500"
      >
        <Sparkles className="h-5 w-5" /> {t("analyzeDecision")}
      </Button>

      {/* Secondary Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={() => navigate("history")}
          variant="outline"
          className="h-12 border-zinc-700 bg-zinc-900/40 text-zinc-300 hover:bg-zinc-800 hover:text-amber-400"
        >
          <History className="h-4 w-4" /> {t("history")}
        </Button>
        {isPremium ? (
          <Button
            onClick={() => navigate("profile")}
            variant="outline"
            className="h-12 border-amber-500/30 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10"
          >
            <Crown className="h-4 w-4" /> {t("profile")}
          </Button>
        ) : (
          <Button
            onClick={() => navigate("upgrade")}
            variant="outline"
            className="h-12 border-amber-500/30 bg-amber-500/5 text-amber-400 hover:bg-amber-500/10"
          >
            <Crown className="h-4 w-4" /> {t("premium")}
          </Button>
        )}
      </div>

      {/* Feature Highlights */}
      <div className="mt-8 space-y-3">
        <FeatureRow icon={<TrendingUp className="h-5 w-5" />} title={t("featureMarketTitle")} desc={t("featureMarketDesc")} />
        <FeatureRow icon={<Shield className="h-5 w-5" />} title={t("featureRisksTitle")} desc={t("featureRisksDesc")} />
        <FeatureRow icon={<MessageCircle className="h-5 w-5" />} title={t("featureNegotiateTitle")} desc={t("featureNegotiateDesc")} />
      </div>

      {/* First-time demo prompt */}
      {!user && (
        <div className="mt-6 rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 text-center">
          <p className="mb-3 text-sm text-zinc-400">{t("demoPrompt")}</p>
          <Button
            onClick={() => navigate("report")}
            variant="outline"
            className="border-amber-500/30 bg-transparent text-amber-400 hover:bg-amber-500/10"
          >
            {t("seeExample")}
          </Button>
        </div>
      )}
    </div>
  );
}

function FeatureRow({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-400">
        {icon}
      </div>
      <div>
        <p className="text-sm font-bold text-zinc-200">{title}</p>
        <p className="mt-0.5 text-xs text-zinc-500">{desc}</p>
      </div>
    </div>
  );
}