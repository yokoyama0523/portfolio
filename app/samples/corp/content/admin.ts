import { company } from "./company";

export const adminSections = [
  {
    id: "",
    label: "ダッシュボード",
    icon: "home",
    description: "今日やることと、依頼の動きをまとめて見られます。",
  },
  {
    id: "quotes",
    label: "見積もり依頼",
    icon: "quotes",
    description: "図面で届いた見積もりの依頼です。担当を決め、期限までに金額を返します。",
  },
  {
    id: "visits",
    label: "工場見学",
    icon: "visits",
    description: "工場見学の申し込みです。日時を確かめて確定すると、お客さまに案内が届きます。",
  },
  {
    id: "settings",
    label: "設定",
    icon: "settings",
    description: "回答の期限と、工場見学を受ける曜日・時間を決めます。WEBのフォームに反映します。",
  },
] as const;

export type AdminSectionId = (typeof adminSections)[number]["id"];
export type AdminIcon = (typeof adminSections)[number]["icon"];

export const quoteStatuses = [
  { id: "new", label: "新着" },
  { id: "estimating", label: "見積もり中" },
  { id: "answered", label: "回答済み" },
  { id: "won", label: "受注" },
  { id: "lost", label: "失注" },
] as const;

export const visitStatuses = [
  { id: "new", label: "新着" },
  { id: "confirmed", label: "確定" },
  { id: "done", label: "見学済み" },
  { id: "cancelled", label: "取り消し" },
] as const;

export const adminPage = {
  meta: { title: `管理画面｜${company.legalName}`, slug: "admin/", noindex: true },
  brand: "社内用",
  login: {
    title: "社内用の画面にログイン",
    lead: "見積もりの依頼と工場見学の申し込みを確かめ、返事をする画面です。",
    demo: "見本のため、IDとパスワードは入力済みです。",
    credentials: { id: "admin", password: "minato" },
    id: "ID",
    password: "パスワード",
    wrong: "IDかパスワードが違います。",
    submit: "ログイン",
    back: "会社のページへ戻る",
  },
  shell: {
    navLabel: "社内用のメニュー",
    breadcrumb: "現在地",
    toggleSidebar: "メニューを開け閉めする",
    openSite: "会社のページを開く",
    logout: "ログアウト",
    loading: "読み込んでいます",
  },
  common: {
    save: "保存する",
    saved: "保存しました",
    cancel: "やめる",
    discard: "変更を戻す",
    none: "—",
    unassigned: "未割り当て",
    owner: "担当",
    status: "状態",
    more: "そのほかの操作",
    back: "一覧へ戻る",
    open: (id: string) => `${id} を開く`,
    openFile: "開く",
    count: (n: number) => `${n}件`,
    leave: {
      title: "保存していない変更があります",
      description: "このまま移ると、変えた内容は消えます。",
      stay: "このページにとどまる",
      confirm: "変更を捨てて移る",
    },
  },
  table: {
    pageSizes: [10, 20, 50],
    rowsPerPage: "表示件数",
    range: (from: number, to: number, total: number) => `${total}件中 ${from}〜${to}件`,
    pagination: "ページ送り",
    prev: "前のページ",
    next: "次のページ",
    selectAll: "このページをすべて選ぶ",
    selectRow: (id: string) => `${id} を選ぶ`,
    selected: (n: number) => `${n}件を選択中`,
    clearSelection: "選択を外す",
    filterClear: "絞り込みを外す",
    filterClearOf: (title: string) => `${title}の絞り込みを外す`,
    filterClearAll: "すべての絞り込みを外す",
    noMatch: "見つかりません",
  },
  urgency: {
    overdue: (days: number) => `期限切れ ${days}日`,
    today: "今日まで",
    soon: "明日まで",
    later: (date: string) => `${date}まで`,
  },
  history: {
    title: "履歴",
    received: "WEBのフォームから届きました",
    owner: (name: string) => (name ? `担当を${name}にしました` : "担当を外しました"),
    status: (label: string) => `状態を「${label}」にしました`,
    reply: (amount: string) => `見積もりを送りました（${amount}）`,
  },
  client: {
    title: "お客さま",
    company: "会社",
    dept: "部署",
    name: "お名前",
    tel: "電話",
    email: "メール",
    industry: "業界",
    mail: "メールを書く",
  },
  memo: {
    title: "社内メモ",
    description: "お客さまには見えません。",
    placeholder: "例：前回の鉗子と同じ治具が使える。単価は前回並み。",
    saved: "メモを保存しました",
  },
  ownerField: {
    label: "担当",
    placeholder: "担当を選ぶ",
    changed: (name: string) => (name ? `担当を${name}にしました` : "担当を外しました"),
  },
  dashboard: {
    lead: (date: string) =>
      `${date}の時点です。数字はWEBのフォームから届いた依頼から数えています。`,
    kpis: {
      open: "回答待ちの見積もり",
      openNote: (overdue: number, unassigned: number) =>
        overdue
          ? `うち期限切れ ${overdue}件`
          : unassigned
            ? `担当なし ${unassigned}件`
            : "期限内です",
      month: "今月の見積もり依頼",
      monthNote: (last: number) => `先月は ${last}件`,
      replyDays: "回答までの日数",
      replyDaysValue: (days: string) => `${days}営業日`,
      replyDaysNote: (target: number) => `目標は${target}営業日以内（90日間）`,
      winRate: "受注率",
      winRateNote: (decided: number, amount: string) =>
        `決まった${decided}件のうち（受注額 ${amount}）`,
    },
    todo: {
      title: "回答の期限が近い見積もり",
      description: "期限の近い順です。担当が決まっていないものは先に割り当ててください。",
      empty: "期限が近い見積もりはありません。",
      all: "見積もり依頼をすべて見る",
    },
    visits: {
      title: "これからの工場見学",
      description: "確定していない申し込みは、日時を確かめて確定してください。",
      empty: "予定の工場見学はありません。",
      all: "工場見学をすべて見る",
    },
    chart: {
      title: "月ごとの依頼",
      description: "WEBのフォームから届いた数（直近6か月）",
      quotes: "見積もり依頼",
      visits: "工場見学",
      month: (month: number) => `${month}月`,
    },
  },
  quotes: {
    search: "会社名・お名前・図番で探す",
    filters: { status: "状態", owner: "担当", industry: "業界" },
    columns: {
      id: "受付番号",
      client: "会社・お名前",
      parts: "部品",
      due: "希望納期",
      receivedAt: "受付",
      deadline: "回答期限",
      owner: "担当",
      status: "状態",
      amount: "見積額",
    },
    partsMore: (first: string, rest: number) => (rest ? `${first} ほか${rest}点` : first),
    noParts: "図面のとおり",
    empty: {
      title: "見積もりの依頼はまだありません",
      description: "WEBのフォームから届くと、ここに並びます。",
    },
    emptyFiltered: {
      title: "条件に合う依頼はありません",
      description: "絞り込みを外すか、探す言葉を変えてください。",
    },
    bulk: {
      owner: "担当を決める",
      status: "状態を変える",
      ownerDone: (n: number, name: string) =>
        name ? `${n}件の担当を${name}にしました` : `${n}件の担当を外しました`,
      statusDone: (n: number, label: string) => `${n}件を「${label}」にしました`,
    },
  },
  quote: {
    received: (date: string) => `${date} に受付`,
    deadline: "回答期限",
    sections: {
      parts: "部品",
      drawings: "図面",
      request: "依頼の内容",
      reply: "見積もりの回答",
    },
    parts: { name: "図番・品名", material: "材質", quantity: "数量", finish: "表面処理" },
    pieces: (quantity: string) => (quantity ? `${quantity}個` : "未記入"),
    noFinish: "なし",
    asDrawn: "部品の行はありません。図面のとおりに見積もります。",
    drawings: {
      empty: "図面は届いていません。電話かメールでお送りいただくよう連絡してください。",
      download: (name: string) => `${name} を開く`,
      demo: "見本のため、ファイルは開けません。",
    },
    request: { due: "希望納期", note: "用途・補足", noNote: "記入なし" },
    reply: {
      description:
        "金額と納期を入れて送ると、お客さまにメールが届き、状態が「回答済み」になります。",
      amount: "金額（税抜）",
      amountHint: "部品すべての合計です。",
      days: "納期",
      daysUnit: "営業日",
      message: "お客さまへのメッセージ",
      messageDefault:
        "図面を拝見しました。単価・納期は下記のとおりです。検査成績書（三次元測定）を含みます。数量が変わる場合は、あらためてお見積もりします。",
      submit: "見積もりを送る",
      errors: {
        amount: "金額を数字で入れてください",
        days: "納期を数字で入れてください",
      },
      confirm: {
        title: "見積もりを送りますか",
        description: (company: string, amount: string) =>
          `${company}さまに ${amount}（税抜）の見積もりをメールで送ります。送ったあとは取り消せません。`,
        action: "送る",
      },
      sent: "見積もりを送りました",
      sentAt: (date: string) => `${date} に送信`,
      summary: { amount: "金額（税抜）", days: "納期", message: "メッセージ" },
      daysValue: (days: number) => `受注から${days}営業日`,
      decide: "お客さまの返事",
      won: "受注にする",
      lost: "失注にする",
      decided: (label: string) => `「${label}」にしました`,
    },
    actions: {
      start: "見積もりを始める",
      started: "「見積もり中」にしました",
      reopen: "見積もり中に戻す",
    },
  },
  visits: {
    search: "会社名・お名前で探す",
    filters: { status: "状態", owner: "担当" },
    columns: {
      id: "受付番号",
      client: "会社・お名前",
      date: "見学日",
      people: "人数",
      interests: "見たいこと",
      owner: "担当",
      status: "状態",
      receivedAt: "受付",
    },
    empty: {
      title: "工場見学の申し込みはまだありません",
      description: "WEBのフォームから届くと、ここに並びます。",
    },
    emptyFiltered: {
      title: "条件に合う申し込みはありません",
      description: "絞り込みを外すか、探す言葉を変えてください。",
    },
    bulk: {
      confirm: "確定する",
      cancel: "取り消す",
      confirmed: (n: number) => `${n}件を確定しました`,
      cancelled: (n: number) => `${n}件を取り消しました`,
      cancelTitle: (n: number) => `${n}件の見学を取り消しますか`,
      cancelText:
        "お客さまに取り消しのメールが届きます。取り消した日時は、ほかの申し込みに使えます。",
    },
  },
  visit: {
    received: (date: string) => `${date} に受付`,
    sections: { plan: "見学の内容", note: "ご質問・ご要望" },
    fields: { date: "日時", length: "所要時間", people: "人数", interests: "見たいこと" },
    minutes: "90分",
    noNote: "記入なし",
    clash: "同じ日にほかの見学が入っています。日時をお客さまと相談してください。",
    actions: {
      confirm: "確定する",
      confirmed: "見学を確定しました。案内のメールを送りました",
      done: "見学済みにする",
      doneToast: "見学済みにしました",
      cancel: "取り消す",
      cancelled: "見学を取り消しました",
      cancelTitle: "この見学を取り消しますか",
      cancelText:
        "お客さまに取り消しのメールが届きます。取り消した日時は、ほかの申し込みに使えます。",
      keep: "取り消さない",
    },
    states: {
      new: "まだ確定していません。日時を確かめて確定してください。",
      confirmed: "確定済みです。前日に、場所と入館の案内が自動で届きます。",
      done: "見学が終わりました。",
      cancelled: "取り消しました。",
    },
  },
  settings: {
    reply: {
      title: "見積もりの回答",
      description:
        "依頼が届いてから回答するまでの期限です。一覧とダッシュボードの「回答期限」に使います。",
      label: "回答の期限",
      options: [2, 3, 5],
      option: (n: number) => `${n}営業日以内`,
    },
    visit: {
      title: "工場見学の受け入れ",
      description: "WEBの申し込みフォームに出す日時です。1日に1組だけ受けます。",
      weekdays: "受ける曜日",
      time: "開始の時刻",
      times: ["10:00", "13:00", "14:00", "15:00"],
      lookahead: "申し込める期間",
      lookaheads: [14, 28, 42],
      lookaheadOption: (days: number) => `${days}日先まで`,
      weekdayRequired: "曜日を1つ以上選んでください",
    },
    weekdayNames: ["日", "月", "火", "水", "木", "金", "土"],
    preview: {
      title: "フォームでの見え方",
      description: "いまの設定で、申し込みフォームに並ぶ日時です。",
      full: "受付終了",
      open: "空きあり",
      empty: "申し込める日時がありません。曜日か期間を見直してください。",
    },
    staff: {
      title: "担当者",
      description: "見積もりと見学の担当に選べる人です。",
    },
    reset: {
      title: "見本のデータ",
      description: "依頼・申し込み・設定を、見本の最初の状態に戻します。",
      action: "見本のデータに戻す",
      confirmTitle: "見本のデータに戻しますか",
      confirmText: "WEBのフォームから送った依頼や、ここで変えた内容は消えます。",
      confirm: "戻す",
      done: "見本のデータに戻しました",
    },
    dirty: "保存していない変更があります",
  },
  notFound: {
    title: "見つかりません",
    description: (id: string) => `${id} という受付番号はありません。一覧から選び直してください。`,
  },
};

export const demoSwitch = {
  label: "表示の切り替え",
  site: "会社のサイト",
  admin: "管理画面",
};
