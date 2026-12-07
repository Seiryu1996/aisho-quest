// 相性クエストの Web 版の説明のページで使う共通の値（docs/release.md「人がする準備」）。
// 問い合わせ先: 外の人が開ける「公開リポジトリ」の新しい issue のページ（例: https://github.com/<owner>/<公開リポジトリ>/issues/new/choose）。
// 非公開のリポジトリの issue は外の人が開けないので、公開する前に人が入れる。空の間は「準備中」と出す。
// ゲームの中の同じ値は Game/Screens/AboutScreen.cs の AboutInfo.ContactUrl（両方そろえる）。
var AQ_CONTACT_URL = "https://github.com/Seiryu1996/aisho-quest/issues/new/choose";

(function () {
  "use strict";
  var links = document.querySelectorAll("a[data-contact]");
  for (var i = 0; i < links.length; i++) {
    if (AQ_CONTACT_URL) {
      links[i].href = AQ_CONTACT_URL;
      links[i].textContent = "GitHub の issue（問い合わせ・不具合）";
    } else {
      var span = document.createElement("span");
      span.textContent = "準備中（公開の前に決めます）";
      links[i].parentNode.replaceChild(span, links[i]);
    }
  }
})();
