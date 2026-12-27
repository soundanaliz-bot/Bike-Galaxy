// Uygulama girişi: önce kayıt geri yüklenir, sonra oyun başlar.
import { P } from 'platform';
P.boot().catch(() => { }).then(() => import('./main.js'));
