// Stillpoint — Native AdMob & $0.99 "Remove Ads" Bridge (Capacitor Android/iOS + Web Fallback)
// Replace TEST IDs with your real Google AdMob Unit IDs before Google Play / App Store release.
window.MonetizationBridge = (() => {
  const ADMOB_CONFIG = {
    androidRewardedId: 'ca-app-pub-3940256099942544/5224354917', // Google Official Test ID
    iosRewardedId: 'ca-app-pub-3940256099942544/1712485313',     // Google Official Test ID
    noAdsProductId: 'stillpoint_remove_ads_099',                 // $0.99 Non-Consumable IAP
  };

  function isNativeCapacitor() {
    return Boolean(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  }

  function hasRemovedAds() {
    return localStorage.getItem('stillpoint_no_ads') === 'true';
  }

  async function showRewardedContinue(onRewarded, onFallbackWeb) {
    // Players who bought the $0.99 No-Ads pack continue instantly without any ad!
    if (hasRemovedAds()) {
      onRewarded();
      return;
    }

    if (isNativeCapacitor() && window.Capacitor.Plugins && window.Capacitor.Plugins.AdMob) {
      try {
        const { AdMob } = window.Capacitor.Plugins;
        const isIOS = window.Capacitor.getPlatform() === 'ios';
        const adId = isIOS ? ADMOB_CONFIG.iosRewardedId : ADMOB_CONFIG.androidRewardedId;
        await AdMob.prepareRewardVideoAd({ adId, isTesting: true });
        await AdMob.showRewardVideoAd();
        onRewarded();
        return;
      } catch (err) {
        console.warn('AdMob fallback to web preview:', err);
      }
    }

    // In browser preview, show the built-in 5-second Rewarded Ad modal
    onFallbackWeb();
  }

  return {
    ADMOB_CONFIG,
    isNativeCapacitor,
    hasRemovedAds,
    showRewardedContinue,
  };
})();
