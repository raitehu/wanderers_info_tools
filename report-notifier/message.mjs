import { DateTime } from "luxon";

const postTime   = DateTime.local().toMillis();
const garlandURL = process.env.GARLAND_URL
const onAirURL   = process.env.ON_AIR_URL
const reSongURL  = process.env.RE_SONG_URL

export function noItemsMessage() {
  return [
    "🎪WANDERER'S INFOサービス一覧🎪",
    '■ 配信予定表 VALIS on Air',
    onAirURL,
    "",
    '■ 歌枠歌唱曲検索 VALIS Re:Song',
    reSongURL,
    "",
    '■ VALIS FA ネップリ広告 GARLAND:',
    garlandURL,
    ""
  ].join('\n');
}

export function someItemsMessage(count) {
  return [
    '🎪GARLANDからのお知らせ🎪',
    'VALIS FA ネップリ広告 GARLANDには',
    `現在${count}件のネップリが登録されています!!`,
    "",
    '■ 配信予定表 VALIS on Air',
    onAirURL,
    "",
    '■ 歌枠歌唱曲検索 VALIS Re:Song',
    reSongURL,
    "",
    '■ VALIS FA ネップリ一覧 GARLAND:',
    garlandURL,
    ""
  ].join('\n');
}
