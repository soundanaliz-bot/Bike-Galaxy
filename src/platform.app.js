// Google Play ve App Store sürümü: kayıt yedeği, titreşim, geri tuşu ve gerçek satın alma.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Preferences } from '@capacitor/preferences';
import { SplashScreen } from '@capacitor/splash-screen';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';
import { PRODUCTS, STARTER } from './products.js';

const KEY = 'bikegalaxy1', os = Capacitor.getPlatform(), quiet = p => Promise.resolve(p).catch(() => { });
const read = s => { try { return JSON.parse(s) || null; } catch { return null; } };
let chain = Promise.resolve(), onTx = null;
const persist = json => (chain = chain.then(() => Preferences.set({ key: KEY, value: json })).catch(() => { }));

const iap = {
  list: null, state: 'idle',
  // Fiyat her zaman mağazadan gelir (App Store kuralı); koda fiyat yazılmaz.
  async load() {
    this.state = 'load';
    try {
      const { products } = await NativePurchases.getProducts({ productIdentifiers: PRODUCTS.map(p => p.id), productType: PURCHASE_TYPE.INAPP });
      this.list = Object.fromEntries(products.map(p => [p.identifier, p.priceString])); this.state = products.length ? 'ok' : 'err';
    } catch { this.state = 'err'; }
  },
  // Sıra önemli: önce ödül kaydedilir, sonra işlem mağazaya "teslim edildi" diye bildirilir.
  // Arada uygulama kapanırsa işlem açık kalır ve bir sonraki açılışta recover() tamamlar.
  async settle(t) {
    if (!t || t.verificationError || t.revocationDate || !PRODUCTS.some(p => p.id === t.productIdentifier)) return false;
    if (os === 'android' && t.purchaseState !== undefined && String(t.purchaseState) !== '1') return false;
    const fresh = onTx(t.productIdentifier, String(t.transactionId || t.purchaseToken)); await chain;
    try {
      if (os === 'android') { if (t.productIdentifier !== STARTER) await NativePurchases.consumePurchase({ purchaseToken: t.purchaseToken }); else if (!t.isAcknowledged) await NativePurchases.acknowledgePurchase({ purchaseToken: t.purchaseToken }); }
      else await NativePurchases.finishTransaction({ transactionId: String(t.transactionId) });
    } catch { /* bir sonraki açılışta yeniden denenir */ }
    return fresh;
  },
  async buy(id) {
    try {
      const t = await NativePurchases.purchaseProduct({ productIdentifier: id, productType: PURCHASE_TYPE.INAPP, quantity: 1, isConsumable: id !== STARTER, autoAcknowledgePurchases: false });
      await this.settle(t); return 'ok';
    } catch (e) {
      const k = `${e?.code || ''} ${e?.message || ''}`.toLowerCase();
      return /cancel/.test(k) ? 'cancel' : /pending/.test(k) ? 'pending' : /already.?owned/.test(k) ? 'owned' : 'err';
    }
  },
  async recover() { try { for (const t of (await NativePurchases.getUnfinishedTransactions()).transactions) await this.settle(t); } catch { } },
  // Kalıcı ürün (başlangıç paketi) bu hesapta alınmış mı?
  async restore() {
    try { await NativePurchases.restorePurchases(); await this.recover(); const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.INAPP }); return purchases.some(t => t.productIdentifier === STARTER && !t.revocationDate && (os !== 'android' || String(t.purchaseState) === '1')) ? 'ok' : 'none'; } catch { return 'err'; }
  },
};

export const P = {
  app: true, os, iap,
  // Telefon, tarayıcı belleğini silebilir. Daha yeni olan kayıt kullanılır.
  async boot() {
    const native = await Promise.race([Preferences.get({ key: KEY }).then(r => r.value).catch(() => null), new Promise(r => setTimeout(r, 2500, null))]);
    let web = null; try { web = localStorage.getItem(KEY); } catch { }
    if (native && (read(native)?.rev || 0) > (read(web)?.rev || 0)) try { localStorage.setItem(KEY, native); } catch { }
    quiet(SplashScreen.hide()); // sayfanın kendi yükleme ekranı devralır
  },
  save: S => { persist(JSON.stringify(S)); },
  haptic(k) { quiet(k === 'win' ? Haptics.notification({ type: NotificationType.Success }) : k === 'fall' ? Haptics.notification({ type: NotificationType.Error }) : Haptics.impact({ style: k === 'big' ? ImpactStyle.Heavy : ImpactStyle.Light })); },
  async ready(give) {
    onTx = give;
    await quiet(NativePurchases.configure({ autoFinishTransactions: false }));
    await quiet(NativePurchases.addListener('transactionUpdated', t => iap.settle(t))); await iap.recover();
  },
  minimize: () => { quiet(App.minimizeApp()); },
  onBack: f => { quiet(App.addListener('backButton', f)); }, onHide: f => { quiet(App.addListener('appStateChange', s => f(!s.isActive))); },
};
