/**
 * firebase-config.js
 * Firebase 初期化設定および Cloud Firestore との通信処理
 * - オンライン対戦データの登録・取得・レート更新
 * - 1回使い切りシリアルコードの検証と使用済み更新（トランザクション）
 * - Firebase 未設定時はローカルCPUダミーへ自動フォールバック
 */

// ▼ GitHub Pages 公開時にご自身の Firebase プロジェクト設定値へ差し替えてください
export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// Stripe 決済リンク（AI代募金：300円 / PayPay対応）差し替え用URL
export const STRIPE_DONATION_URL = "https://buy.stripe.com/your-payment-link-placeholder";

let dbInstance = null;
let firestoreModules = null;
let initAttempted = false;

export function isFirebaseConfigured() {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    !firebaseConfig.apiKey.includes("YOUR_")
  );
}

async function ensureFirestore() {
  if (!isFirebaseConfigured()) {
    return null;
  }
  if (dbInstance && firestoreModules) {
    return { db: dbInstance, ...firestoreModules };
  }
  if (initAttempted) {
    return null;
  }
  initAttempted = true;

  try {
    const appMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
    const fsMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
    const app = appMod.initializeApp(firebaseConfig);
    dbInstance = fsMod.getFirestore(app);
    firestoreModules = fsMod;
    return { db: dbInstance, ...fsMod };
  } catch (err) {
    console.warn("[Firebase] 初期化に失敗したためローカルモードで動作します:", err);
    return null;
  }
}

// --- ローカルフォールバック用 CPU ダミーデータ ---
export const CPU_DUMMIES = {
  human: [
    {
      id: "cpu_human_1",
      isCpu: true,
      playerId: "CPU_LAB_01",
      name: "鉄血の標準体『アダム・プロト』",
      league: "human",
      humanity_score: 92,
      total_weight_kg: 62.4,
      rating: 1480,
      wins: 4,
      losses: 3,
      appearance: "標準的な成人男性の体格。わずかに金属光沢を帯びた皮膚と、異常に高いヘモグロビン濃度による紅潮が特徴。",
      personality_and_ability: "冷静沈着で生体効率が極めて高い。鉄分がやや過剰なため磁場に弱いが、持久戦に強い。",
      materialsSummary: "水 40kg, 炭素 11.5kg, カルシウム 1kg, 鉄 0.4kg, その他生体元素",
      imageUrl: ""
    },
    {
      id: "cpu_human_2",
      isCpu: true,
      playerId: "CPU_LAB_02",
      name: "軽量級スプリンター『セレン-09』",
      league: "human",
      humanity_score: 76,
      total_weight_kg: 41.0,
      rating: 1525,
      wins: 6,
      losses: 2,
      appearance: "細身で俊敏なシルエット。カルシウムとリンの比率が高く、骨格がしなやか。",
      personality_and_ability: "高速移動と電撃反応に優れる。抗酸化物質セレンを多く含み毒に強いが、質量が軽いため重い打撃に弱い。",
      materialsSummary: "水 26kg, 炭素 8kg, リン 0.8kg, セレン 0.2kg, 窒素 1.5kg",
      imageUrl: ""
    },
    {
      id: "cpu_human_3",
      isCpu: true,
      playerId: "CPU_LAB_03",
      name: "重装骨格『カルシウム・ナイト』",
      league: "human",
      humanity_score: 58,
      total_weight_kg: 98.5,
      rating: 1560,
      wins: 8,
      losses: 3,
      appearance: "骨密度が通常の3倍に達する重厚な体躯。関節部が白亜のように硬質化している。",
      personality_and_ability: "物理防御が極めて高いが、酸による溶解と柔軟な関節技に弱い。",
      materialsSummary: "水 50kg, カルシウム 18kg, 炭素 15kg, リン 5kg, チタン 1kg",
      imageUrl: ""
    }
  ],
  monster: [
    {
      id: "cpu_monster_1",
      isCpu: true,
      playerId: "CPU_ABYSS_01",
      name: "臨界水銀スライム『ヒドラルギルム』",
      league: "monster",
      humanity_score: 12,
      total_weight_kg: 85.0,
      rating: 1510,
      wins: 5,
      losses: 4,
      appearance: "銀色にうねる不定形の液体金属体。内部に人間の骨格らしき影が時折浮かび上がる。",
      personality_and_ability: "物理打撃を吸収し、猛毒の蒸気で周囲を侵食する。極低温による凍結と硫黄化合物に弱い。",
      materialsSummary: "水銀 65kg, 水 10kg, 鉛 8kg, 硫黄 2kg",
      imageUrl: ""
    },
    {
      id: "cpu_monster_2",
      isCpu: true,
      playerId: "CPU_ABYSS_02",
      name: "1gの概念兵器『極小の賢者』",
      league: "monster",
      humanity_score: 31,
      total_weight_kg: 0.15,
      rating: 1470,
      wins: 3,
      losses: 4,
      appearance: "手のひらに収まるほどの小さな結晶核から、かすかなエーテルの腕が生えた異形。",
      personality_and_ability: "高純度の賢者の石と炭素で構成され、知能は高いが総重量150gのため物理的な押し合いに極めて弱い。",
      materialsSummary: "炭素 100g, 賢者の石の欠片 40g, 水 10g",
      imageUrl: ""
    },
    {
      id: "cpu_monster_3",
      isCpu: true,
      playerId: "CPU_ABYSS_03",
      name: "炉心融解巨人『ウラニウム・ゴーレム』",
      league: "monster",
      humanity_score: 8,
      total_weight_kg: 620.0,
      rating: 1585,
      wins: 9,
      losses: 2,
      appearance: "青白いチェレンコフ光を放ちながら歩く巨大な鉛とウランの塊。人型を保てず崩れ続けている。",
      personality_and_ability: "圧倒的な質量と放射線エネルギーで敵を粉砕する。機動力が皆無で、超高速の熱反応に弱い。",
      materialsSummary: "鉛 400kg, ウラン 120kg, 炭素 80kg, 水 20kg",
      imageUrl: ""
    }
  ]
};

/**
 * キャラクターをオンライン対戦プール（Firestore `characters`）へ登録/更新
 */
export async function registerCharacterOnline(character) {
  const fs = await ensureFirestore();
  if (!fs) {
    return { ok: true, mode: "local", message: "Firebase未設定のためローカル登録のみ実行しました。" };
  }

  try {
    const { db, doc, setDoc, serverTimestamp } = fs;
    const payload = {
      id: character.id,
      playerId: character.playerId,
      name: character.name,
      league: character.league,
      humanity_score: Number(character.humanity_score),
      total_weight_kg: Number(character.total_weight_kg),
      rating: Number(character.rating || 1500),
      wins: Number(character.wins || 0),
      losses: Number(character.losses || 0),
      appearance: character.appearance || "",
      personality_and_ability: character.personality_and_ability || "",
      materialsSummary: character.materialsSummary || "",
      imageUrl: character.imageUrl && character.imageUrl.length < 200000 ? character.imageUrl : "",
      updatedAt: serverTimestamp()
    };
    await setDoc(doc(db, "characters", character.id), payload, { merge: true });
    return { ok: true, mode: "firestore" };
  } catch (err) {
    console.warn("[Firebase] キャラ登録エラー:", err);
    return { ok: false, mode: "local", error: err.message };
  }
}

/**
 * 同一リーグからレートの近い対戦相手を検索（なければCPUダミーを返す）
 */
export async function findMatchOpponent(league, myRating, excludeCharId, myPlayerId) {
  const fs = await ensureFirestore();
  if (fs) {
    try {
      const { db, collection, query, where, limit, getDocs } = fs;
      const q = query(
        collection(db, "characters"),
        where("league", "==", league),
        limit(40)
      );
      const snap = await getDocs(q);
      const candidates = [];
      snap.forEach((d) => {
        const data = d.data();
        if (data.id !== excludeCharId) {
          candidates.push({ ...data, isCpu: false });
        }
      });

      // 他プレイヤーを優先しつつ、レートの近い順で抽出
      const otherPlayers = candidates.filter((c) => c.playerId !== myPlayerId);
      const pool = otherPlayers.length > 0 ? otherPlayers : candidates;
      if (pool.length > 0) {
        pool.sort((a, b) => Math.abs((a.rating || 1500) - myRating) - Math.abs((b.rating || 1500) - myRating));
        const topSlice = pool.slice(0, Math.min(3, pool.length));
        return topSlice[Math.floor(Math.random() * topSlice.length)];
      }
    } catch (err) {
      console.warn("[Firebase] マッチング取得エラー（CPUへフォールバック）:", err);
    }
  }

  // フォールバック: CPUダミーからレートの近い相手を選出
  const dummies = CPU_DUMMIES[league] || CPU_DUMMIES.human;
  const sorted = [...dummies].sort(
    (a, b) => Math.abs(a.rating - myRating) - Math.abs(b.rating - myRating)
  );
  const pickPool = sorted.slice(0, Math.min(2, sorted.length));
  return pickPool[Math.floor(Math.random() * pickPool.length)];
}

/**
 * バトル結果のレート・勝敗を Firestore に反映
 */
export async function updateBattleRatings(
  playerCharId,
  playerNewRating,
  playerWon,
  opponentCharId,
  opponentNewRating,
  isOpponentCpu
) {
  const fs = await ensureFirestore();
  if (!fs) {
    return { ok: true, mode: "local" };
  }

  try {
    const { db, doc, runTransaction, serverTimestamp } = fs;
    await runTransaction(db, async (transaction) => {
      const playerRef = doc(db, "characters", playerCharId);
      const playerSnap = await transaction.get(playerRef);
      if (playerSnap.exists()) {
        const pData = playerSnap.data();
        transaction.update(playerRef, {
          rating: playerNewRating,
          wins: (pData.wins || 0) + (playerWon ? 1 : 0),
          losses: (pData.losses || 0) + (playerWon ? 0 : 1),
          updatedAt: serverTimestamp()
        });
      }

      if (!isOpponentCpu && opponentCharId) {
        const oppRef = doc(db, "characters", opponentCharId);
        const oppSnap = await transaction.get(oppRef);
        if (oppSnap.exists()) {
          const oData = oppSnap.data();
          transaction.update(oppRef, {
            rating: opponentNewRating,
            wins: (oData.wins || 0) + (playerWon ? 0 : 1),
            losses: (oData.losses || 0) + (playerWon ? 1 : 0),
            updatedAt: serverTimestamp()
          });
        }
      }
    });
    return { ok: true, mode: "firestore" };
  } catch (err) {
    console.warn("[Firebase] レート更新エラー:", err);
    return { ok: false, error: err.message };
  }
}

/**
 * リーグ別 TOP10 ランキング取得
 */
export async function getTopRankings(league, limitCount = 10) {
  const fs = await ensureFirestore();
  if (fs) {
    try {
      const { db, collection, query, where, orderBy, limit, getDocs } = fs;
      const q = query(
        collection(db, "characters"),
        where("league", "==", league),
        orderBy("rating", "desc"),
        limit(limitCount)
      );
      const snap = await getDocs(q);
      const rows = [];
      snap.forEach((d) => rows.push(d.data()));
      if (rows.length > 0) {
        return { mode: "firestore", list: rows };
      }
    } catch (err) {
      console.warn("[Firebase] ランキング取得エラー（ローカル表示へフォールバック）:", err);
    }
  }

  // フォールバック: CPUダミーをソートして返却
  const dummies = [...(CPU_DUMMIES[league] || [])].sort((a, b) => b.rating - a.rating);
  return { mode: "local", list: dummies.slice(0, limitCount) };
}

/**
 * 1回使い切りシリアルコードの検証と使用済み更新
 * Firestore `serial_codes` コレクションのドキュメントIDをコード文字列として照合
 */
export async function redeemSerialCode(rawCode, playerId) {
  const normalizedCode = (rawCode || "").trim().toUpperCase();
  if (!normalizedCode) {
    return { ok: false, message: "シリアルコードを入力してください。" };
  }

  const fs = await ensureFirestore();
  if (!fs) {
    return {
      ok: false,
      message: "Firebase（Cloud Firestore）が未設定のため、シリアルコード照合を実行できません。firebase-config.js を設定してください。"
    };
  }

  try {
    const { db, doc, runTransaction, serverTimestamp } = fs;
    const codeRef = doc(db, "serial_codes", normalizedCode);

    const result = await runTransaction(db, async (transaction) => {
      const codeSnap = await transaction.get(codeRef);
      if (!codeSnap.exists()) {
        return { ok: false, message: "無効なシリアルコードです。コードが見つかりません。" };
      }
      const data = codeSnap.data();
      if (data.used === true) {
        return { ok: false, message: "このシリアルコードは既に使用済みです。" };
      }

      transaction.update(codeRef, {
        used: true,
        usedAt: serverTimestamp(),
        usedBy: playerId || "anonymous"
      });
      return { ok: true, message: "認証成功！自由記入スロットが5枠に解放されました。" };
    });

    return result;
  } catch (err) {
    console.error("[Firebase] シリアルコード照合エラー:", err);
    return { ok: false, message: `照合エラー: ${err.message}` };
  }
}
